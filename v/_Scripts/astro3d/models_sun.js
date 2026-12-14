// The Sun and Magnetospheres.
const V = H.V, TAU = Math.PI * 2;
const mix = (a, b, f) => a.map((x, i) => Math.round(x + (b[i] - x) * f));

// ================================================================== THE SUN
R({
  id: "sunlayers", cat: "stars", ch: [12, 13], title: "Inside the Sun",
  what: "A cutaway of the Sun: fusion in the core, energy carried outwards by photons in the radiative zone and by rising and sinking gas in the convective zone, then the thin photosphere we see, the chromosphere and the million-degree corona.",
  params: [{ k: "walk", l: "Show a photon's random walk", bool: true, v: true, reset: true }, { k: "lab", l: "Labels", bool: true, v: true }],
  look: ["The core extends to about 0.25 R☉ and is at about 15 million K.", "A photon zigzags through the radiative zone for about 100 000 years.", "Convection cells reach the surface as granulation; the corona is hotter than the surface below it."],
  eq: ["4\\,{}^1\\text{H} \\to {}^4\\text{He} + 2e^+ + 2\\nu + 26.7\\ \\text{MeV}", "L = 4\\pi R^2\\sigma T^4"],
  view: { yaw: 0.9, pitch: 0.25, zoom: 1 },
  draw(g, P, t, S) {
    const R0 = 0.85, ph = 3.04; // cut-away quarter faces the default camera
    const LAY = [[1, "#f59e0b", "photosphere (5800 K)"], [0.98, "#f97316", "convective zone"], [0.7, "#fb923c", "radiative zone"], [0.25, "#fef08a", "core (15 million K)"]];
    g.surf((th, lo) => [R0 * Math.sin(th) * Math.cos(lo), R0 * Math.sin(th) * Math.sin(lo), R0 * Math.cos(th)], 0, Math.PI, 12, ph + Math.PI / 2, ph + TAU, 20, (th, lo) => (Math.sin(th * 23) * Math.sin(lo * 19) > 0.6 ? "#fbbf24" : "#f59e0b"), 1);
    for (const lon of [ph, ph + Math.PI / 2]) { const u = [Math.cos(lon), Math.sin(lon), 0];
      const arc = (r, rev) => H.range(25, k => { const a = Math.PI * (rev ? 24 - k : k) / 24 - Math.PI / 2; return V.add(V.mul(u, r * Math.cos(a)), [0, 0, r * Math.sin(a)]); });
      LAY.forEach((l, i) => { const ro = l[0] * R0, ri = i + 1 < LAY.length ? LAY[i + 1][0] * R0 : 0; g.poly(ri > 0 ? arc(ro).concat(arc(ri, true)) : arc(ro).concat([[0, 0, 0]]), l[1], 1, "rgba(0,0,0,.2)", 0.6); });
      // convection cells
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + Math.PI * (k + 0.5) / 6, rc = 0.84 * R0, c = V.add(V.mul(u, rc * Math.cos(a)), [0, 0, rc * Math.sin(a)]); const sp = t * 1.5 + k; g.arrow(V.add(c, V.mul([0, 0, 1], 0)), V.add(c, V.mul(V.norm(c), 0.06 * Math.sin(sp))), "rgba(127,29,29,.8)", 1.5); } }
    g.ring([0, 0, 0], [0, 0, 1], R0 * 1.25, "rgba(253,230,138,.25)", 10, 0.25, 90); g.ring([0, 0, 0], [0.3, 0.2, 0.93], R0 * 1.45, "rgba(253,230,138,.15)", 14, 0.15, 90);
    if (P.walk) { const u = [Math.cos(ph + Math.PI / 4), Math.sin(ph + Math.PI / 4), 0], v = [0, 0, 1];
      if (!S.w) { S.w = [[0.25 * R0, 0]]; }
      const last = S.w[S.w.length - 1]; if (Math.hypot(last[0], last[1]) < 0.7 * R0 && S.w.length < 400) { const a = Math.random() * TAU; S.w.push([Math.abs(last[0] + 0.035 * Math.cos(a)), last[1] + 0.035 * Math.sin(a)]); } else if (S.w.length >= 400 || Math.hypot(last[0], last[1]) >= 0.7 * R0) S.w = null;
      if (S.w) g.line(S.w.map(p => V.add(V.mul(u, p[0]), V.mul(v, p[1]))), "#ffffff", 1, 0.7); }
    if (P.lab) { const u = [Math.cos(ph + Math.PI / 2), Math.sin(ph + Math.PI / 2), 0];
      [[0.12, "core (15 million K)"], [0.48, "radiative zone"], [0.84, "convective zone"], [0.99, "photosphere (5800 K)"], [1.3, "corona (1–3 million K)"]].forEach(([r, s], i) => {
        const a = 0.55 - i * 0.22, p = V.add(V.mul(u, r * R0 * Math.cos(a)), [0, 0, r * R0 * Math.sin(a)]), q = V.add(V.mul(u, 1.35 * R0), [0, 0, 0.8 - i * 0.3]);
        g.seg(p, q, "rgba(248,250,252,.6)", 1); g.dot(p, 2.5, "#f8fafc"); g.text(V.add(q, V.mul(u, 0.04 + 0.02 * s.length)), s, "#f8fafc", 10, true); }); }
  },
  read(P, t, S) { return `steps in this random walk: ${S.w ? S.w.length : 0}<br><small>real photons take ~10²⁵ steps and ~10⁵ years to cross the radiative zone</small>`; }
});

