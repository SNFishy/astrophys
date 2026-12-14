// Rings and Interiors. Saturn models use Saturn radii scaled to scene units.
const V = H.V, TAU = Math.PI * 2;
const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
// Saturn's rings: [inner, outer] in Saturn radii (60 268 km), opacity, label
const RINGS = [[1.11, 1.24, 0.12, "D"], [1.24, 1.53, 0.35, "C"], [1.53, 1.95, 0.95, "B"], [1.95, 2.03, 0.08, "Cassini Division"], [2.03, 2.21, 0.7, "A"], [2.326, 2.33, 0.9, "F"]];
const annulus = (g, r0, r1, col, al, n = 90) => { for (let i = 0; i < n; i++) { const a = TAU * i / n, b = TAU * (i + 1) / n; g.poly([[r0 * Math.cos(a), r0 * Math.sin(a), 0], [r1 * Math.cos(a), r1 * Math.sin(a), 0], [r1 * Math.cos(b), r1 * Math.sin(b), 0], [r0 * Math.cos(b), r0 * Math.sin(b), 0]], col, al, null); } };
const saturn = (g, r, ph) => g.surf((th, lo) => [r * Math.sin(th) * Math.cos(lo + ph), r * Math.sin(th) * Math.sin(lo + ph), r * 0.9 * Math.cos(th)], 0, Math.PI, 12, 0, TAU, 24, th => ["#e9d8a6", "#d6bf86", "#efe2bd", "#c9ad73"][Math.floor(th / Math.PI * 12) % 4], 1);

// ================================================================== RINGS
R({
  id: "saturn", cat: "solar", ch: [6], title: "Saturn's rings, gaps and moons",
  what: "Saturn's main rings in their true proportions: the faint D and C rings, the bright opaque B ring, the Cassini Division, the A ring with the Encke Gap, and the narrow F ring. The 2:1 resonance with Mimas sets the outer edge of the B ring.",
  params: [{ k: "lab", l: "Labels", bool: true, v: true }, { k: "res", l: "Show Mimas and its 2:1 resonance", bool: true, v: true }, { k: "roche", l: "Show Roche limit for ice", bool: true, v: false }],
  look: ["The rings are about 280 000 km across but typically only 10–100 m thick.", "Ring particles at the B ring's outer edge orbit twice for every orbit of Mimas.", "Most of the main rings lie inside the Roche limit, where tides stop particles forming a moon."],
  eq: ["r = a_\\text{Mimas}\\left(\\tfrac12\\right)^{2/3} = 185\\,540 \\times 0.630 = 117\\,000\\ \\text{km}", "d_\\text{Roche} = 2.44R\\left(\\frac{\\rho_p}{\\rho_m}\\right)^{1/3} \\approx 2.2R"],
  view: { yaw: 0.4, pitch: 0.45, zoom: 1 },
  draw(g, P, t) {
    const k = 0.62;
    for (const [a, b, al, n] of RINGS) annulus(g, a * k, b * k, n === "Cassini Division" ? "#475569" : "#e9d8a6", al * 0.8);
    annulus(g, 2.163 * k, 2.168 * k, "#0b1020", 0.9, 90);
    saturn(g, k, t * 0.4);
    if (P.lab) { for (const [a, b, al, n] of RINGS) if (n.length === 1 || n.startsWith("Cassini")) g.text([((a + b) / 2) * k, 0, 0.04], n.startsWith("Cassini") ? "Cassini Div." : n, "#f8fafc", n.length === 1 ? 12 : 10, true); g.text([0, -2.17 * k, 0.05], "Encke Gap", "#cbd5e1", 9); }
    if (P.res) { const am = 3.08 * k, th = t * 0.35; g.ring([0, 0, 0], [0, 0, 1], am, "rgba(196,181,253,.6)", 1, 1, 90, [3, 4]); g.ball([am * Math.cos(th), am * Math.sin(th), 0], 0.04, "#c4b5fd"); g.text([am * Math.cos(th), am * Math.sin(th), 0.1], "Mimas", "#ddd6fe", 10);
      const rb = 1.95 * k, th2 = 2 * th; g.ball([rb * Math.cos(th2), rb * Math.sin(th2), 0.01], 0.02, "#facc15"); }
    if (P.roche) g.ring([0, 0, 0], [0, 0, 1], 2.23 * k, "#fb7185", 1.5, 0.9, 90, [5, 4]);
  },
  read(P) { return `B ring edge: 117 600 km = 1.95 R<sub>S</sub><br>Mimas: 185 540 km, period 22.6 h · B-ring edge period 11.3 h<br><small>yellow dot: a particle at the 2:1 resonance</small>`; }
});



