// Progress overview, StudyZen style: Day / Week / Month / All time, study-time chart, streak ring, day dots, totals, every trainer, every subtopic and badges.
// Needs, earlier on the page: dv.view("_Scripts/decks", {silent: true}) and dv.view("_Scripts/game", {silent: true}).
//   await dv.view("_Scripts/zenprog", {trainers: [[key, page, emoji, about, group, pool], ...], totals: {qbank, chq, chapters, papers, minis}})
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const T = (input && input.trainers) || [], TOT = (input && input.totals) || {};
  const [act, focus, ep, SECS, SIDX, TRR, QBR, READ, PAP, CHS] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/focus.json", []), rj("_Data/exam-prep.json", {}),
    rj("_Data/sections.json", {}), rj("_Data/sec-index.json", { tr: {}, qb: {} }), rj("_Data/tr-results.json", {}), rj("_Data/qbank-results.json", {}), rj("_Data/notes-read.json", {}), rj("_Data/papers.json", []), rj("_Data/chapters.json", {})]);
  // every subtopic, all time: read in the notes, answers in the trainers and Question Bank (via _Data/sec-index.json), pool size
  const SS = {}; const sv = id => (SS[id] = SS[id] || { n: 0, ok: 0, tried: 0, pool: 0, last: 0 });
  for (const [k, str] of Object.entries(SIDX.tr || {})) { const L = str.split("|"); L.forEach(x => { if (x) sv(x).pool++; }); for (const [id, r] of Object.entries(TRR[k] || {})) { const x = r && (r.x || L[Number(id.slice(k.length + 1))]); if (!x || !r.n) continue; const o = sv(x); o.n += r.n; o.ok += r.ok || 0; o.tried++; o.last = Math.max(o.last, r.last || 0); } }
  for (const [id, x] of Object.entries(SIDX.qb || {})) { if (!x) continue; const o = sv(x); o.pool++; const r = QBR[id]; if (r && r.marks) { o.n++; o.ok += r.got / r.marks; o.tried++; o.last = Math.max(o.last, r.t || 0); } }
  const SECL = Object.entries(SECS).flatMap(([n, L]) => L.map(([id, t]) => ({ n: Number(n), id, t })));
  const secState = x => { const o = SS[x.id], rd = READ[x.id], a = o && o.n ? o.ok / o.n : null; return { o, rd, a, lv: a != null ? (a >= .75 ? 4 : a >= .5 ? 3 : 2) : rd ? 1 : 0, mastered: a != null && a >= .75 && o.tried >= 5 }; };
  const PKIND = {}; for (const x of PAP) PKIND[x.paper] = x.code.slice(0, 2);
  if (!window.ocIconData) { try { window.ocIconData = JSON.parse(await ad.read("_Scripts/icons/icons.json")); } catch (e) { window.ocIconData = { icons: {}, pages: {} }; } }
  const ID = window.ocIconData, GRAD = ["linear-gradient(135deg,#a99cfb,#7c6cf0)", "linear-gradient(135deg,#6fd6c5,#13a57c)", "linear-gradient(135deg,#ffc27a,#f08a3c)", "linear-gradient(135deg,#ff9fb2,#e14b66)", "linear-gradient(135deg,#8fc7ff,#3d8bfd)", "linear-gradient(135deg,#ffd76a,#e0a21e)", "linear-gradient(135deg,#c4a6ff,#9157f0)"];
  const svgOf = (page, s) => { const n = (ID.pages || {})[page], p = n && (ID.icons || {})[n]; return p ? `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>` : ""; };
  const tile = (page, gi, s, cls) => `<span class="${cls}" style="background:${GRAD[gi % GRAD.length]}">${svgOf(page, s)}</span>`;
  const link = (path, inner, cls = "") => `<a class="internal-link ${cls}" data-href="${esc(path)}" href="#/${encodeURI(path)}">${inner}</a>`;
  const fmt = n => Number(n || 0).toLocaleString("en-GB");
  const DAY = 864e5, D0 = new Date(); D0.setHours(0, 0, 0, 0); const today = D0.getTime();
  const dayOf = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const Gm = window.ocGame ? await window.ocGame.compute().catch(() => null) : null;
  let cs = { total: 0, learned: 0, mature: 0, due: 0 };
  if (window.ocDecks) { try { for (const c of await window.ocDecks.all()) { cs.total += c.n || 1; if (c.known && !c.sr) cs.learned += c.n || 1; if (!c.sr && c.kdue) { if (c.kiv >= 21) cs.mature++; if (c.kdue <= Date.now()) cs.due++; } for (const m of (c.sr || "").matchAll(/!(\d{4}-\d\d-\d\d),(\d+),\d+/g)) { cs.learned++; if (+m[2] >= 21) cs.mature++; if (new Date(m[1] + "T00:00:00").getTime() <= today) cs.due++; } } } catch (e) {} }
  const papers = []; for (const [p, slots] of Object.entries(ep.papers || {})) for (const x of Object.values(slots)) if (x && x.t) { const m = String(x.s || "").match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)/); papers.push({ t: x.t, v: m ? m[1] / m[2] : null }); }
  const perDay = {}; for (const a of act) perDay[dayOf(a.t)] = (perDay[dayOf(a.t)] || 0) + 1; for (const f of focus) perDay[dayOf(f.t)] = (perDay[dayOf(f.t)] || 0) + 1;
  const allDays = Object.keys(perDay).map(Number).sort((a, b) => a - b);
  let best = 0, run = 0; allDays.forEach((d, i) => { run = i && Math.round((d - allDays[i - 1]) / DAY) === 1 ? run + 1 : 1; best = Math.max(best, run); });
  let cur = 0; for (let d = perDay[today] ? today : today - DAY; perDay[d]; d -= DAY) cur++;
  const start = allDays[0] || today;
  const GROUPS = ["Recall", "Understanding", "Calculation", "Exam Practice"], GC = { "Recall": 0, "Understanding": 1, "Calculation": 2, "Exam Practice": 3 };
  const LITE = !!(input && input.lite);
  let range = (input && input.range) || localStorage.getItem("astro:prog-range") || "All time", grp = localStorage.getItem("astro:prog-grp") || "Recall";
  const root = dv.container.createDiv({ cls: "zg" });
  const minsIn = (a, b) => new Set(act.filter(x => x.t >= a && x.t < b).map(x => Math.floor(x.t / 6e4))).size + focus.filter(f => f.t >= a && f.t < b).reduce((s, f) => s + (f.min || 0), 0);
  const hm = m => m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
  const ago = t => { if (!t) return "–"; const d = Math.round((today - dayOf(t)) / DAY); return d <= 0 ? "today" : d === 1 ? "yesterday" : d < 7 ? `${d} days ago` : d < 14 ? "last week" : new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
  const paint = () => {
    const now = Date.now(), wk0 = today - ((D0.getDay() + 6) % 7) * DAY, mo0 = new Date(D0.getFullYear(), D0.getMonth(), 1).getTime();
    const from = range === "Day" ? today : range === "Week" ? wk0 : range === "Month" ? mo0 : 0;
    const ev = act.filter(a => a.t >= from), sc = ev.filter(a => a.s != null), acc = sc.length ? Math.round(100 * sc.reduce((s, a) => s + Number(a.s), 0) / sc.length) : null;
    const days = new Set(ev.map(a => dayOf(a.t))).size, mins = minsIn(from, now + 1);
    // chart buckets
    let buckets = [];
    if (range === "Day") buckets = Array.from({ length: 8 }, (_, i) => [today + i * 3 * 36e5, today + (i + 1) * 3 * 36e5, `${String(i * 3).padStart(2, "0")}:00`, Date.now() >= today + i * 3 * 36e5 && Date.now() < today + (i + 1) * 3 * 36e5]);
    else if (range === "Week") buckets = Array.from({ length: 7 }, (_, i) => [wk0 + i * DAY, wk0 + (i + 1) * DAY, "MTWTFSS"[i], wk0 + i * DAY === today]);
    else if (range === "Month") { const dim = new Date(D0.getFullYear(), D0.getMonth() + 1, 0).getDate(); for (let w = 0; w * 7 < dim; w++) { const a = mo0 + w * 7 * DAY, b = Math.min(mo0 + Math.min(dim, (w + 1) * 7) * DAY); buckets.push([a, b, `${w * 7 + 1}–${Math.min(dim, (w + 1) * 7)}`, today >= a && today < b]); } }
    else { const s = new Date(start), n = Math.max(4, (D0.getFullYear() - s.getFullYear()) * 12 + D0.getMonth() - s.getMonth() + 2); const first = new Date(D0.getFullYear(), D0.getMonth() - Math.min(n, 12) + 2, 1); for (let i = 0; i < Math.min(n, 12); i++) { const a = new Date(first.getFullYear(), first.getMonth() + i, 1).getTime(), b = new Date(first.getFullYear(), first.getMonth() + i + 1, 1).getTime(); buckets.push([a, b, new Date(a).toLocaleDateString("en-GB", { month: "short" }), today >= a && today < b]); } }
    const vals = buckets.map(([a, b]) => minsIn(a, b)), mx = Math.max(1, ...vals);
    const big = mins >= 60 ? `${Math.floor(mins / 60)}<small>h</small> ${mins % 60}<small>m</small>` : `${mins}<small>m</small>`;
    const sinceTxt = range === "All time" ? (allDays.length ? `Since you started · ${new Date(start).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : "Nothing logged yet") : range === "Day" ? "Today" : range === "Week" ? "This week" : "This month";
    // streak ring
    const r = 46, c = 2 * Math.PI * r, f = best ? Math.min(1, cur / best) : 0;
    // last 49 days of dots
    const dmx = Math.max(1, ...Object.values(perDay));
    const dots = Array.from({ length: 49 }, (_, i) => { const d = today - (48 - i) * DAY, n = perDay[d] || 0, l = n === 0 ? 0 : n <= dmx * .25 ? 1 : n <= dmx * .5 ? 2 : n <= dmx * .75 ? 3 : 4; return `<i class="l${l}" title="${new Date(d).toLocaleDateString("en-GB")}: ${n}"></i>`; }).join("");
    const cnt = k => act.filter(a => a.k === k).length, qset = k => new Set(act.filter(a => a.k === k && a.q != null).map(a => a.q)).size;
    const chs = new Set(act.filter(a => a.c != null).map(a => Number(a.c))).size;
    const pSat = c => Object.entries(ep.papers || {}).filter(([p, sl]) => PKIND[p] === c && Object.values(sl).some(x => x && x.t)).length;
    const bestP = papers.filter(p => p.v != null).sort((a, b) => b.v - a.v)[0];
    const tiles = [[hm(mins), "studied"], [days, "days studied"], [fmt(ev.length), "things done"], [acc == null ? "–" : acc + "%", "accuracy"],
      [`${best} day${best === 1 ? "" : "s"}`, `best streak · now ${cur}`], [Gm ? `Level ${Gm.lv.L}` : "Level 0", Gm ? `${esc(Gm.lv.title)} · ${fmt(Gm.xp)} XP` : "0 XP"],
      [`${fmt(cs.learned)} / ${fmt(cs.total)}`, `flashcards learned · ${cs.mature} mature · ${cs.due} due`], [`${fmt(qset("qbank") || cnt("qbank"))} / ${fmt(TOT.qbank)}`, "Question Bank answered"],
      [`${fmt(cnt("chq"))} / ${fmt(TOT.chq)}`, "chapter questions tried"], [`${papers.length}`, `paper attempts${bestP ? ` · best ${Math.round(100 * bestP.v)}%` : ""}`],
      ...[["CH", "chapter papers sat"], ["PP", "practice papers sat"], ["TP", "topic papers sat"]].map(([c, l]) => [`${pSat(c)} / ${PAP.filter(x => x.code.startsWith(c)).length}`, l]),
      [`${SECL.filter(x => READ[x.id]).length} / ${SECL.length}`, "subtopics read in the notes"], [`${SECL.filter(x => SS[x.id] && SS[x.id].n).length} / ${SECL.length}`, "subtopics practised"],
      [`${SECL.filter(x => secState(x).mastered).length} / ${SECL.length}`, "subtopics mastered · 75%+ over 5+ questions"],
      [`${cnt("mini")} / ${fmt(TOT.minis)}`, "mini papers marked"], [cnt("mock"), "mock exams sat"], [`${chs} / ${fmt(TOT.chapters)}`, "chapters practised"],
      [Gm ? Gm.B.filter(b => b.tier > 0).length : 0, "badges started"], [Gm ? Gm.A.filter(a => a.ok).length : 0, "achievements"], [cnt("redo"), "mistakes redone"]];
    // every trainer
    const rows = T.filter(t => t[4] === grp).map(([k, page, emo, about, g, pool]) => {
      const e = ev.filter(a => a.k === k), s = e.filter(a => a.s != null), a = s.length ? Math.round(100 * s.reduce((x, y) => x + Number(y.s), 0) / s.length) : null;
      const tried = pool ? Math.min(pool, TRR[k] ? Object.keys(TRR[k]).length : new Set(act.filter(x => x.k === k).map(x => x.q != null ? x.q : x.t)).size) : 0, last = e.length ? e[e.length - 1].t : null;
      return { k, page, emo, g, pool, n: e.length, a, tried, last };
    });
    const gev = ev.filter(a => T.some(t => t[0] === a.k)), gsc = gev.filter(a => a.s != null);
    const usedN = new Set(gev.map(a => a.k)).size;
    const accCol = a => a == null ? "" : a >= 75 ? "is-good" : a >= 50 ? "is-mid" : "is-bad";
    const B = Gm ? [...Gm.B].filter(b => !b.chapter).sort((a, b) => (b.tier - a.tier) || (b.v / (b.next || 1)) - (a.v / (a.next || 1))).slice(0, 5) : [];
    const TIER = [["Locked", "#e9e7f5", "#bdb8dc"], ["Bronze", "#f3b680", "#c26b2c"], ["Silver", "#dfe3ea", "#8e96a3"], ["Gold", "#ffd76a", "#e0a21e"], ["Platinum", "#b9b0ff", "#7c6cf0"], ["Diamond", "#9be7ff", "#3aa6d8"]];
    root.innerHTML = `
    <div class="zg-head"><small>Overview</small><h1>Your progress</h1></div>
    <div class="zg-seg">${["Day", "Week", "Month", "All time"].map(x => `<button data-r="${x}" class="${x === range ? "is-on" : ""}">${x}</button>`).join("")}</div>
    <div class="zg-top">
      <div class="zg-card zg-time"><div class="zg-time-h"><div><div class="zg-big">${big}</div><span>${sinceTxt}</span></div><em>${days} study day${days === 1 ? "" : "s"}</em></div>
        <div class="zg-bars">${buckets.map(([a, b, l, on], i) => `<div class="${on ? "is-on" : ""}" title="${hm(vals[i])}"><i style="height:${Math.max(4, 100 * vals[i] / mx)}%"></i><span>${l}</span></div>`).join("")}</div></div>
      <div class="zg-card zg-streak"><svg viewBox="0 0 120 120"><defs><linearGradient id="zgr" x1="0" x2="1"><stop offset="0" stop-color="#8b7cf6"/><stop offset="1" stop-color="#2dd4bf"/></linearGradient></defs><circle cx="60" cy="60" r="${r}" class="bg"/><circle cx="60" cy="60" r="${r}" class="fg" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 60 60)"/><text x="60" y="71">${cur}</text></svg><span>day streak<br>best ${best}</span></div>
      <div class="zg-card zg-dots"><span>Every day, last 7 weeks</span><div>${dots}</div></div>
    </div>
    <div class="zg-tot">${tiles.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
    <div class="zg-card zg-trt">
      <div class="zg-trt-h"><h2>Every trainer · ${range}</h2><div class="zg-seg is-small">${GROUPS.map(g => `<button data-g="${g}" class="${g === grp ? "is-on" : ""}">${g}</button>`).join("")}</div></div>
      <div class="zg-sum"><div><b>${usedN}<small>/${T.length}</small></b><span>trainers used</span></div><div><b>${fmt(gev.length)}</b><span>answers marked</span></div><div><b>${gsc.length ? Math.round(100 * gsc.reduce((s, a) => s + Number(a.s), 0) / gsc.length) + "%" : "–"}</b><span>overall accuracy</span></div></div>
      <div class="zg-row zg-rh"><span></span><span>Trainer</span><span>Answers</span><span>Tried of pool</span><span>Accuracy</span><span>Last used</span></div>
      ${rows.map(x => link(x.page, `${tile(x.page, GC[x.g], 16, "zg-ti")}<b>${esc(x.page)}</b><span class="zg-n">${fmt(x.n)}</span><span class="zg-pool"><span class="zg-bar"><i style="width:${x.pool ? Math.min(100, 100 * x.tried / x.pool) : 0}%"></i></span><small>${fmt(x.tried)} / ${fmt(x.pool)}</small></span><span class="zg-acc ${accCol(x.a)}">${x.a == null ? "–" : x.a + "%"}</span><span class="zg-last">${ago(x.last)}</span>`, "zg-row" + (x.n ? "" : " is-off"))).join("")}
    </div>
    <div class="zg-card zg-map">
      <div class="zg-trt-h"><h2>Every subtopic · all time</h2><div class="zg-key"><span><i class="l0"></i>Not started</span><span><i class="l1"></i>Read</span><span><i class="l2"></i>Under 50%</span><span><i class="l3"></i>50–74%</span><span><i class="l4"></i>75%+</span></div></div>
      <div class="zg-map-g">${Object.keys(SECS).map(Number).sort((a, b) => a - b).map(n => { const L = SECL.filter(x => x.n === n), st = L.map(secState), ch = CHS[n] || {};
        return `<div class="zg-mrow"><em>${n}</em><b title="${esc(ch.title)}">${esc(ch.title || "Chapter " + n)}</b><span class="zg-cells">${L.map((x, i) => { const q = st[i], o = q.o;
          const tip = `${x.id} ${x.t}\n${q.rd ? `Read ${ago(Math.max(q.rd.s || 0, q.rd.f || 0))}` : "Not read yet"}${o && o.n ? ` · ${fmt(o.n)} answers, ${Math.round(100 * q.a)}%` : ""} · tried ${fmt(o ? o.tried : 0)} of ${fmt(o ? o.pool : 0)} questions`;
          return `<a class="zg-cell l${q.lv}" data-sub="${esc(x.id)}" data-n="${n}" title="${esc(tip)}" href="#/${encodeURI((ch.folder || "") + "/" + String(n).padStart(2, "0") + " Simple Notes")}"></a>`; }).join("")}</span><small>${st.filter(q => q.rd).length}/${L.length} read · ${st.filter(q => q.o && q.o.n).length}/${L.length} practised</small></div>`; }).join("")}</div>
    </div>
    ${LITE ? "" : `<div class="zg-sec"><h2>More progress pages</h2></div>
    <div class="zg-more">${[["All-Time Stats", "e-chart", 4, "Everything, all time"], ["Quests and Records", "g-map", 5, "Quests and bests"], ["Badges", "g-medal", 6, "Bronze to diamond"], ["Weak Spots", "i-flame", 0, "Where marks are lost"], ["Progress Report", "g-swap", 1, "This week vs last"], ["Focus Timer", "g-timer", 2, "Timed sessions"], ["Study Plan", "g-compass", 3, "What to do next"], ["Mistake Log", "g-day", 4, "Everything you got wrong"]]
      .map(([p, ic, ci, d]) => link(p, `${tile(p, ci, 20, "oc-gi")}<div><b>${p}</b><span>${d}</span></div>`, "zg-mc")).join("")}</div>`}
    ${!LITE && B.length ? `<div class="zg-sec"><h2>Badges</h2>${link("Badges", "All badges")}</div><div class="zg-badges">${B.map(b => { const t = TIER[Math.min(5, b.tier)]; return link("Badges", `<span class="zg-medal" style="background:radial-gradient(circle at 35% 30%, ${t[1]}, ${t[2]})">${esc(b.icon)}</span><b>${esc(b.name)}</b><span>${b.tier ? `${t[0]} · ${fmt(Math.round(b.total || b.v))}${b.unit || ""}` : "Locked"}</span>`, "zg-badge"); }).join("")}</div>` : ""}`;
  };
  paint();
  root.addEventListener("click", e => {
    const sc = e.target.closest("[data-sub]"); if (sc) { try { sessionStorage.setItem("astro:sub:" + sc.dataset.n, sc.dataset.sub); } catch (er) {} return; }
    const r = e.target.closest("[data-r]"); if (r) { range = r.dataset.r; localStorage.setItem("astro:prog-range", range); paint(); return; }
    const g = e.target.closest("[data-g]"); if (g) { grp = g.dataset.g; localStorage.setItem("astro:prog-grp", grp); paint(); }
  });
}
