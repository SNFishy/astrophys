// Generic trainer engine (one page per trainer).  await dv.view("_Scripts/trainer", {id: "t-tf"})
// Data: _Data/tr/<id>.json {title, mode, about, items: [...]}. Each item has an id and a chapter c.
// Modes: mcq, speed (timed mcq), tf, type (auto-marked written answer), cloze (one word or phrase), numeric,
//        order (put steps in order), classify (sort items), flip (flashcards), mark (mark a sample answer).
// Results: _Data/tr-results.json {trainer: {item: {n, ok, last_s, last, c}}}. Every answer is logged to
// _Data/activity.json {t, k: <trainer id>, s, c}, so it counts for XP, quests, badges and the progress pages.
// Misses go to _Data/auto-mistakes.json, so they come back in Redo Mistakes and Spaced Review.
const TR_RES = "_Data/tr-results.json", TR_ACT = "_Data/activity.json";
const trEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const trNorm = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/center/g, "centre").replace(/([iy])z(e|ation|ing|ed)/g, "$1s$2").replace(/[^a-z0-9.]+/g, " ").trim();
const trLev = (a, b) => { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const trClose = (ans, targets) => { const a = trNorm(ans).replace(/s$/, ""); if (!a) return 0; for (const t0 of targets) { const t = trNorm(t0).replace(/s$/, ""); if (a === t || trLev(a, t) <= Math.max(1, Math.floor(t.length / 7))) return 1; } for (const t0 of targets) { const t = trNorm(t0); if (trLev(a, t) <= Math.ceil(t.length / 3.5) || (t.length > 4 && (a.includes(t) || t.includes(a) && a.length > 3))) return 0.5; } return 0; };
const trNum = s => { let t = String(s).trim().replace(/\s+/g, "").replace(/×10\^?/g, "e").replace(/x10\^?/gi, "e").replace(/\*10\^?/g, "e").replace(/[⁻−–]/g, "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).replace(/,/g, ""); const m = t.match(/^[-+]?\d*\.?\d+(e[-+]?\d+)?/i); return m ? Number(m[0]) : NaN; };
const trShuf = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const trMath = s => { s = trEsc(s); try { if (window.katex) s = s.replace(/\$\$([^$]+)\$\$/g, (_, x) => katex.renderToString(x.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"), { throwOnError: false, displayMode: true })).replace(/\$([^$]+)\$/g, (_, x) => katex.renderToString(x.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"), { throwOnError: false })); } catch (e) {} return s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); };

if (typeof dv !== "undefined") {
  const ad = app.vault.adapter, ID = input && input.id;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const T = await rj(`_Data/tr/${ID}.json`, null);
  const root = dv.container.createDiv({ cls: "ot tr" });
  if (!T) { root.createDiv({ cls: "ot-muted", text: "This trainer's questions are missing." }); }
  else {
    if (T.mode === "type" && !window.ocMark) { try { await dv.view("_Scripts/automark"); } catch (e) {} }
    const KEY = "oc-tr-" + ID, st = Object.assign({ a: 1, b: 99 }, JSON.parse(localStorage.getItem(KEY) || "{}"));
    const keep = () => localStorage.setItem(KEY, JSON.stringify(st));
    let RES = await rj(TR_RES, {}); const R = () => (RES[ID] = RES[ID] || {});
    const chs = [...new Set(T.items.map(x => x.c).filter(x => x != null))].sort((a, b) => a - b);
    if (st.a < chs[0] || st.a > chs[chs.length - 1]) st.a = chs[0]; if (st.b > chs[chs.length - 1] || st.b < chs[0]) st.b = chs[chs.length - 1];
    // what to practise: everything, one chapter, one subtopic (12.3), or a chapter range
    const SECS = await rj("_Data/sections.json", {}), CHJ = await rj("_Data/chapters.json", {});
    if (!st.sel) st.sel = (st.a === chs[0] && st.b === chs[chs.length - 1]) ? "all" : st.a === st.b ? "c" + st.a : "range";
    let round = { n: 0, s: 0 }, cur = null, done = null, view = {};
    const stats = root.createDiv({ cls: "ot-stats" });
    const bar = root.createDiv({ cls: "ot-panel ot-row tr-topic" });
    const card = root.createDiv({ cls: "ot-panel tr-card" });
    if (chs.length) {
      const cnt = {}; for (const x of T.items) { if (x.c == null) continue; cnt["c" + x.c] = (cnt["c" + x.c] || 0) + 1; if (x.sec) cnt["s" + x.sec] = (cnt["s" + x.sec] || 0) + 1; }
      // "Practise 12.3 in a trainer" from the notes: start on that subtopic
      try { const f = JSON.parse(localStorage.getItem("astro:focus") || "null"); if (f && Date.now() - f.t < 2 * 3600e3 && st.focusT !== f.t && cnt[f.v]) { st.sel = f.v; st.focusT = f.t; keep(); } } catch (e) {}
      if (st.sel !== "all" && st.sel !== "range" && !cnt[st.sel]) st.sel = "all";
      const items = [{ v: "all", badge: "All", label: "All chapters", sub: `${T.items.length} questions` }];
      if (chs.length > 1) items.push({ v: "range", badge: "↔", label: "A range of chapters", sub: "Pick a first and last chapter" });
      for (const c of chs) {
        const ss = (SECS[c] || []).filter(([sid]) => cnt["s" + sid]);
        const whole = { v: "c" + c, badge: String(c), label: `Whole of chapter ${c}`, sub: `${cnt["c" + c] || 0} questions` };
        items.push(ss.length ? { v: "g" + c, badge: String(c), label: (CHJ[c] || {}).title || "Chapter " + c, sub: `${cnt["c" + c] || 0} questions · ${ss.length} subtopics`, kids: [whole, ...ss.map(([sid, t]) => ({ v: "s" + sid, badge: sid, label: t, sub: `${cnt["s" + sid]} questions` }))] }
          : Object.assign(whole, { label: (CHJ[c] || {}).title || "Chapter " + c }));
      }
      const label = () => { const S = st.sel; if (S === "all") return ["All", "All chapters"]; if (S === "range") return ["↔", `Chapters ${Math.min(st.a, st.b)} to ${Math.max(st.a, st.b)}`];
        if (S[0] === "c") { const c = Number(S.slice(1)); return [String(c), (CHJ[c] || {}).title || "Chapter " + c]; } const sid = S.slice(1), c = Number(sid.split(".")[0]); return [sid, ((SECS[c] || []).find(x => x[0] === sid) || [0, sid])[1]]; };
      bar.createSpan({ cls: "ot-k", text: "Topic" });
      const pill = bar.createEl("button", { cls: "oc-pill tr-pill" }); pill.type = "button";
      const paintPill = () => { const [n0, t0] = label(); pill.innerHTML = `<i class="oc-pill-n">${trEsc(n0)}</i><span class="oc-pill-t">${trEsc(t0)}</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>`; pill.classList.toggle("is-set", st.sel !== "all"); };
      paintPill();
      const rng = bar.createSpan({ cls: "tr-range" });
      const mk = v => { const s = rng.createEl("select", { cls: "dropdown" }); for (const c of chs) s.createEl("option", { text: String(c), value: String(c) }); s.value = String(v); return s; };
      const sA = mk(st.a); rng.createSpan({ text: "to" }); const sB = mk(st.b);
      const showRng = () => { rng.style.display = st.sel === "range" ? "" : "none"; };
      sA.onchange = () => { st.a = Number(sA.value); keep(); next(); }; sB.onchange = () => { st.b = Number(sB.value); keep(); next(); };
      const choose = v => { st.sel = v; if (v[0] === "c") st.a = st.b = Number(v.slice(1)); keep(); paintPill(); showRng(); next(); };
      pill.onclick = e => {
        e.stopPropagation();
        if (window.OCPick) window.OCPick.open(pill, { title: "Practise a topic", value: st.sel, items }, choose);
      };
      sA.addEventListener("change", paintPill); sB.addEventListener("change", paintPill);
      showRng();
    }
    const skipB = bar.createEl("button", { cls: "ot-btn", text: "Skip ▶" }); skipB.style.marginLeft = "auto"; skipB.onclick = () => next();
    const pool = () => {
      const S = st.sel || "all";
      if (S === "all") return T.items;
      if (S[0] === "c") { const c = Number(S.slice(1)); return T.items.filter(x => x.c === c); }
      if (S[0] === "s") { const s = S.slice(1); return T.items.filter(x => x.sec === s); }
      return T.items.filter(x => x.c == null || (x.c >= Math.min(st.a, st.b) && x.c <= Math.max(st.a, st.b)));
    };
    const drawStats = () => {
      const P = pool(), r = R(), seen = P.filter(x => r[x.id]);
      stats.innerHTML = `<div class="ot-stat"><b>${seen.length}<small>/${P.length}</small></b><span>tried</span></div><div class="ot-stat"><b>${seen.filter(x => r[x.id].last_s >= 1).length}</b><span>right last time</span></div><div class="ot-stat"><b>${round.n ? Math.round(100 * round.s / round.n) + "%" : "–"}</b><span>this session (${round.n})</span></div>`;
    };
    const miss = async (q, a, c) => { let m = await rj("_Data/auto-mistakes.json", []); if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src: T.title, q, a, c }); await wj("_Data/auto-mistakes.json", m.slice(-400)); };
    const record = async (s, qText, aText) => {
      RES = await rj(TR_RES, {}); const r = R(); const x = r[cur.id] = r[cur.id] || { n: 0, ok: 0 }; x.n++; x.ok += s; x.last_s = s; x.last = Date.now(); x.c = cur.c; if (cur.sec) x.x = cur.sec;
      await wj(TR_RES, RES);
      const A = await rj(TR_ACT, []); A.push({ t: Date.now(), k: ID, s, c: cur.c, q: cur.id, x: cur.sec || undefined }); await wj(TR_ACT, A.slice(-20000));
      round.n++; round.s += s; if (s < 1 && qText) await miss(qText, aText, cur.c);
      drawStats();
    };
    const pick = () => {
      const P = pool(); if (!P.length) return null; const r = R();
      const w = P.map(x => { const y = r[x.id]; return !y ? 2 : y.last_s >= 1 ? (Date.now() - y.last > 4 * 864e5 ? 0.8 : 0.15) : 3; });
      let t = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) return P[i]; } return P[P.length - 1];
    };
    const head = x => `<div class="tr-h">${x.c != null ? `<span class="ot-badge">${x.sec ? "Subtopic " + x.sec : "Chapter " + x.c}</span>` : ""}${x.tag ? `<span class="ot-badge">${trEsc(x.tag)}</span>` : ""}${R()[x.id] ? `<span class="ot-muted">seen ${R()[x.id].n}×</span>` : `<span class="ot-muted">new</span>`}</div>`;
    const nextRow = (extra) => `<div class="ot-row">${extra || ""}<button class="ot-btn is-main tr-next" style="margin-left:auto">Next ▶ <small>(Enter)</small></button></div>`;
    const wireNext = () => { const b = card.querySelector(".tr-next"); if (b) { b.onclick = next; setTimeout(() => b.focus(), 0); } };
    const verdict = (s, txt) => `<div class="tr-res ${s >= 1 ? "" : s > 0 ? "is-mid" : "is-bad"}"><b>${s >= 1 ? "✓ Correct" : s > 0 ? "~ Partly right" : "✗ Not quite"}</b>${txt ? `<div class="tr-ex">${txt}</div>` : ""}</div>`;
    const overrideBtn = s => s < 1 ? `<button class="ot-btn tr-over">I was right, count it</button>` : "";
    const wireOver = (s) => { const b = card.querySelector(".tr-over"); if (b) b.onclick = async () => { RES = await rj(TR_RES, {}); const y = R()[cur.id]; if (y) { y.ok += 1 - y.last_s; y.last_s = 1; await wj(TR_RES, RES); } round.s += 1 - s; drawStats(); b.remove(); }; };

    const M = {};
    // ---- multiple choice (and speed rounds)
    M.mcq = x => {
      if (!view.order) view.order = trShuf(x.opts.map((o, i) => i));
      let h = head(x) + `<div class="tr-q">${trMath(x.q)}</div><div class="tr-opts">${view.order.map(i => `<button class="tr-opt ${done ? (i === x.ans ? "is-right" : i === view.pick ? "is-wrong" : "") : ""}" data-i="${i}" ${done ? "disabled" : ""}>${trMath(x.opts[i])}</button>`).join("")}</div>`;
      if (done) h += verdict(done.s, trMath(x.ex || "")) + nextRow();
      card.innerHTML = h;
      card.querySelectorAll(".tr-opt").forEach(b => b.onclick = async () => { view.pick = Number(b.dataset.i); const s = view.pick === x.ans ? 1 : 0; done = { s }; await record(s, x.q, x.opts[x.ans]); draw(); });
      wireNext();
    };
    M.speed = x => {
      if (!view.t0) { view.t0 = Date.now(); }
      M.mcq(x);
      if (!window.__trSpeed || window.__trSpeed.id !== ID) window.__trSpeed = { id: ID, end: Date.now() + 60000, n: 0, s: 0 };
      const S = window.__trSpeed, left = Math.max(0, Math.round((S.end - Date.now()) / 1000));
      const clk = document.createElement("div"); clk.className = "tr-clock"; clk.innerHTML = left > 0 ? `<b>${left}s</b> left · ${S.s}/${S.n} this round` : `<b>Time!</b> ${S.s}/${S.n} in 60 s · <a class="tr-again">start a new round</a>`;
      card.prepend(clk); const ag = clk.querySelector(".tr-again"); if (ag) ag.onclick = () => { window.__trSpeed = null; next(); };
      clearTimeout(window.__trSpeedT); if (left > 0) window.__trSpeedT = setTimeout(() => { if (card.isConnected && !done) draw(); }, 1000);
      card.querySelectorAll(".tr-opt").forEach(b => { const f = b.onclick; b.onclick = async () => { if (Date.now() > S.end) return; S.n++; if (Number(b.dataset.i) === x.ans) S.s++; await f(); setTimeout(() => { if (Date.now() < S.end) next(); }, 450); }; });
    };
    // ---- true or false
    M.tf = x => {
      let h = head(x) + `<div class="tr-q">${trMath(x.s)}</div><div class="tr-opts tr-two">${[[true, "True"], [false, "False"]].map(([v, t]) => `<button class="tr-opt ${done ? (v === x.t ? "is-right" : v === view.pick ? "is-wrong" : "") : ""}" data-v="${v}" ${done ? "disabled" : ""}>${t}</button>`).join("")}</div>`;
      if (done) h += verdict(done.s, `<b>${x.t ? "True" : "False"}.</b> ${trMath(x.ex || "")}`) + nextRow();
      card.innerHTML = h;
      card.querySelectorAll(".tr-opt").forEach(b => b.onclick = async () => { view.pick = b.dataset.v === "true"; const s = view.pick === x.t ? 1 : 0; done = { s }; await record(s, "True or false: " + x.s, (x.t ? "True. " : "False. ") + (x.ex || "")); draw(); });
      wireNext();
    };
    // ---- written answer, auto-marked with the shared marker (ticks can be changed, or self-mark)
    M.type = x => {
      card.innerHTML = head(x) + `<div class="tr-q">${trMath(x.q)}</div>`;
      if (!window.ocMark) { card.innerHTML += `<p class="ot-muted">The marker didn't load.</p>`; return; }
      window.ocMark.widget(card, {
        key: "oc-tr-w-" + ID + "-" + x.id, q: x.q, points: (x.pts || [x.a]).map(t => ({ t })), rows: x.rows || 4,
        placeholder: x.ph || "Type your answer in full sentences.", model: `<div class="tr-model">${trMath(x.a)}</div>`,
        onSave: async rr => { const got = rr && rr.of ? rr.got / rr.of : 0; await record(got >= 1 ? 1 : got, x.q, x.a); next(); }, onSkip: () => next()
      });
    };
    // ---- one word or phrase
    M.cloze = x => {
      let h = head(x) + `<div class="tr-q">${trMath(x.q)}</div>`;
      h += done ? verdict(done.s, `${done.given ? `You wrote <i>${trEsc(done.given)}</i> · ` : ""}answer: <b>${trMath(x.a)}</b>${x.ex ? "<br>" + trMath(x.ex) : ""}`) + nextRow(overrideBtn(done.s))
        : `<div class="ot-row"><input class="tr-in" placeholder="Type the missing word(s) and press Enter" autocomplete="off"><button class="ot-btn is-main tr-chk">Check</button><button class="ot-btn tr-show">Show me</button></div>`;
      card.innerHTML = h;
      const inp = card.querySelector(".tr-in");
      const go = async v => { const s = trClose(v, [x.a, ...(x.alts || [])]); done = { s, given: v.trim() }; await record(s, x.q, x.a); draw(); };
      if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === "Enter") go(inp.value); }; card.querySelector(".tr-chk").onclick = () => go(inp.value); card.querySelector(".tr-show").onclick = () => go(""); }
      wireOver(done && done.s); wireNext();
    };
    // ---- numerical answer with tolerance
    M.numeric = x => {
      let h = head(x) + `<div class="tr-q">${trMath(x.q)}</div>`;
      if (done) {
        h += verdict(done.s, `${done.given !== "" ? `You wrote <i>${trEsc(done.given)}</i> · ` : ""}answer: <b>${trMath(x.ans_text)}</b>`) + `<details class="tr-work" open><summary>Worked answer</summary>${(x.work || []).map(l => `<div>${trMath(l)}</div>`).join("")}</details>` + nextRow(overrideBtn(done.s));
      } else h += `<div class="ot-row"><input class="tr-in" inputmode="decimal" placeholder="Your answer${x.unit ? " in " + trEsc(x.unit) : ""} (e.g. 3.2e5)" autocomplete="off"><span class="ot-muted">${trEsc(x.unit || "")}</span><button class="ot-btn is-main tr-chk">Check</button><button class="ot-btn tr-show">Show me</button></div><div class="ot-muted tr-tip">Within ${Math.round(100 * (x.tol || 0.03))}% counts. Powers of ten: type 3.2e5 or 3.2×10^5.</div>`;
      card.innerHTML = h;
      const inp = card.querySelector(".tr-in");
      const go = async v => { const g = trNum(v), rel = Math.abs(g - x.ans) / Math.max(Math.abs(x.ans), 1e-300); let s = isNaN(g) ? 0 : rel <= (x.tol || 0.03) ? 1 : rel <= 3 * (x.tol || 0.03) ? 0.5 : 0; done = { s, given: v.trim() }; await record(s, x.q, x.ans_text); draw(); };
      if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === "Enter") go(inp.value); }; card.querySelector(".tr-chk").onclick = () => go(inp.value); card.querySelector(".tr-show").onclick = () => go(""); }
      wireOver(done && done.s); wireNext();
    };
    // ---- put the steps in order
    M.order = x => {
      if (!view.shuf) { view.shuf = trShuf(x.steps.map((s, i) => i)); if (view.shuf.every((v, i) => v === i) && x.steps.length > 1) view.shuf.reverse(); view.got = []; }
      const left = view.shuf.filter(i => !view.got.includes(i));
      let h = head(x) + `<div class="tr-q"><b>${trMath(x.name)}</b><div class="ot-muted">Click the steps in the right order.${x.start ? " Start: " + trMath(x.start) : ""}</div></div>`;
      h += `<ol class="tr-ord">${view.got.map((i, k) => `<li class="${done ? (i === k ? "is-right" : "is-wrong") : ""}">${trMath(x.steps[i])}</li>`).join("")}</ol>`;
      if (!done) h += `<div class="tr-opts tr-col">${left.map(i => `<button class="tr-opt" data-i="${i}">${trMath(x.steps[i])}</button>`).join("")}</div><div class="ot-row"><button class="ot-btn tr-undo">Undo</button></div>`;
      else h += verdict(done.s, `${done.right}/${x.steps.length} in the right place.<ol class="tr-key">${x.steps.map(s => `<li>${trMath(s)}</li>`).join("")}</ol>${x.goal ? "Result: " + trMath(x.goal) : ""}`) + nextRow();
      card.innerHTML = h;
      card.querySelectorAll(".tr-opt").forEach(b => b.onclick = async () => { view.got.push(Number(b.dataset.i)); if (view.got.length === x.steps.length) { const right = view.got.filter((v, k) => v === k).length; const s = right === x.steps.length ? 1 : right / x.steps.length >= 0.6 ? 0.5 : 0; done = { s, right }; await record(s, "Put in order: " + x.name, x.steps.join(" → ")); } draw(); });
      const u = card.querySelector(".tr-undo"); if (u) u.onclick = () => { view.got.pop(); draw(); };
      wireNext();
    };
    // ---- sort items into categories
    M.classify = x => {
      if (!view.items) { view.items = trShuf(x.items).slice(0, 8); view.ans = {}; }
      let h = head(x) + `<div class="tr-q"><b>${trMath(x.name)}</b><div class="ot-muted">Choose a group for each item, then check.</div></div><div class="tr-cls">`;
      for (const [it, cat] of view.items) {
        const a = view.ans[it];
        h += `<div class="tr-cli ${done ? (a === cat ? "is-right" : "is-wrong") : ""}"><span>${trMath(it)}</span><div class="tr-cats">${x.cats.map(c => `<button class="ot-chip ${a === c ? "is-on" : ""}" data-it="${trEsc(it)}" data-c="${trEsc(c)}" ${done ? "disabled" : ""}>${trEsc(c)}</button>`).join("")}</div>${done && a !== cat ? `<em>→ ${trEsc(cat)}</em>` : ""}</div>`;
      }
      h += `</div>`;
      h += done ? verdict(done.s, `${done.right}/${view.items.length} sorted correctly.`) + nextRow() : `<div class="ot-row"><button class="ot-btn is-main tr-chk">Check</button></div>`;
      card.innerHTML = h;
      card.querySelectorAll(".tr-cats .ot-chip").forEach(b => b.onclick = () => { view.ans[b.dataset.it] = b.dataset.c; draw(); });
      const ck = card.querySelector(".tr-chk"); if (ck) ck.onclick = async () => { const right = view.items.filter(([it, c]) => view.ans[it] === c).length; const s = right === view.items.length ? 1 : right / view.items.length >= 0.6 ? 0.5 : 0; done = { s, right }; await record(s, "Sort: " + x.name, view.items.map(([a, b]) => `${a} → ${b}`).join("; ")); draw(); };
      wireNext();
    };
    // ---- flashcards: think, flip, rate
    M.flip = x => {
      let h = head(x) + `<div class="tr-q">${trMath(x.q)}</div>`;
      if (!view.open) h += `<div class="ot-row"><button class="ot-btn is-main tr-flip">Show answer <small>(Space)</small></button></div>`;
      else h += `<div class="tr-model">${trMath(x.a)}</div>` + (done ? nextRow() : `<div class="ot-row tr-rate"><button class="ot-btn tr-r" data-s="0">✗ Didn't know</button><button class="ot-btn tr-r" data-s="0.5">~ Partly</button><button class="ot-btn is-main tr-r" data-s="1">✓ Knew it</button></div>`);
      card.innerHTML = h;
      const f = card.querySelector(".tr-flip"); if (f) { f.onclick = () => { view.open = true; draw(); }; setTimeout(() => f.focus(), 0); }
      card.querySelectorAll(".tr-r").forEach(b => b.onclick = async () => { const s = Number(b.dataset.s); done = { s }; await record(s, x.q, x.a); next(); });
      wireNext();
    };
    // ---- examiner mode: decide the mark for a sample answer
    M.mark = x => {
      let h = head(x) + `<div class="tr-q">${trMath(x.q)}</div><div class="tr-samp"><span class="ot-k">Student's answer</span><div>${trMath(x.ans)}</div></div><details class="tr-work" ${done ? "open" : ""}><summary>Mark scheme (${x.of} mark${x.of > 1 ? "s" : ""})</summary>${x.ms.map(m => `<div>• ${trMath(m)}</div>`).join("")}</details>`;
      h += `<div class="tr-opts tr-marks">${Array.from({ length: x.of + 1 }, (_, i) => `<button class="tr-opt ${done ? (i === x.got ? "is-right" : i === view.pick ? "is-wrong" : "") : ""}" data-i="${i}" ${done ? "disabled" : ""}>${i}</button>`).join("")}</div>`;
      if (done) h += verdict(done.s, `The answer earns <b>${x.got}/${x.of}</b>. ${trMath(x.why || "")}`) + nextRow();
      card.innerHTML = h;
      card.querySelectorAll(".tr-opt").forEach(b => b.onclick = async () => { view.pick = Number(b.dataset.i); const s = view.pick === x.got ? 1 : Math.abs(view.pick - x.got) === 1 ? 0.5 : 0; done = { s }; await record(s, "Mark this answer: " + x.q, `${x.got}/${x.of}: ${x.why || ""}`); draw(); });
      wireNext();
    };

    const draw = () => { if (!cur) { card.innerHTML = `<p class="ot-muted">No questions in this chapter range.</p>`; return; } (M[T.mode] || M.mcq)(cur); };
    const next = () => { cur = pick(); done = null; view = {}; drawStats(); draw(); };
    root.addEventListener("keydown", e => { if (e.key === " " && T.mode === "flip" && !view.open && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); view.open = true; draw(); } });
    next();
  }
}