R({
  id: "parker", cat: "hea", ch: [20], title: "The Parker spiral",
  what: "The solar wind flows straight outwards, but the Sun keeps turning, so the magnetic field frozen into the wind is wound into a spiral like water from a rotating garden sprinkler. At Earth the field makes an angle of about 45° to the Sun–Earth line.",
  params: [{ k: "v", l: "Wind speed (km/s)", min: 250, max: 900, step: 10, v: 400 }, { k: "n", l: "Field lines", min: 1, max: 8, step: 1, v: 4 }],
  look: ["Each parcel (dot) moves radially; the line joining parcels from the same source is the field line.", "Faster wind gives a more open (less wound) spiral.", "Beyond Saturn the field is almost perpendicular to the radial direction."],
  eq: ["\\tan\\psi = \\frac{\\Omega r}{v}", "\\Omega_\\odot = 2.9\\times10^{-6}\\ \\text{rad s}^{-1}"],
  view: { yaw: 0, pitch: 1.4, zoom: 1 },
  draw(g, P, t) {
    const sc = 1.35 / 1.6, Om = 0.9, k = (400 / P.v) * 0.95; // radians of winding per AU at 400 km/s ≈ 1 rad
    g.ball([0, 0, 0], 0.1, "#fbbf24"); g.ring([0, 0, 0], [0, 0, 1], 1 * sc, "rgba(96,165,250,.5)", 1, 1, 90, [3, 4]);
    const rot = Om * t;
    for (let j = 0; j < P.n; j++) { const phi0 = rot + TAU * j / P.n, pts = [];
      for (let r = 0.06; r <= 1.6; r += 0.02) { const phi = phi0 - k * r; pts.push([r * sc * Math.cos(phi), r * sc * Math.sin(phi), 0]); }
      g.line(pts, j % 2 ? "#f472b6" : "#60a5fa", 1.8, 0.85);
      for (let s = 0; s < 6; s++) { const r = ((t * 0.25 * P.v / 400 + s / 6) % 1) * 1.6, phi = phi0 - k * r; g.dot([r * sc * Math.cos(phi), r * sc * Math.sin(phi), 0], 3, "#fde68a"); } }
    g.ball([1 * sc, 0, 0], 0.035, "#60a5fa"); g.text([1 * sc, 0, 0.1], "Earth", "#93c5fd", 10);
  },
  read(P) { const psi = Math.atan(2.9e-6 * 1.496e11 / (P.v * 1000)) * 180 / Math.PI; return `wind ${P.v} km/s → spiral angle at 1 AU <b>${psi.toFixed(0)}°</b><br><small>blue and pink: field pointing away from and towards the Sun</small>`; }
});