// ================================================================== INTERIORS
// layers: [outer radius as fraction of planet radius, colour, name]
const LAY = {
  earth: { n: "Earth", R: 6371, L: [[1, "#8b5a2b", "crust (5–70 km)"], [0.99, "#e07b39", "mantle"], [0.546, "#f2b134", "liquid outer core"], [0.19, "#fff3b0", "solid inner core"]] },
  moon: { n: "Moon", R: 1737, L: [[1, "#9ca3af", "crust (~40 km)"], [0.977, "#a16207", "mantle"], [0.27, "#d97706", "partly molten layer"], [0.19, "#f59e0b", "small iron core"]] },
  mars: { n: "Mars", R: 3390, L: [[1, "#b45309", "crust"], [0.985, "#c2410c", "mantle"], [0.6, "#ea580c", "molten silicate layer"], [0.54, "#fbbf24", "large liquid core"]] },
  mercury: { n: "Mercury", R: 2440, L: [[1, "#78716c", "crust"], [0.98, "#a8a29e", "thin mantle"], [0.83, "#f59e0b", "huge iron core (outer liquid)"], [0.42, "#fde68a", "solid inner core"]] },
  jupiter: { n: "Jupiter", R: 69911, L: [[1, "#e7d3b0", "H₂ and He gas"], [0.85, "#a78bfa", "liquid metallic hydrogen"], [0.45, "#7c3aed", "dilute core of heavy elements"]] },
  neptune: { n: "Neptune", R: 24622, L: [[1, "#60a5fa", "H₂, He and CH₄ envelope"], [0.85, "#22d3ee", "water–ammonia–methane 'ice' mantle"], [0.25, "#78716c", "rock and iron core"]] }
};
R({
  id: "layers", cat: "solar", ch: [6], title: "Inside the planets",
  what: "A cutaway of each world showing its layers to scale. Rocky planets have a crust, mantle and iron core; the gas giants have deep layers of metallic hydrogen; the ice giants have thick mantles of hot, dense 'ices'.",
  params: [{ k: "pl", l: "Body", opts: Object.keys(LAY).map(k => [k, LAY[k].n]), v: "earth" }, { k: "lab", l: "Labels", bool: true, v: true }],
  look: ["Mercury's core fills about 83 % of its radius; the Moon's only about 20 %.", "Earth's inner core is solid because pressure raises iron's melting point, even at about 5500 °C.", "Jupiter's core is not compact: Juno found it diluted over almost half the radius."],
  eq: ["\\frac{C}{MR^2} = 0.4 \\text{ (uniform)}", "\\frac{dP}{dr} = -\\frac{Gm(r)\\rho}{r^2}"],
  view: { yaw: 0.9, pitch: 0.3, zoom: 1.05 },
  draw(g, P, t) {
    // the cut-away quarter faces the default camera (yaw 0.9 looks from longitude ~219°)
    const L = LAY[P.pl].L, R0 = 0.95, ph = 3.04;
    g.surf((th, lo) => [R0 * Math.sin(th) * Math.cos(lo), R0 * Math.sin(th) * Math.sin(lo), R0 * Math.cos(th)], 0, Math.PI, 12, ph + Math.PI / 2, ph + TAU, 20, () => L[0][1], 1);
    // two cut faces at longitudes ph and ph+90°: half-annuli, one per layer, so they never overlap
    const arc = (u, r, rev) => H.range(25, k => { const a = Math.PI * (rev ? 24 - k : k) / 24 - Math.PI / 2; return V.add(V.mul(u, r * Math.cos(a)), [0, 0, r * Math.sin(a)]); });
    for (const lon of [ph, ph + Math.PI / 2]) { const u = [Math.cos(lon), Math.sin(lon), 0];
      for (let i = 0; i < L.length; i++) { const ro = L[i][0] * R0, ri = i + 1 < L.length ? L[i + 1][0] * R0 : 0;
        const pts = ri > 0 ? arc(u, ro).concat(arc(u, ri, true)) : arc(u, ro).concat([[0, 0, 0]]);
        g.poly(pts, L[i][1], 1, "rgba(0,0,0,.25)", 0.6); } }
    if (P.lab) { const u = [Math.cos(ph + Math.PI / 2), Math.sin(ph + Math.PI / 2), 0];
      L.forEach((l, i) => { const rin = i + 1 < L.length ? L[i + 1][0] : 0, rm = ((l[0] + rin) / 2) * R0, a = 0.5 - i * 0.25;
        const p = V.add(V.mul(u, rm * Math.cos(a)), [0, 0, rm * Math.sin(a)]), q = V.add(V.mul(u, 1.25 * R0), [0, 0, 0.75 - i * 0.32]);
        g.seg(p, q, "rgba(248,250,252,.6)", 1); g.dot(p, 2.5, "#f8fafc"); g.text(V.add(q, V.mul(u, 0.04 + 0.022 * l[2].length)), l[2], "#f8fafc", 10, true); }); }
  },
  read(P) { const b = LAY[P.pl]; return `<b>${b.n}</b> · radius ${b.R.toLocaleString()} km<br>${b.L.map(l => `${l[2]}: to ${Math.round(l[0] * b.R).toLocaleString()} km`).join("<br>")}`; }
});

