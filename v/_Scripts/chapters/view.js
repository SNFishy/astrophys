// Chapter directory grouped into parts.  await dv.view("_Scripts/chapters", {parts: [[name, from, to], ...]})
const CP_COLS = ["Source", "Simple", "Derivs", "Cards", "Questions", "Paper"];
const CP_PAGE = { Source: "Source Notes", Simple: "Simple Notes", Derivs: "Derivations", Cards: "Flashcards", Questions: "Practice Questions", Paper: "Exam Paper" };
const CP_SV = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CP_ICONS = [
  '<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/>', '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)"/>',
  '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/>', '<circle cx="12" cy="12" r="8"/><path d="M4.5 9.5c4 1.5 11 1.5 15 0M4.5 14.5c4-1.5 11-1.5 15 0"/>',
  '<path d="M4 20l6-6M14 4l6 6-5 5-6-6z"/><path d="M9 15l-3 3"/>', '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  '<path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>', '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  '<path d="M12 12c4-6 9-4 9 0s-6 7-9 4-2-9 4-10"/><circle cx="12" cy="12" r="1.2"/>'].map(CP_SV);
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  const ad = app.vault.adapter, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [chapters, papers, ep, FD] = await Promise.all([rj("_Data/chapters.json", {}), rj("_Data/papers.json", []), rj("_Data/exam-prep.json", {}), rj("_Data/fields.json", { fields: [] })]);
  const FIELDS = FD.fields || [];
  const T = (ep.topics || {}).OC || {}, P = ep.papers || {};
  const num = s => { const t = String(s == null ? "" : s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/); if (f) return 100 * f[1] / f[2]; const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
  const nn = n => String(n).padStart(2, "0");
  const ring = (v, S = 40, w = 3.5) => { const r = (S - w) / 2, C = 2 * Math.PI * r; return `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="${w}"/>${v > 0 ? `<circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" stroke="var(--oc-accent, #f5c542)" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${S / 2} ${S / 2})"/>` : ""}</svg>`; };
  const parts = (input && input.parts) || [["All chapters", 1, 99]];
  let filter = localStorage.getItem("oc-chf") || "All";
  const root = dv.container.createDiv({ cls: "cp" });
  const draw = () => {
    const all = Object.keys(chapters).map(Number).sort((a, b) => a - b);
    const done = n => CP_COLS.filter(c => T[`${nn(n)}|${c}`]).length;
    const tot = all.reduce((s, n) => s + done(n), 0), max = all.length * CP_COLS.length;
    let h = `<div class="cp-bar"><div class="cp-prog"><b>${Math.round(100 * tot / (max || 1))}%</b><span>of all chapter steps ticked</span><div class="cp-pb"><i style="width:${100 * tot / (max || 1)}%"></i></div></div>
      <div class="cp-f"><button class="cp-chip cp-all">Open all</button>${["All", "Not started", "In progress", "Done"].map(f => `<button class="cp-chip ${filter === f ? "is-on" : ""}" data-f="${f}">${f}</button>`).join("")}</div></div>`;
    const openSet = (() => { try { return new Set(JSON.parse(localStorage.getItem("oc-ch-open") || "[]")); } catch (e) { return new Set(); } })();
    h += `<div class="cp-acc">`;
    parts.forEach(([name, a, b], pi) => {
      const inPart = all.filter(n => n >= a && n <= b);
      const ns = inPart.filter(n => { const d = done(n); return filter === "All" || (filter === "Not started" && d === 0) || (filter === "In progress" && d > 0 && d < 6) || (filter === "Done" && d === 6); });
      if (!ns.length) return;
      const pd = inPart.reduce((s, n) => s + done(n), 0), pm = inPart.length * CP_COLS.length;
      const icon = CP_ICONS[pi % CP_ICONS.length];
      h += `<section class="cp-fd ${openSet.has(name) || filter !== "All" ? "is-open" : ""}" data-fd="${esc(name)}">
        <button class="cp-fh" aria-expanded="${openSet.has(name) || filter !== "All"}"><span class="cp-fi">${icon}</span><span class="cp-fn"><b>${esc(name)}</b><em>${inPart.length} chapter${inPart.length === 1 ? "" : "s"} · ${inPart.map(n => esc(chapters[n].title)).join(" · ")}</em></span>
          <span class="cp-fp"><i style="width:${100 * pd / (pm || 1)}%"></i></span><span class="cp-fc"></span></button>
        <div class="cp-fb"><div class="cp-fbi"><div class="cp-grid">`;
      for (const n of ns) {
        const c = chapters[n], d = done(n), p = papers.find(x => x.chapter === n), sc = p ? Object.values(P[p.paper] || {}).map(x => num(x && x.s)).filter(v => v != null) : [];
        const best = sc.length ? Math.round(Math.max(...sc)) : null;
        h += `<div class="cp-card ${d === 6 ? "is-done" : ""}"><div class="cp-top" data-l="${nn(n)} Simple Notes"><span class="cp-ring" title="${d} of 6 steps ticked">${ring(d / 6)}<b>${n}</b></span><div class="cp-tt"><b>${esc(c.title)}</b><em>${c.mechanisms} derivations · ${c.cards} cards · ${c.questions} questions</em></div>${best != null ? `<span class="cp-best" title="Best paper score">${best}%</span>` : ""}</div>
          <div class="cp-steps">${CP_COLS.map(col => `<a class="cp-s ${T[`${nn(n)}|${col}`] ? "is-on" : ""}" data-l="${nn(n)} ${CP_PAGE[col]}" title="${CP_PAGE[col]}">${T[`${nn(n)}|${col}`] ? "✓ " : ""}${col}</a>`).join("")}</div></div>`;
      }
      h += `</div></div></div></section>`;
    });
    h += `</div>`;
    root.innerHTML = h;
    root.querySelectorAll(".cp-fh").forEach(btn => btn.onclick = () => {
      const sec = btn.closest(".cp-fd"), body = sec.querySelector(".cp-fb"), open = !sec.classList.contains("is-open");
      const s2 = (() => { try { return new Set(JSON.parse(localStorage.getItem("oc-ch-open") || "[]")); } catch (e) { return new Set(); } })();
      if (open) s2.add(sec.dataset.fd); else s2.delete(sec.dataset.fd); localStorage.setItem("oc-ch-open", JSON.stringify([...s2]));
      btn.setAttribute("aria-expanded", open); sec.classList.toggle("is-open", open);
    });
    const exp = root.querySelector(".cp-all"); if (exp) exp.onclick = () => { const any = root.querySelector(".cp-fd:not(.is-open)"); root.querySelectorAll(".cp-fd").forEach(sec => { if (any ? !sec.classList.contains("is-open") : sec.classList.contains("is-open")) sec.querySelector(".cp-fh").click(); }); exp.textContent = any ? "Close all" : "Open all"; };
    root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; localStorage.setItem("oc-chf", filter); draw(); });
    root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); app.workspace.openLinkText(a.dataset.l, "", e.ctrlKey || e.metaKey); });
  };
  draw();
}