R({
  id: "sunspot", cat: "stars", ch: [12], title: "Sunspots and magnetic loops",
  what: "A sunspot pair is where a loop of strong magnetic field breaks through the photosphere. The field suppresses convection, so less heat reaches the surface and the spots are cooler and darker. In pressure balance, magnetic pressure inside the spot lowers its gas pressure and temperature.",
  params: [{ k: "B", l: "Spot field B (T)", min: 0.05, max: 0.35, step: 0.01, v: 0.3 }, { k: "loops", l: "Show coronal loops", bool: true, v: true }],
  look: ["The two spots have opposite polarity: field lines leave one and enter the other.", "Stronger field means cooler, darker spots (in this simple model).", "Hot plasma trapped on the loops glows in X-rays and extreme ultraviolet."],
  eq: ["P_\\text{spot} + \\frac{B^2}{2\\mu_0} = P_\\text{phot}", "\\frac{T_\\text{spot}}{T_\\text{phot}} \\approx 1 - \\frac{B^2}{2\\mu_0 P_\\text{phot}}"],
  view: { yaw: 0.5, pitch: 0.55, zoom: 1 },
  draw(g, P, t, S) {
    const Tr = Math.max(0.3, 1 - P.B * P.B / (2 * 4e-7 * Math.PI * 1e5)), dark = mix([245, 158, 11], [60, 20, 5], 1 - Tr);
    if (!S.gr) S.gr = H.range(220, () => [(Math.random() - 0.5) * 2.6, (Math.random() - 0.5) * 2.0]);
    g.poly([[-1.3, -1, 0], [1.3, -1, 0], [1.3, 1, 0], [-1.3, 1, 0]], "#f59e0b", 1, null);
    for (const [x, y] of S.gr) g.dot([x, y, 0.001], 2.2 + Math.sin(t * 2 + x * 9) * 0.8, "#fcd34d", 0.6);
    const sp = [[-0.5, 0, 0], [0.5, 0, 0]];
    sp.forEach((c, i) => { g.disc(V.add(c, [0, 0, 0.003]), [0, 0, 1], 0.24, "#b45309", 0.9); g.disc(V.add(c, [0, 0, 0.006]), [0, 0, 1], 0.14, `rgb(${dark.join(",")})`, 1); g.text(V.add(c, [0, -0.32, 0.02]), i ? "S polarity" : "N polarity", "#fff7ed", 10, true); });
    if (P.loops) for (let k = 0; k < 7; k++) { const h = 0.25 + k * 0.1, y = (k - 3) * 0.04, pts = H.range(31, i => { const s = Math.PI * i / 30; return [-0.5 * Math.cos(s) * (1 + k * 0.05), y, h * Math.sin(s) * 1.6]; }); g.line(pts, "#fde68a", 1.5, 0.7); const s = ((t * 0.4 + k / 7) % 1) * Math.PI; g.dot([-0.5 * Math.cos(s) * (1 + k * 0.05), y, h * Math.sin(s) * 1.6], 3, "#fff"); }
  },
  read(P) { const Tr = Math.max(0.3, 1 - P.B * P.B / (2 * 4e-7 * Math.PI * 1e5)); return `B = ${P.B.toFixed(2)} T → magnetic pressure ${(P.B * P.B / (2 * 4e-7 * Math.PI) / 1000).toFixed(1)} kPa<br>T<sub>spot</sub> ≈ <b>${Math.round(5800 * Tr)} K</b> (P<sub>phot</sub> = 1×10⁵ Pa)`; }
});

