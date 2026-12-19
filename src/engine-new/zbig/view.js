// Big gradient-tile cards (Practise page top row).  await dv.view("_Scripts/zbig", {items: [[page, icon, title, desc], ...]})
if (typeof dv !== "undefined") {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const S = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = { cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    paper: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>' };
  const G = ["g1", "g3", "g4", "g5", "g2", "g6"];
  const root = dv.container.createDiv({ cls: "zb" });
  root.innerHTML = ((input && input.items) || []).map(([p, ic, t, d], i) => `<a class="zb-c" data-l="${esc(p)}"><span class="zb-i" style="background:var(--${G[i % G.length]})">${(window.ZI && window.ZI(ic, 24)) || S(P[ic] || P.cards)}</span><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join("");
  root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
}
