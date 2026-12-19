// Home in the shared revision-app layout (same as Maths, OrgChem and EngRev): greeting, "Continue where you left off",
// four stat tiles, today's plan, parts of the course.  Ported from the Maths app.
//   await dv.view("_Scripts/zhome")
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const S = (d, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    paper: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    flame: '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-10-2 2-2.5 4-2.5 5.5C11 9 10 7.5 10 5.5 7 8 5 11 5 15c0 4.3 3 7 7 7z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    play: '<path d="M7 4v16l13-8z" fill="currentColor" stroke="none"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    orbit: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    planet: '<circle cx="12" cy="12" r="6"/><path d="M3 16c3 1 15-4 18-8"/>',
    scope: '<path d="m3 14 12-7 2 4-12 7z"/><path d="m11 16-2 5M13 15l2 6M17 11l3-2"/>',
    star2: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><circle cx="12" cy="12" r="3"/>',
    hole: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="3.5"/><path d="M12 3a9 9 0 0 1 0 18"/>',
    bang: '<path d="m12 2 1.8 5.5L19 6l-3 4.5L21 14l-5.5.3L14 20l-2-5-2 5-1.5-5.7L3 14l5-3.5L5 6l5.2 1.5z"/>',
    galaxy: '<path d="M12 12c0-3 3-5 6-4M12 12c3 0 5 3 4 6M12 12c0 3-3 5-6 4M12 12c-3 0-5-3-4-6"/><circle cx="12" cy="12" r="1.5"/>',
  };
  const I = (n, w) => (window.ZI ? window.ZI(n, w) : "") || S(P[n] || P.star, w);
  try { await dv.view("_Scripts/game", { silent: true }); } catch (e) {}
  try { if (!window.ocDecks) await dv.view("_Scripts/decks", { silent: true }); } catch (e) {}
  const G = window.ocGame ? await window.ocGame.compute() : { cur: 0, xp: 0, lv: { L: 0, title: "Beginner" }, pbs: [] };
  const [chapters, ep, act, focus, daily, minis] = await Promise.all([rj("_Data/chapters.json", {}), rj("_Data/exam-prep.json", {}), rj("_Data/activity.json", []), rj("_Data/focus.json", []), rj("_Data/daily.json", {}), rj("_Data/minipapers.json", [])]);
  const T = (ep.topics || {}).OC || {};
  const now = new Date(), ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, today = ymd(now);
  const h = now.getHours(), greet = h < 5 ? "Still up?" : h < 12 ? "Good morning!" : h < 18 ? "Good afternoon!" : "Good evening!";
  const name = (window.ZName && window.ZName()) || (() => { try { return (localStorage.getItem("oc-share-name") || "").trim(); } catch (e) { return ""; } })();
  const dateStr = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  // streak and XP
  const bestTxt = (G.pbs || []).find(p => p[1] === "Longest streak"); const best = bestTxt ? parseInt(bestTxt[2]) || 0 : 0;
  // cards
  let due = 0, fresh = 0; try { if (window.ocDecks) { const s = window.ocDecks.stats(await window.ocDecks.all()); due = s.due; fresh = s.fresh; } } catch (e) {}
  // minutes this week (answers count 45 s each, plus focus sessions and timed papers)
  const mon = new Date(now); mon.setHours(0, 0, 0, 0); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
  const wk = (a, b) => Math.round(0.75 * act.filter(x => x.t >= a && x.t < b && !["focus", "paper"].includes(x.k)).length + focus.filter(f => f.t >= a && f.t < b).reduce((s, f) => s + (f.min || 0), 0));
  const minWeek = wk(mon.getTime(), mon.getTime() + 7 * 864e5), minLast = wk(mon.getTime() - 7 * 864e5, mon.getTime());
  // continue: the last chapter page opened
  const nn = n => String(n).padStart(2, "0");
  const COLS = [["Source", "Source Notes"], ["Simple", "Simple Notes"], ["Derivs", "Derivations"], ["Cards", "Flashcards"], ["Questions", "Practice Questions"], ["Paper", "Exam Paper"]];
  const recent = (app.workspace.getLastOpenFiles ? app.workspace.getLastOpenFiles() : []).find(p => /^01 Chapters\/\d\d /.test(p));
  let cn = recent ? parseInt(recent.split("/")[1]) : null;
  if (!cn) { const started = Object.keys(chapters).map(Number).sort((a, b) => a - b).find(n => COLS.some(([c]) => T[`${nn(n)}|${c}`]) && !COLS.every(([c]) => T[`${nn(n)}|${c}`])); cn = started || 1; }
  const ch = chapters[cn] || { title: "Chapter " + cn }, ticks = COLS.filter(([c]) => T[`${nn(cn)}|${c}`]).length, nxt = COLS.find(([c]) => !T[`${nn(cn)}|${c}`]);
  const pageName = recent ? recent.split("/").pop().replace(/\.md$/, "") : `${nn(cn)} ${nxt ? nxt[1] : "Source Notes"}`;
  const PARTS = (input && input.parts) || [];
  const part = ((PARTS.find(p => cn >= p[1] && cn <= p[2]) || [""])[0]);
  // today's plan
  const dt = daily[today] || {}, dAns = Object.keys(dt.ans || {}).length, dPct = dt.done ? 100 : Math.round(100 * dAns / 10);
  const miniToday = act.some(x => x.k === "mini" && ymd(new Date(x.t)) === today);
  const ring = (v, col) => { const r = 22, C = 2 * Math.PI * r; return `<div class="zh-ring"><svg viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="${r}" fill="none" stroke="var(--z-acc-soft)" stroke-width="4"/><circle cx="26" cy="26" r="${r}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C * Math.min(1, v / 100)).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 26 26)"/></svg><b>${Math.round(v)}%</b></div>`; };
  const nRev = due;  // same rule in every revision app: only cards that are due today (new cards are not "due")
  const plan = [
    ["Spaced Review", "cards", "g1", "Spaced review", nRev ? `${nRev} cards · ${Math.max(1, Math.round(nRev * 0.3))} min` : "Nothing due · all caught up", nRev ? 0 : 100, "#6c5ce7"],
    ["Daily 10", "target", "g3", "Daily 10", dt.done ? `Done · ${dt.score || 0}/10` : "Mixed questions · 8 min", dPct, "#1f9c74"],
    ["Mini Papers", "paper", "g4", "Mini paper", miniToday ? "Done today" : `30 marks · 30 min${minis.length ? ` · ${minis.length} papers` : ""}`, miniToday ? 100 : 0, "#e08a1e"],
  ];
  const PIC = ["ruler", "orbit", "sun", "planet", "scope", "star2", "hole", "bang", "galaxy"];
  const FIELDS = PARTS.map(([t, a, b], i) => { const c = chapters[a] || {}; return [c.folder ? `${c.folder}/${nn(a)} Simple Notes` : "Chapters", PIC[i % PIC.length], `g${(i % 6) + 1}`, t, a === b ? `Chapter ${a} · ${c.title || ""}` : `Chapters ${a}–${b} · ${b - a + 1} chapters`]; });

  const root = dv.container.createDiv({ cls: "zh" });
  root.innerHTML = `
  <div class="zh-hello"><div class="zh-av">${esc((name[0] || "A").toUpperCase())}</div><div><span class="zh-k">${greet}</span><h1>${name ? esc(name) : "Welcome back"}</h1><span class="zh-k">${esc(dateStr)}</span></div></div>
  <div class="zh-top">
    <a class="zh-hero" data-l="${esc(pageName)}">
      <svg class="zh-orbit" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-dasharray="2 6"/><circle cx="100" cy="100" r="34" fill="rgba(255,255,255,.9)"/><ellipse cx="100" cy="104" rx="78" ry="18" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="6" transform="rotate(-16 100 104)"/><circle cx="176" cy="62" r="9" fill="#fff" opacity=".85"/><circle cx="30" cy="150" r="5" fill="#fff" opacity=".5"/></svg>
      <span class="zh-k">Continue where you left off</span>
      <h2>${esc(ch.title)}</h2>
      <p>Chapter ${cn} · ${esc(part)} · ${ticks} of 6 study steps done</p>
      <div class="zh-foot"><div class="zh-bar"><span>${Math.round(100 * ticks / 6)}% complete${nxt ? ` · next: ${esc(nxt[1].toLowerCase())}` : " · all done"}</span><div><i style="width:${100 * ticks / 6}%"></i></div></div><span class="zh-play">Continue ${I("play", 14)}</span></div>
    </a>
    <div class="zh-stats">
      <a class="zh-stat" data-l="Quests and Records"><span class="zh-ic">${I("flame", 20)}</span><b>${G.cur}<small>${G.cur === 1 ? "day" : "days"}</small></b><span>Study streak${best ? ` · best ${best}` : ""}</span></a>
      <a class="zh-stat" data-l="Badges"><span class="zh-ic">${I("bolt", 20)}</span><b>${G.xp.toLocaleString()}<small>XP</small></b><span>Level ${G.lv.L} · ${esc(G.lv.title)}</span></a>
      <a class="zh-stat" data-l="Spaced Review"><span class="zh-ic">${I("cards", 20)}</span><b>${nRev}<small>due</small></b><span>Flashcards to review today</span></a>
      <a class="zh-stat" data-l="Progress Report"><span class="zh-ic">${I("star", 20)}</span><b>${minWeek}<small>min</small></b><span>Studied this week${minLast ? ` · ${minWeek >= minLast ? "+" : "−"}${Math.abs(minWeek - minLast)}` : ""}</span></a>
    </div>
  </div>
  <div class="zh-sec"><h2>Today's plan</h2><a data-l="Study Plan">See all</a></div>
  <div class="zh-plan">${plan.map(([l, ic, g, t, s, v, c]) => `<a class="zh-task" data-l="${l}"><span class="zh-ti" style="background:var(--${g})">${I(ic, 24)}</span><div><b>${t}</b><span>${s}</span></div>${ring(v, c)}</a>`).join("")}</div>
  <div class="zh-sec"><h2>Parts of the course</h2><a data-l="Chapters">All chapters</a></div>
  <div class="zh-fields">${FIELDS.map(([l, ic, g, t, s]) => `<a class="zh-f" data-l="${l}"><span class="zh-fi" style="background:var(--${g})">${I(ic, 22)}</span><div><b>${t}</b><span>${s}</span></div></a>`).join("")}</div>`;
  root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
}