// ================================================================== MAGNETOSPHERES
const TILT = { earth: ["Earth", 10], saturn: ["Saturn", 0], jupiter: ["Jupiter", 10], uranus: ["Uranus", 59], neptune: ["Neptune", 47] };
// dipole field line in the meridian plane at azimuth az (around the magnetic axis m): r = L cos²λ
const fieldLine = (L, m, az, R0) => { const u = V.perp(m), w = V.cross(m, u), d = V.add(V.mul(u, Math.cos(az)), V.mul(w, Math.sin(az))), pts = [];
  const lm = Math.acos(Math.min(1, Math.sqrt(1 / L))); for (let i = 0; i <= 40; i++) { const lam = -lm + 2 * lm * i / 40, r = L * Math.cos(lam) ** 2 * R0; pts.push(V.add(V.mul(d, r * Math.cos(lam)), V.mul(m, r * Math.sin(lam)))); } return pts; };
R({
  id: "dipole", cat: "solar", ch: [6], title: "Planetary magnetic fields: tilted dipoles",
  what: "Most planets' fields look like a bar magnet's (a dipole) tilted from the spin axis. As the planet turns, the tilted field wobbles round. Saturn's field is the odd one out: almost perfectly lined up with its spin axis. Uranus and Neptune have huge tilts.",
  params: [{ k: "pl", l: "Planet", opts: Object.keys(TILT).map(k => [k, TILT[k][0]]), v: "earth" }, { k: "spin", l: "Spin the planet", bool: true, v: true }],
  look: ["Field lines follow $r = L\\cos^2\\lambda$ and bunch together near the magnetic poles, where the field is twice as strong as at the equator.", "Pink: spin axis. Green: magnetic axis.", "A dynamo cannot make a perfectly symmetric field, so Saturn's alignment is a puzzle."],
  eq: ["B = B_0\\left(\\frac{R}{r}\\right)^3\\sqrt{1 + 3\\sin^2\\lambda}", "r = LR\\cos^2\\lambda"],
  view: { yaw: 0.4, pitch: 0.15, zoom: 1 },
  draw(g, P, t) {
    const R0 = 0.32, tl = TILT[P.pl][1] * Math.PI / 180, rot = P.spin ? t * 0.6 : 0.6;
    const m = V.rot([Math.sin(tl), 0, Math.cos(tl)], [0, 0, 1], rot);
    g.sphere([0, 0, 0], R0, (th, lo, p) => p[2] > 0 ? "#3b82f6" : "#2563eb", 1, 10);
    g.seg([0, 0, -0.75], [0, 0, 0.75], "#f472b6", 1.5, 0.9, [4, 3]); g.seg(V.mul(m, -0.6), V.mul(m, 0.6), "#34d399", 2);
    for (const L of [1.6, 2.4, 3.6, 4.8]) for (let k = 0; k < 6; k++) g.line(fieldLine(L, m, TAU * k / 6, R0), "rgba(147,197,253,.75)", 1.2);
  },
  read(P) { return `<b>${TILT[P.pl][0]}</b>: magnetic tilt ≈ ${TILT[P.pl][1]}°${P.pl === "saturn" ? " (under 0.01°)" : ""}`; }
});

