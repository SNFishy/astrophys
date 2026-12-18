/* AstroPhys topics navigation (the same system as EngRev):
   - a "Topics" panel: fields → chapters → that chapter's subtopics. Docked beside the rail on wide screens when a
     chapter is open, a drawer everywhere else (the ☰ button in the chapter tabs, or the rail's Topics button).
   - chapter tabs grouped the way you study: Learn / Practise / Test, then that group's pages.
   - a subtopic dropdown on the notes pages: pick 12.3 and the page shows just that section, with ‹ › to step through.
   The chosen subtopic is remembered per chapter for this visit, so Simple and Full notes stay on the same one. */
(function () {
  const $ = s => document.querySelector(s), V = window.OCVault;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "astro:nav";
  const st = Object.assign({ hidden: false, open: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } })());
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  let CH = {}, FIELDS = [], SECS = {}, loading = null;

  const L = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const FI = [
    `<circle cx="12" cy="12" r="8.5" ${L}/><path d="m15.5 8.5-2 5-5 2 2-5z" ${L}/>`,
    `<circle cx="12" cy="12" r="4.5" ${L}/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-24 12 12)" ${L}/>`,
    `<path d="M3 17a9 9 0 0 1 18 0M6.5 17a5.5 5.5 0 0 1 11 0M10 17a2 2 0 0 1 4 0" ${L}/>`,
    `<circle cx="12" cy="12" r="8.5" ${L}/><path d="M4 9.5c3 1.5 5 0 7.5 1.5s2 4.5 5 4.5M14 3.8c-1 2 .5 3.2 2.5 3.4 1.8.2 2.6 1.4 2.8 2.6" ${L}/>`,
    `<path d="m3.5 11.5 12-6 2 4-12 6zM15.5 5.5l3-1.5 2 4-3 1.5M10 13.2 7 21M11.6 12.4 15 21" ${L}/>`,
    `<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" ${L}/>`,
    `<path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M5.3 18.7l2.8-2.8M15.9 8.1l2.8-2.8" ${L}/><circle cx="12" cy="12" r="2.4" ${L}/>`,
    `<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" ${L}/>`,
    `<path d="M12 12c3-4 9-3 9 0s-6 5-9 3-6-6-3-9 7 0 6 3" ${L}/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>`,
  ];
  const fIcon = i => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">${FI[i % FI.length]}</svg>`;

  // chapter pages, grouped: learn it, practise it, test it. [page file name, label]
  const GROUPS = [
    { k: "learn", label: "Learn", pages: [["Simple Notes", "Simple notes"], ["Source Notes", "Full notes"], ["Definitions", "Definitions"], ["Equations", "Equations"], ["Derivations", "Derivations"]] },
    { k: "practise", label: "Practise", pages: [["Flashcards", "Flashcards"], ["Practice Questions", "Questions"], ["@Trainers", "Trainers"]] },
    { k: "test", label: "Test", pages: [["Exam Paper", "Exam paper"], ["Mark Scheme", "Mark scheme"]] },
  ];
  const TABLAB = { Source: "Source Notes", Simple: "Simple Notes", Derivations: "Derivations", Flashcards: "Flashcards", Questions: "Practice Questions", Paper: "Exam Paper", Defs: "Definitions", Eqns: "Equations", "Mark scheme": "Mark Scheme" };
  const groupOf = page => GROUPS.find(g => g.pages.some(p => p[0] === page)) || GROUPS[0];
  const NOTES = new Set(["Simple Notes", "Source Notes"]);

  const load = () => loading || (loading = (async () => {
    const rd = async (p, d) => { try { return JSON.parse(await V.read(p)); } catch (e) { return d; } };
    [CH, FIELDS, SECS] = await Promise.all([rd("_Data/chapters.json", {}), rd("_Data/fields.json", {}).then(f => f.fields || []), rd("_Data/sections.json", {})]);
  })());

  const curInfo = () => {
    const p = (window.OC && OC.current) || "";
    const m = p.match(/^(?:01 Chapters\/\d+ [^/]+|02 Definitions|03 Equations)\/(\d+) (.+)\.md$/);
    return m ? { n: Number(m[1]), page: m[2], path: p } : { n: null, page: null, path: p };
  };
  const nn = n => String(n).padStart(2, "0");
  const fileOf = (n, page) => page === "Definitions" ? `02 Definitions/${nn(n)} Definitions` : page === "Equations" ? `03 Equations/${nn(n)} Equations` : `${CH[n].folder}/${nn(n)} ${page}`;
  const has = (n, page) => CH[n] && V.set.has(fileOf(n, page) + ".md");
  const link = (n, page) => "#/" + encodeURI(fileOf(n, page));
  const fieldOf = n => FIELDS.findIndex(f => n >= f.from && n <= f.to);

  // ---------- subtopic state (per chapter, this visit)
  const subKey = n => "astro:sub:" + n;
  const getSub = n => { try { return sessionStorage.getItem(subKey(n)) || ""; } catch (e) { return ""; } };
  const setSub = (n, s) => { try { s ? sessionStorage.setItem(subKey(n), s) : sessionStorage.removeItem(subKey(n)); } catch (e) {} };

  // ---------- Topics panel
  const wide = () => matchMedia("(min-width: 1180px)").matches;
  const docked = () => wide() && !!curInfo().n;
  const apply = () => {
    const on = docked() && !st.hidden, b = document.body;
    b.classList.toggle("oc-side-on", on); b.classList.toggle("oc-side-off", !on);
    if (on) b.classList.remove("oc-side-drawer");
  };
  const close = () => document.body.classList.remove("oc-side-drawer");
  const toggle = () => { if (docked()) { st.hidden = !st.hidden; keep(); apply(); } else document.body.classList.toggle("oc-side-drawer"); };

  const paintSide = () => {
    let side = $("#oc-side");
    if (!side) {
      side = document.createElement("aside"); side.id = "oc-side"; side.setAttribute("aria-label", "Topics");
      const scrim = document.createElement("div"); scrim.id = "oc-side-scrim"; scrim.onclick = close;
      document.body.prepend(side); document.body.prepend(scrim);
      side.addEventListener("click", e => {
        const f = e.target.closest("[data-f]");
        if (f) { e.preventDefault(); const k = f.dataset.f; st.open[k] = !isOpen(k); keep(); paintSide(); return; }
        if (e.target.closest("[data-hide]")) { e.preventDefault(); if (docked()) { st.hidden = true; keep(); apply(); } else close(); return; }
        const s = e.target.closest("[data-sub]");
        if (s) { const n = Number(s.dataset.n); setSub(n, s.dataset.sub); const c = curInfo(); if (c.n === n && NOTES.has(c.page)) { e.preventDefault(); applySub(); paintSide(); } }
        if (e.target.closest("a[href^='#/']") && !docked()) close();
      });
      side.addEventListener("input", e => { if (e.target.id === "oc-side-q") filter(e.target.value); });
    }
    const cur = curInfo(), curF = cur.n ? fieldOf(cur.n) : -1;
    const q = ($("#oc-side-q") || {}).value || "";
    let h = `<div class="oc-side-top"><b>Topics</b><button class="oc-side-x" data-hide title="Hide topics" aria-label="Hide topics">«</button></div>
      <input id="oc-side-q" type="search" placeholder="Filter topics…" autocomplete="off" value="${esc(q)}"><div class="oc-side-h">Fields</div>`;
    FIELDS.forEach((f, i) => {
      const ns = Object.keys(CH).map(Number).filter(n => n >= f.from && n <= f.to).sort((a, b) => a - b);
      if (!ns.length) return;
      h += `<div class="oc-side-f${isOpen(i, curF) ? " is-open" : ""}${i === curF ? " is-cur" : ""}" data-fk="${i}"><a href="#" data-f="${i}" class="oc-side-fh"><i>${fIcon(i)}</i><span>${esc(f.name)}</span><small>${ns.length}</small><b>›</b></a><div class="oc-side-chs">`;
      for (const n of ns) {
        const on = n === cur.n;
        h += `<a class="oc-side-ch${on ? " is-on" : ""}" href="${link(n, "Simple Notes")}" data-t="${esc((CH[n].title || "").toLowerCase())}"><em>${n}</em><span>${esc(CH[n].title)}</span></a>`;
        if (on && (SECS[n] || []).length) {
          const sub = NOTES.has(cur.page) ? getSub(n) : "", pg = NOTES.has(cur.page) ? cur.page : "Source Notes";
          h += `<div class="oc-side-sub">` + [["", "Whole chapter"], ...SECS[n]].map(([s, t]) =>
            `<a href="${link(n, pg)}" data-n="${n}" data-sub="${s}" class="${NOTES.has(cur.page) && sub === s ? "is-on" : ""}">${s ? `<em>${s}</em>` : ""}<span>${esc(t)}</span></a>`).join("") + `</div>`;
        }
      }
      h += `</div></div>`;
    });
    side.innerHTML = h;
    if (q) filter(q);
    const on = side.querySelector(".oc-side-ch.is-on");
    if (on) { const r = on.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) on.scrollIntoView({ block: "center" }); }
  };
  const isOpen = (k, curF) => st.open[k] != null ? st.open[k] : Number(k) === (curF == null ? (curInfo().n ? fieldOf(curInfo().n) : -1) : curF);
  const filter = q => {
    q = q.trim().toLowerCase();
    for (const f of document.querySelectorAll("#oc-side .oc-side-f")) {
      let any = false;
      for (const a of f.querySelectorAll(".oc-side-ch")) { const hit = !q || a.dataset.t.includes(q) || a.querySelector("em").textContent === q; a.style.display = hit ? "" : "none"; any = any || hit; }
      f.style.display = any ? "" : "none";
      f.classList.toggle("is-open", q ? any : isOpen(f.dataset.fk));
    }
  };

  // ---------- grouped chapter tabs
  const tabLinks = p => {
    const cur = curInfo(), out = {};
    for (const g of GROUPS) for (const [pg] of g.pages) if (pg[0] !== "@" && has(cur.n, pg)) out[pg] = link(cur.n, pg);
    if (p) for (const a of p.querySelectorAll("a")) { const t = TABLAB[a.textContent.trim()]; if (t && a.getAttribute("href")) out[t] = a.getAttribute("href"); }
    out["@Trainers"] = "#/Trainers";
    return out;
  };
  const paintTabs = () => {
    const p = document.querySelector('#oc-page .callout[data-callout="tabs"] .callout-content p');
    const cur = curInfo();
    if (!p || p.dataset.grouped || !cur.n || !CH[cur.n]) return;
    const links = tabLinks(p), g = groupOf(cur.page);
    const all = [...p.querySelectorAll("a")], prev = all.find(a => /◀/.test(a.textContent)), next = all.find(a => /▶/.test(a.textContent));
    p.dataset.grouped = 1;
    p.innerHTML = `<a href="#" class="oc-tmenu" title="Topics" aria-label="Topics"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h16"/></svg></a>` +
      `<span class="oc-tg">` + GROUPS.map(G => { const first = G.pages.find(([pg]) => links[pg] && pg[0] !== "@"); return first ? `<a href="${links[first[0]]}" class="oc-tg-b${G === g ? " is-on" : ""}">${G.label}</a>` : ""; }).join("") + `</span>` +
      `<span class="oc-ts">` + g.pages.filter(([pg]) => links[pg]).map(([pg, lab]) => pg === cur.page ? `<strong>${esc(lab)}</strong>` : `<a href="${links[pg]}">${esc(lab)}</a>`).join("") + `</span>` +
      `<span class="oc-tn">` + (prev ? `<a href="${prev.getAttribute("href")}" title="Previous chapter">‹ ${cur.n - 1}</a>` : "") + (next ? `<a href="${next.getAttribute("href")}" title="Next chapter">${cur.n + 1} ›</a>` : "") + `</span>`;
    p.querySelector(".oc-tmenu").onclick = e => { e.preventDefault(); toggle(); };
    p.closest(".callout").classList.add("oc-tabs2");
  };


  // ---------- a pill + popover picker (the "Switch field" menu style), shared with the trainers
  const pick = {
    el: null,
    close() { if (pick.el) { pick.el.remove(); pick.el = null; document.querySelectorAll(".oc-pill.is-open").forEach(b => b.classList.remove("is-open")); } },
    // o: {title, value, items: [{v, badge, label, sub, kids: [...]}]}; items with kids open to show them
    open(btn, o, onPick) {
      const was = btn.classList.contains("is-open"); pick.close(); if (was) return;
      const m = document.createElement("div"); m.className = "oc-pop"; m.setAttribute("role", "listbox");
      const row = (x, kid) => `<button type="button" class="oc-pop-i${x.v === o.value ? " is-on" : ""}${kid ? " is-kid" : ""}" data-v="${esc(x.v)}"><i>${esc(x.badge)}</i><span><b>${esc(x.label)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span></button>`;
      const openK = new Set(o.items.filter(x => x.kids && (x.v === o.value || x.kids.some(k => k.v === o.value))).map(x => x.v));
      const paint = () => {
        m.innerHTML = `<small class="oc-pop-h">${esc(o.title)}</small>` + o.items.map(x => !x.kids ? row(x) :
          `<div class="oc-pop-g${openK.has(x.v) ? " is-open" : ""}">${row(x).replace('class="oc-pop-i', 'class="oc-pop-i has-kids').replace("</span></button>", `</span><em data-x="${esc(x.v)}">›</em></button>`)}<div class="oc-pop-kids">${x.kids.map(k => row(k, 1)).join("")}</div></div>`).join("");
        m.querySelectorAll(".oc-pop-i").forEach(b => b.onclick = e => {
          const x = b.querySelector("[data-x]");
          if (x) { e.stopPropagation(); const k = x.dataset.x; openK.has(k) ? openK.delete(k) : openK.add(k); const st0 = m.scrollTop; paint(); m.scrollTop = st0; return; }
          pick.close(); onPick(b.dataset.v);
        });
      };
      paint();
      document.body.append(m); pick.el = m; btn.classList.add("is-open");
      const r = btn.getBoundingClientRect(), w = Math.min(340, innerWidth - 16);
      m.style.width = w + "px"; m.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
      const below = innerHeight - r.bottom - 12, above = r.top - 12;
      if (below >= 260 || below >= above) { m.style.top = r.bottom + 8 + "px"; m.style.maxHeight = Math.max(200, below - 8) + "px"; }
      else { m.style.bottom = innerHeight - r.top + 8 + "px"; m.style.maxHeight = above - 8 + "px"; }
      const on = m.querySelector(".oc-pop-i.is-on"); if (on) on.scrollIntoView({ block: "nearest" });
    },
  };
  document.addEventListener("click", e => { if (pick.el && !pick.el.contains(e.target) && !e.target.closest(".oc-pill")) pick.close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") pick.close(); });
  addEventListener("hashchange", () => pick.close());
  window.OCPick = pick;

  // ---------- subtopic dropdown (notes pages)
  const idsOf = (h, page) => {
    const t = h.textContent.trim();
    if (page === "Source Notes") { const m = t.match(/^(\d+\.\d+)\s/); return m ? [m[1]] : []; }
    const m = t.match(/\((\d+)\.(\d+)(?:\s*[–-]\s*(?:\d+\.)?(\d+))?\)/); if (!m) return [];
    const out = []; for (let k = Number(m[2]); k <= Number(m[3] || m[2]); k++) out.push(`${m[1]}.${k}`); return out;
  };
  const paintSub = () => {
    const cur = curInfo(), sizer = $("#oc-page .markdown-preview-sizer");
    if (!cur.n || !NOTES.has(cur.page) || !sizer || sizer.querySelector(":scope > .oc-subbar")) return;
    const secs = SECS[cur.n] || []; if (secs.length < 2) return;
    const h1 = sizer.querySelector(":scope > .el-h1"); if (!h1) return;
    const bar = document.createElement("div"); bar.className = "oc-subbar";
    bar.innerHTML = `<button type="button" class="oc-pill oc-sub-pill" aria-haspopup="listbox"><i class="oc-pill-n"></i><span class="oc-pill-t"></span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></button>` +
      `<span class="oc-sub-nav"><button type="button" data-d="-1" aria-label="Previous subtopic">‹</button><button type="button" data-d="1" aria-label="Next subtopic">›</button></span>`;
    h1.after(bar);
    if (!secs.some(([s0]) => s0 === getSub(cur.n))) setSub(cur.n, "");
    const pill = bar.querySelector(".oc-sub-pill");
    pill.onclick = e => {
      e.stopPropagation();
      const R = (() => { try { return JSON.parse(localStorage.getItem("astro:read") || "{}"); } catch (x) { return {}; } })();
      pick.open(pill, { title: "Switch subtopic", value: getSub(cur.n), items: [{ v: "", badge: "All", label: `All of chapter ${cur.n}`, sub: `${secs.length} subtopics` }, ...secs.map(([s0, t], i) => ({ v: s0, badge: s0, label: t, sub: `Part ${i + 1} of ${secs.length}` }))] },
        v => { setSub(cur.n, v); applySub(true); paintSide(); });
    };
    bar.querySelectorAll("[data-d]").forEach(b => b.onclick = () => step(Number(b.dataset.d)));
    applySub();
  };
  const step = d => {
    const cur = curInfo(), secs = SECS[cur.n] || [], ids = ["", ...secs.map(s => s[0])];
    let i = ids.indexOf(getSub(cur.n)) + d; if (i < 0 || i >= ids.length) return;
    setSub(cur.n, ids[i]); applySub(true); paintSide();
  };
  const applySub = scroll => {
    const cur = curInfo(), sizer = $("#oc-page .markdown-preview-sizer"); if (!sizer || !cur.n) return;
    const sub = getSub(cur.n), secs = SECS[cur.n] || [], pill = sizer.querySelector(".oc-sub-pill");
    if (pill) { const t = secs.find(x => x[0] === sub); pill.querySelector(".oc-pill-n").textContent = t ? t[0] : "All"; pill.querySelector(".oc-pill-t").textContent = t ? t[1] : `All of chapter ${cur.n}`; pill.classList.toggle("is-set", !!t); }
    const bar = sizer.querySelector(".oc-subbar");
    if (bar) { const ids = ["", ...secs.map(s => s[0])], i = ids.indexOf(sub); bar.querySelector('[data-d="-1"]').disabled = i <= 0; bar.querySelector('[data-d="1"]').disabled = i >= ids.length - 1; }
    for (const x of sizer.querySelectorAll(".oc-subhide")) x.classList.remove("oc-subhide");
    for (const x of sizer.querySelectorAll(".oc-subnext")) x.remove();
    sizer.classList.toggle("oc-sub-one", !!sub);
    if (sub) {
      let phase = "top", show = false, last = null;
      for (const el of sizer.children) {
        if (el.classList.contains("oc-subbar")) { phase = "intro"; continue; }
        if (phase === "top") continue;
        if (el.querySelector('.callout[data-callout="pagefoot"]')) continue;
        if (el.classList.contains("el-h2")) { show = idsOf(el, cur.page).includes(sub); phase = "body"; }
        if (phase === "intro" || !show) el.classList.add("oc-subhide");
        else { last = el; const co = el.querySelector('.callout.is-collapsed[data-callout="sec"] > .callout-title'); if (co) co.click(); }
      }
      if (!last) { // a subtopic the short notes fold into another heading: fall back to the whole page
        for (const x of sizer.querySelectorAll(".oc-subhide")) x.classList.remove("oc-subhide");
      } else {
        const i = secs.findIndex(s => s[0] === sub), nx = secs[i + 1];
        const d = document.createElement("div"); d.className = "oc-subnext";
        d.innerHTML = (nx ? `<button type="button" data-d="1" class="is-main">Next: ${esc(nx[0])} ${esc(nx[1])} ›</button>` : `<button type="button" data-all class="is-main">Show the whole chapter</button>`) +
          (cur.page === "Simple Notes" ? `<a href="${link(cur.n, "Source Notes")}">Read ${esc(sub)} in full</a>` : `<a href="${link(cur.n, "Simple Notes")}">Short version</a>`) +
          `<a href="#/Trainers" data-tr>Practise ${esc(sub)} in a trainer</a>`;
        last.after(d);
        d.querySelector("[data-d]") && (d.querySelector("[data-d]").onclick = () => step(1));
        d.querySelector("[data-all]") && (d.querySelector("[data-all]").onclick = () => { setSub(cur.n, ""); applySub(true); paintSide(); });
        d.querySelector("[data-tr]").onclick = () => { try { localStorage.setItem("astro:focus", JSON.stringify({ v: "s" + sub, t: Date.now() })); } catch (e) {} };
      }
    }
    if (scroll) { const b = sizer.querySelector(".oc-subbar"); if (b) { const y = b.getBoundingClientRect().top + scrollY - 90; if (scrollY > y) scrollTo({ top: y, behavior: "smooth" }); } }
  };

  // ---------- reading tracker: a notes section counts as read once its heading has sat on screen for 4 s.
  // _Data/notes-read.json {"12.3": {s: time read in Simple Notes, f: time read in Full notes}}; each first read of the day also logs {k: "read", c, x} to activity.
  let readObs = null, readSizer = null, readPath = ""; const readTimers = new Map();
  const ad = () => window.app && window.app.vault && window.app.vault.adapter;
  const rjs = async (p, d) => { try { if (await ad().exists(p)) return JSON.parse(await ad().read(p)); } catch (e) {} return d; };
  const wjs = async (p, x) => { try { if (!(await ad().exists("_Data"))) await ad().mkdir("_Data"); } catch (e) {} await ad().write(p, JSON.stringify(x)); };
  let readQ = Promise.resolve();
  const markRead = (n, ids, kind) => { readQ = readQ.then(async () => {
    if (!ad()) return; const R = await rjs("_Data/notes-read.json", {}), d0 = new Date().setHours(0, 0, 0, 0), add = [];
    for (const id of ids) { const r = R[id] = R[id] || {}; if (!(r[kind] >= d0) && !(r.s >= d0) && !(r.f >= d0)) add.push(id); r[kind] = Date.now(); }
    await wjs("_Data/notes-read.json", R);
    if (add.length) { const A = await rjs("_Data/activity.json", []); for (const x of add) A.push({ t: Date.now(), k: "read", c: n, x, p: kind }); await wjs("_Data/activity.json", A.slice(-20000)); }
  }).catch(e => console.error(e)); };
  const watchRead = () => {
    const sz = $("#oc-page .markdown-preview-sizer"), pth = curInfo().path;
    if (readObs && sz === readSizer && pth === readPath) return; // chrome() repaints often: keep the running timers
    readSizer = sz; readPath = pth;
    if (readObs) { readObs.disconnect(); readObs = null; } for (const t of readTimers.values()) clearTimeout(t); readTimers.clear();
    const cur = curInfo(), sizer = $("#oc-page .markdown-preview-sizer"); if (!sizer || !cur.n || !NOTES.has(cur.page) || !("IntersectionObserver" in window)) return;
    const kind = cur.page === "Simple Notes" ? "s" : "f", path = cur.path;
    readObs = new IntersectionObserver(es => { for (const e of es) {
      const h = e.target;
      if (e.isIntersecting) { if (!readTimers.has(h)) readTimers.set(h, setTimeout(() => { readTimers.delete(h); if (curInfo().path !== path || !h.isConnected || h.closest(".oc-subhide")) return; const ids = idsOf(h, cur.page); if (ids.length) { markRead(cur.n, ids, kind); readObs && readObs.unobserve(h); } }, 4000)); }
      else if (readTimers.has(h)) { clearTimeout(readTimers.get(h)); readTimers.delete(h); }
    } }, { threshold: 0, rootMargin: "0px 0px -20% 0px" });
    for (const h of sizer.querySelectorAll("h2")) if (idsOf(h, cur.page).length) readObs.observe(h);
  };

  window.OCNav = {
    paint: async () => { await load(); apply(); paintSide(); paintTabs(); paintSub(); watchRead(); },
    toggle, close, sections: () => SECS,
  };
  addEventListener("resize", apply);
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();
