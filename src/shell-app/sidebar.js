// AstroPhys web: the left-hand menu. One dropdown per field of astrophysics, each opening to its chapters,
// and each chapter opening to its pages. On phones it slides in from the left (menu button, top left).
(function () {
  "use strict";
  const V = window.OCVault, esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const OPEN_KEY = "ocapp:side-open";
  const PAGES = [["Simple Notes", "Notes"], ["Source Notes", "Full notes"], ["Derivations", "Derivations"], ["Flashcards", "Flashcards"], ["Practice Questions", "Questions"], ["Exam Paper", "Paper"], ["Mark Scheme", "Mark scheme"]];
  const TOP = [["00 Home", "⌂", "Home"], ["Trainers", "🎯", "Trainers"], ["Exam Prep", "📝", "Exams"], ["Look Up", "📒", "Look Up"], ["3D Models", "🧊", "3D models"], ["Explore", "🔭", "Explore"], ["Progress", "🏆", "Progress"]];
  let data = null, el = null;
  const href = p => "#/" + encodeURI(p.replace(/\.md$/, "")).replace(/#/g, "%23").replace(/\?/g, "%3F");
  const openSet = () => { try { return new Set(JSON.parse(localStorage.getItem(OPEN_KEY) || "[]")); } catch (e) { return new Set(); } };
  const saveOpen = s => localStorage.setItem(OPEN_KEY, JSON.stringify([...s]));
  const load = async () => {
    if (data) return data;
    const rj = async p => JSON.parse(await V.read(p));
    const [f, c] = await Promise.all([rj("_Data/fields.json"), rj("_Data/chapters.json")]);
    data = f.fields.map(x => ({ ...x, chapters: Object.entries(c).map(([n, v]) => ({ n: +n, ...v })).filter(ch => ch.n >= x.from && ch.n <= x.to).sort((a, b) => a.n - b.n) }));
    return data;
  };
  const build = async () => {
    const F = await load(), open = openSet();
    el = document.createElement("aside"); el.id = "oc-side"; el.setAttribute("aria-label", "Fields of astrophysics");
    el.innerHTML = `<div class="sd-head"><a class="sd-brand" href="#/00 Home">✦ AstroPhys</a><button class="sd-x" aria-label="Close menu">✕</button></div>
      <nav class="sd-top">${TOP.map(([p, i, t]) => `<a class="sd-link" data-p="${esc(p)}" href="${href(p)}"><i>${i}</i>${esc(t)}</a>`).join("")}</nav>
      <div class="sd-k">Fields of astrophysics</div>
      <div class="sd-fields">${F.map((f, k) => `<details class="sd-field" data-f="${k}" ${open.has("f" + k) ? "open" : ""}><summary><i>${f.icon}</i><span>${esc(f.name)}</span><em>${f.chapters.length}</em></summary>
        <div class="sd-chs">${f.chapters.map(ch => `<details class="sd-ch" data-ch="${ch.n}" ${open.has("c" + ch.n) ? "open" : ""}><summary><b>${ch.n}</b><span>${esc(ch.title)}</span></summary>
          <div class="sd-pages">${PAGES.map(([pg, lab]) => { const p = `${ch.folder}/${String(ch.n).padStart(2, "0")} ${pg}.md`; return V.set.has(p) ? `<a class="sd-pg" data-p="${esc(p)}" href="${href(p)}">${esc(lab)}</a>` : ""; }).join("")}</div></details>`).join("")}</div></details>`).join("")}</div>
      <div class="sd-foot"><a class="sd-link" href="#/Chapters"><i>📚</i>All chapters</a><a class="sd-link" href="#!settings"><i>⚙️</i>Settings and sync</a></div>`;
    document.body.append(el);
    const scrim = document.createElement("div"); scrim.id = "oc-side-scrim"; document.body.append(scrim);
    const btn = document.createElement("button"); btn.id = "oc-side-btn"; btn.setAttribute("aria-label", "Open menu"); btn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`; document.body.append(btn);
    const close = () => document.body.classList.remove("sd-open");
    btn.onclick = () => document.body.classList.toggle("sd-open"); scrim.onclick = close; el.querySelector(".sd-x").onclick = close;
    el.addEventListener("toggle", e => { const d = e.target; if (!d.matches || !d.matches("details")) return; const s = openSet(), k = d.dataset.f != null ? "f" + d.dataset.f : "c" + d.dataset.ch; if (d.open) s.add(k); else s.delete(k); saveOpen(s); }, true);
    el.addEventListener("click", e => { if (e.target.closest("a") && matchMedia("(max-width: 1099px)").matches) close(); });
    document.body.classList.add("has-side");
    mark();
  };
  // highlight where you are, and open its field and chapter
  const mark = () => {
    if (!el) return;
    const cur = window.OC && window.OC.current || "";
    for (const a of el.querySelectorAll("[data-p]")) a.classList.toggle("is-on", a.dataset.p === cur || a.dataset.p + ".md" === cur);
    const m = cur.match(/^01 Chapters\/(\d+) /);
    for (const d of el.querySelectorAll(".sd-ch")) d.classList.toggle("is-cur", !!m && +d.dataset.ch === +m[1]);
    if (m) { const ch = el.querySelector(`.sd-ch[data-ch="${+m[1]}"]`); if (ch) { ch.open = true; ch.closest(".sd-field").open = true; const on = ch.querySelector(".is-on") || ch; if (!el.dataset.scrolled) { on.scrollIntoView({ block: "center" }); el.dataset.scrolled = "1"; } } }
  };
  window.addEventListener("hashchange", () => setTimeout(mark, 60));
  window.OCSide = { start: () => build().catch(e => console.warn("sidebar", e)), mark };
})();