R({
  id: "magnetosphere", cat: "hea", ch: [20], title: "Anatomy of a magnetosphere",
  what: "The supersonic solar wind (from the left) is slowed at the bow shock, flows round the planet through the magnetosheath, and is held off at the magnetopause, where the planet's magnetic pressure balances the wind's dynamic pressure. On the night side the field is stretched into a long magnetotail.",
  params: [{ k: "p", l: "Solar wind dynamic pressure (nPa)", min: 0.3, max: 12, step: 0.1, v: 1.3 }, { k: "flow", l: "Show solar wind flow", bool: true, v: true }],
  look: ["The standoff distance scales as the sixth root of pressure: an eightfold pressure jump (a CME) pushes the boundary in by only about 30 %.", "Closed field lines on the dayside are compressed; on the nightside they are dragged into the tail.", "Earth's magnetopause is normally about 10 Earth radii out, its bow shock about 13–15."],
  eq: ["\\frac{r_\\text{mp}}{R} = \\left(\\frac{2B_0^2}{\\mu_0\\rho v^2}\\right)^{1/6}", "P_\\text{dyn} = \\rho v^2"],
  view: { yaw: 0, pitch: 0.05, zoom: 0.95 },
  draw(g, P, t) {
    const rmp = 10 * Math.pow(1.3 / P.p, 1 / 6), sc = 0.06, R0 = 1 * sc * 2.2;
    g.sphere([0, 0, 0], R0, (th, lo, p) => p[0] < 0 ? "#3b82f6" : "#1e3a8a", 1, 10);
    // magnetopause and bow shock as paraboloid-like curves in the x–z plane (Sun to the left, −x)
    const curve = (r0, flare, col, w, dash) => { for (const az of [0, Math.PI / 2, Math.PI, 1.5 * Math.PI]) { const pts = []; for (let th = 0; th <= 2.6; th += 0.05) { const r = r0 * Math.pow(2 / (1 + Math.cos(th)), flare); const x = -r * Math.cos(th) * sc, q = r * Math.sin(th) * sc; if (x > 1.9) break; pts.push([x, q * Math.sin(az), q * Math.cos(az)]); } g.line(pts, col, w, az % Math.PI ? 0.35 : 0.9, dash); } };
    curve(rmp, 0.58, "#f472b6", 2.5); curve(rmp * 1.33, 0.75, "#fbbf24", 2, [6, 4]);
    // field lines: compressed day side, stretched tail
    for (const L of [2.5, 4, 6, 8]) { for (const s of [1, -1]) { const pts = []; const lm = Math.acos(Math.sqrt(1 / L)); for (let i = 0; i <= 30; i++) { const lam = -lm + 2 * lm * i / 30, r = L * Math.cos(lam) ** 2; let x = -r * Math.cos(lam) * s, z = r * Math.sin(lam); if (s === 1) { const k = Math.min(1, rmp / (L + 1)); x *= k; } else { x *= 1 + L * 0.35; } pts.push([x * sc, 0, z * sc]); } g.line(pts, "rgba(147,197,253,.7)", 1.2); } }
    for (const z of [1, -1]) g.line(H.range(20, i => [(0.6 + i * 0.07), 0, z * (5 + i * 0.25) * sc]), "rgba(147,197,253,.6)", 1.2);
    g.text([-rmp * sc, 0, 0.08], "magnetopause", "#f9a8d4", 10); g.text([-rmp * 1.33 * sc - 0.05, 0, 0.18], "bow shock", "#fde68a", 10); g.text([1.3, 0, 0.12], "magnetotail", "#93c5fd", 10); g.text([-rmp * 1.15 * sc, 0, -0.45], "magnetosheath", "#cbd5e1", 9);
    if (P.flow) for (let k = 0; k < 9; k++) { const z = (k - 4) * 0.17, x0 = -1.9 + ((t * 0.5 + k * 0.13) % 1) * 0.6; g.arrow([x0, 0, z], [x0 + 0.2, 0, z], "rgba(253,224,71,.6)", 1.5); }
  },
  read(P) { const r = 10 * Math.pow(1.3 / P.p, 1 / 6); return `dynamic pressure ${P.p.toFixed(1)} nPa → magnetopause at <b>${r.toFixed(1)} R<sub>E</sub></b><br><small>typical quiet wind 1–2 nPa · strong CME 10+ nPa</small>`; }
});

R({
  id: "particle", cat: "hea", ch: [20], title: "Trapped particles: gyrate, bounce, drift",
  what: "A charged particle in a planet's dipole field does three things at once: it gyrates round a field line, bounces between mirror points where the field gets strong near the poles, and drifts slowly round the planet. Particles with small pitch angles mirror too deep and hit the atmosphere: they are in the loss cone.",
  params: [{ k: "a0", l: "Equatorial pitch angle α₀", min: 5, max: 89, step: 1, v: 40, u: "°", reset: true }, { k: "L", l: "L-shell", min: 2, max: 5, step: 0.1, v: 3.5, reset: true }],
  look: ["The magnetic moment $\\tfrac12 mv_\\perp^2/B$ stays constant, so as B grows towards the poles $v_\\perp$ grows and $v_\\parallel$ falls to zero: the particle mirrors.", "Smaller α₀ means mirror points closer to the planet. Below the loss-cone angle the mirror point is inside the atmosphere and the particle is lost, making aurora.", "Ions and electrons drift in opposite directions round the planet, carrying the ring current."],
  eq: ["\\mu = \\frac{\\tfrac12 mv_\\perp^2}{B}", "\\frac{\\sin^2\\alpha}{B} = \\text{const} \\Rightarrow B_m = \\frac{B_0}{\\sin^2\\alpha_0}", "r_g = \\frac{mv_\\perp}{|q|B}"],
  view: { yaw: 0.6, pitch: 0.2, zoom: 1 },
  draw(g, P, t, S) {
    const R0 = 0.28, L = P.L, a0 = P.a0 * Math.PI / 180, Bl = lam => Math.sqrt(1 + 3 * Math.sin(lam) ** 2) / Math.cos(lam) ** 6;
    // mirror latitude: B(λm)/B0 = 1/sin²α0
    let lo = 0, hi = 1.5; const tgt = 1 / Math.sin(a0) ** 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (Bl(m) < tgt) lo = m; else hi = m; } const lm = lo;
    const lsurf = Math.acos(Math.sqrt(1 / L)), lost = lm >= lsurf * 0.985;
    g.sphere([0, 0, 0], R0, (th, l2, p) => p[2] > 0 ? "#3b82f6" : "#2563eb", 1, 10);
    for (let k = 0; k < 8; k++) g.line(fieldLine(L, [0, 0, 1], TAU * k / 8, R0), "rgba(147,197,253,.35)", 1);
    S.az = (S.az || 0) + (g.dt || 0) * 0.15; S.ph = (S.ph || 0) + (g.dt || 0) * 1.6;
    let lam = lm * Math.sin(S.ph);
    if (lost) { lam = Math.min(lsurf, (S.ph * 0.25) % (lsurf + 0.2)); }
    const r = L * Math.cos(lam) ** 2 * R0, d = [Math.cos(S.az), Math.sin(S.az), 0], gc = V.add(V.mul(d, r * Math.cos(lam)), [0, 0, r * Math.sin(lam)]);
    const tang = V.norm([Math.cos(S.az) * (-3 * Math.sin(lam) * Math.cos(lam) ** 2 + 0), Math.sin(S.az) * (-3 * Math.sin(lam) * Math.cos(lam) ** 2), Math.cos(lam) * (3 * Math.cos(lam) ** 2 - 2)]);
    const u = V.perp(tang), w = V.cross(tang, u), rg = 0.05 / Math.sqrt(Bl(lam)), gp = t * 18;
    S.tr = S.tr || []; S.tr.push(V.add(gc, V.add(V.mul(u, rg * Math.cos(gp)), V.mul(w, rg * Math.sin(gp))))); if (S.tr.length > 260) S.tr.shift();
    g.line(S.tr, lost ? "#fb7185" : "#facc15", 1.4, 0.9); g.ball(S.tr[S.tr.length - 1], 0.02, "#fff");
    if (!lost) for (const s of [1, -1]) { const rr = L * Math.cos(lm) ** 2 * R0; g.dot(V.add(V.mul(d, rr * Math.cos(lm)), [0, 0, s * rr * Math.sin(lm)]), 4, "#34d399"); }
  },
  read(P) { const L = P.L, lc = Math.asin(Math.sqrt(1 / (L ** 3 * Math.sqrt(4 - 3 / L)))) * 180 / Math.PI; return `loss-cone angle at L = ${L.toFixed(1)}: <b>${lc.toFixed(1)}°</b><br>${P.a0 <= lc ? "<b style='color:#fb7185'>in the loss cone: precipitates into the atmosphere</b>" : "trapped: bounces between the green mirror points"}`; }
});
