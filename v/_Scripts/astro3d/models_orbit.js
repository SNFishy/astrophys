// Orbits & Kepler, and Three bodies. The orbital plane is x–y; z points up. One scene unit ≈ one AU unless stated.
const V = H.V, C = H.C, TAU = Math.PI * 2;
const SUN = "#fbbf24";
const sun = (g, r = 0.12) => { g.ball([0, 0, 0], r, SUN); g.ball([0, 0, 0], r * 1.6, "rgba(251,191,36,1)", 0.12); };
// Kepler's equation M = E − e sin E, solved by Newton's method
const kepE = (M, e) => { let E = e < 0.8 ? M : Math.PI; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; };
// position on an ellipse (focus at origin, perihelion on +x) for eccentric anomaly E
const ell = (a, e, E) => [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E), 0];
const ellPts = (a, e, n = 120) => H.range(n + 1, i => ell(a, e, TAU * i / n));
const grid = (g, R = 1.6, col = "rgba(255,255,255,.06)") => { for (let k = 1; k <= 4; k++) g.ring([0, 0, 0], [0, 0, 1], R * k / 4, col, 1, 1, 64); };
const fmt = (x, d = 2) => (Math.abs(x) >= 1000 || (Math.abs(x) < 0.01 && x !== 0)) ? x.toExponential(d - 1) : x.toFixed(d);

// ------------------------------------------------------------------ Kepler's three laws
R({
  id: "kepler", cat: "orbit", ch: [3], title: "Kepler's laws: ellipses and equal areas",
  what: "A planet moves on an ellipse with the Sun at one focus, sweeping out equal areas in equal times, so it moves fastest at perihelion. Change the eccentricity and watch the shaded wedges: each one takes the same time.",
  params: [{ k: "e", l: "Eccentricity e", min: 0, max: 0.9, step: 0.01, v: 0.5, reset: true }, { k: "area", l: "Shade equal-time wedges", bool: true, v: true }, { k: "foci", l: "Show both foci and axes", bool: true, v: true }],
  look: ["The Sun sits at one focus, not the centre. The other focus is empty.", "Each wedge covers one twelfth of the period. Near perihelion the wedges are short and fat; near aphelion long and thin: the same area.", "The speed arrow is longest at perihelion: angular momentum $r\\times v$ is constant.", "At e = 0 the ellipse becomes a circle and the planet moves at constant speed."],
  eq: ["r = \\frac{a(1-e^2)}{1+e\\cos\\theta}", "\\frac{dA}{dt} = \\frac{h}{2} = \\text{constant}", "P^2 = \\frac{4\\pi^2}{GM}a^3", "v^2 = GM\\left(\\frac{2}{r}-\\frac{1}{a}\\right)"],
  view: { yaw: 0, pitch: 1.2, zoom: 1.1 },
  draw(g, P, t) {
    const a = 1.15, e = P.e, b = a * Math.sqrt(1 - e * e), T = 8;
    sun(g, 0.09);
    g.line(ellPts(a, e), "rgba(147,197,253,.8)", 2);
    if (P.foci) { g.dot([-2 * a * e, 0, 0], 4, "rgba(255,255,255,.5)"); g.text([-2 * a * e, 0, 0.12], "empty focus", "#94a3b8", 10); g.seg([a * (1 - e) + 0.02, 0, 0], [-a * (1 + e) - 0.02, 0, 0], "rgba(255,255,255,.18)", 1, 1, [4, 4]); g.seg([-a * e, -b, 0], [-a * e, b, 0], "rgba(255,255,255,.12)", 1, 1, [4, 4]); g.text([a * (1 - e) + 0.12, 0, 0.08], "perihelion", "#cbd5e1", 10); g.text([-a * (1 + e) - 0.15, 0, 0.08], "aphelion", "#cbd5e1", 10); }
    const M = TAU * ((t / T) % 1);
    if (P.area) for (let k = 0; k < 12; k += 2) { const pts = [[0, 0, 0]]; for (let j = 0; j <= 10; j++) pts.push(ell(a, e, kepE(TAU * (k + j / 10) / 12, e))); g.poly(pts, k % 4 === 0 ? "#60a5fa" : "#a78bfa", 0.22); }
    const E = kepE(M, e), p = ell(a, e, E), r = V.len(p);
    const vdir = V.norm([-a * Math.sin(E), b * Math.cos(E), 0]), v = Math.sqrt(2 / r - 1 / a);
    g.seg([0, 0, 0], p, "rgba(251,191,36,.5)", 1.2);
    g.ball(p, 0.06, "#60a5fa");
    g.arrow(p, V.add(p, V.mul(vdir, 0.22 * v)), "#34d399", 2.5);
  },
  read(P, t) { const a = 1, e = P.e, M = TAU * ((t / 8) % 1), E = kepE(M, e), r = a * (1 - e * Math.cos(E)), v = Math.sqrt(2 / r - 1 / a);
    return `<b>r</b> = ${r.toFixed(2)} a · <b>speed</b> = ${v.toFixed(2)} × circular<br>perihelion ${(1 - e).toFixed(2)} a · aphelion ${(1 + e).toFixed(2)} a<br><small>v<sub>peri</sub>/v<sub>aph</sub> = ${((1 + e) / (1 - e)).toFixed(2)}</small>`; }
});

// ------------------------------------------------------------------ orbit shape and energy
R({
  id: "energy", cat: "orbit", ch: [3], title: "Orbit shape and energy",
  what: "Launch a body sideways from the same point at different speeds. Below circular speed it falls into an ellipse, at circular speed it circles, at √2 times circular speed it just escapes on a parabola, and faster still it leaves on a hyperbola.",
  params: [{ k: "f", l: "Launch speed ÷ circular speed", min: 0.4, max: 1.8, step: 0.01, v: 1.2, reset: true }, { k: "trail", l: "Show the whole path", bool: true, v: true }],
  look: ["Total energy $E = \\tfrac12v^2 - GM/r$: negative means bound (ellipse), zero is the parabola, positive the hyperbola.", "Escape speed is exactly $\\sqrt2$ times circular speed at the same distance.", "Below circular speed the launch point becomes aphelion; above it, perihelion."],
  eq: ["v_\\text{esc} = \\sqrt{2}\\,v_\\text{circ}", "E = \\tfrac12 mv^2 - \\frac{GMm}{r}", "e = |f^2 - 1| \\text{ for a sideways launch}"],
  view: { yaw: 0, pitch: 1.25, zoom: 1 },
  draw(g, P, t, S) {
    const r0 = 0.55, f = P.f, e = Math.abs(f * f - 1), p = r0 * f * f;
    sun(g, 0.08);
    g.ring([0, 0, 0], [0, 0, 1], r0, "rgba(255,255,255,.12)", 1, 1, 64, [3, 4]);
    if (P.trail) { const sg = f >= 1 ? 1 : -1; let pts = [];
      for (let th = -Math.PI; th <= Math.PI + 1e-9; th += 0.02) { const den = 1 + sg * e * Math.cos(th), r = den > 1e-3 ? p / den : 1e9;
        if (r > 3 || r < 0) { if (pts.length > 1) g.line(pts, "rgba(52,211,153,.75)", 2); pts = []; continue; } pts.push([r * Math.cos(th), r * Math.sin(th), 0]); }
      if (pts.length > 1) g.line(pts, "rgba(52,211,153,.75)", 2); }
    // integrate the motion (GM = 1, circular speed at r0 = 1/sqrt(r0))
    if (!S.x) { S.x = [r0, 0]; S.v = [0, f / Math.sqrt(r0)]; }
    const dt = Math.min(0.03, g.dt || 0) * 0.6;
    for (let i = 0; i < 8; i++) { const r = Math.hypot(S.x[0], S.x[1]), a = -1 / (r * r * r); S.v[0] += a * S.x[0] * dt / 8; S.v[1] += a * S.x[1] * dt / 8; S.x[0] += S.v[0] * dt / 8; S.x[1] += S.v[1] * dt / 8; }
    if (Math.hypot(S.x[0], S.x[1]) > 3.2 || Math.hypot(S.x[0], S.x[1]) < 0.08) { S.x = null; }
    const pos = S.x ? [S.x[0], S.x[1], 0] : [r0, 0, 0];
    g.ball(pos, 0.05, "#60a5fa");
    g.arrow([r0, 0, 0], [r0, 0.35 * f, 0], "#f472b6", 2.5); g.text([r0 + 0.12, 0.2 * f, 0.05], "launch", "#f9a8d4", 10);
  },
  read(P) { const f = P.f, E = f * f / 2 - 1; const kind = Math.abs(f - 1) < 0.015 ? "circle" : Math.abs(f - Math.SQRT2) < 0.015 ? "parabola" : f < Math.SQRT2 ? "ellipse" : "hyperbola";
    return `<b>${kind}</b> · e = ${Math.abs(f * f - 1).toFixed(2)}<br>energy per unit mass: ${E.toFixed(2)} GM/r₀ ${E < -0.005 ? "(bound)" : E > 0.005 ? "(unbound)" : "(just escapes)"}<br><small>escape at f = √2 = 1.41</small>`; }
});

// ------------------------------------------------------------------ Hohmann transfer
const HT = { venus: ["Venus", 0.723, "#fde68a"], mars: ["Mars", 1.524, "#f87171"], jupiter: ["Jupiter", 5.20, "#fdba74"] };
R({
  id: "hohmann", cat: "orbit", ch: [3], title: "Hohmann transfer to another planet",
  what: "The cheapest way between two circular orbits is half of an ellipse that touches both. One burn puts the spacecraft on the transfer ellipse, a second burn matches the new orbit. The trip takes half the transfer orbit's period.",
  params: [{ k: "to", l: "Target", opts: [["venus", "Venus"], ["mars", "Mars"], ["jupiter", "Jupiter"]], v: "mars" }],
  look: ["The transfer ellipse has perihelion at one orbit and aphelion at the other, so $a = (r_1 + r_2)/2$.", "Going outwards, both burns speed the craft up; going inwards (Venus) both slow it down.", "The target planet must be in the right place at launch, which sets the launch window."],
  eq: ["a_t = \\frac{r_1 + r_2}{2}", "t = \\tfrac12 P_t = \\tfrac12 a_t^{3/2}\\ \\text{yr (a in AU)}", "\\Delta v_1 = \\sqrt{\\frac{GM}{r_1}}\\left(\\sqrt{\\frac{2r_2}{r_1+r_2}} - 1\\right)"],
  view: { yaw: 0, pitch: 1.3, zoom: 1 },
  draw(g, P, t) {
    const [nm, au, col] = HT[P.to], k = au > 2 ? 1.5 / au : au > 1 ? 0.95 : 1.35;
    const r1 = 1 * k, r2 = au * k, a = (r1 + r2) / 2, e = Math.abs(r2 - r1) / (r1 + r2);
    sun(g, 0.07);
    g.ring([0, 0, 0], [0, 0, 1], r1, "rgba(96,165,250,.7)", 1.5); g.text([r1 * 0.7, -r1 * 0.75, 0.05], "Earth", "#93c5fd", 11);
    g.ring([0, 0, 0], [0, 0, 1], r2, col, 1.5, 0.8); g.text([-r2 * 0.7, r2 * 0.75, 0.05], nm, col, 11);
    const out = r2 > r1, tr = E => out ? ell(a, e, E) : V.mul(ell(a, e, Math.PI - E), -1);
    g.line(H.range(61, i => tr(Math.PI * i / 60)), "rgba(250,204,21,.9)", 2, 1, [6, 4]);
    const T = 6, s = Math.min(1, (t % (T + 2)) / T);
    g.ball(tr(Math.PI * s), 0.045, "#facc15");
    g.dot([r1, 0, 0], 5, "#f472b6"); g.text([r1 + 0.1, 0.1, 0.05], "burn 1", "#f9a8d4", 10);
    g.dot([-r2, 0, 0], 5, "#f472b6"); g.text([-r2 - 0.12, 0.1, 0.05], "burn 2", "#f9a8d4", 10);
  },
  read(P) { const [nm, au] = HT[P.to], a = (1 + au) / 2, tt = 0.5 * Math.pow(a, 1.5), v1 = 29.8 * (Math.sqrt(2 * au / (1 + au)) - 1), v2 = 29.8 / Math.sqrt(au) * (1 - Math.sqrt(2 / (1 + au)));
    return `Earth → <b>${nm}</b><br>transfer a = ${a.toFixed(2)} AU · trip ${tt.toFixed(2)} yr (${Math.round(tt * 365)} days)<br>Δv₁ = ${Math.abs(v1).toFixed(1)} km/s · Δv₂ = ${Math.abs(v2).toFixed(1)} km/s`; }
});

// ------------------------------------------------------------------ orbital elements
R({
  id: "elements", cat: "orbit", ch: [3], title: "The six orbital elements",
  what: "Six numbers fix an orbit: size a and shape e of the ellipse, its tilt i to the reference plane, the direction Ω of the line where it crosses that plane (ascending node), the direction ω of perihelion within the orbit, and the planet's position at a given time.",
  params: [{ k: "i", l: "Inclination i", min: 0, max: 80, step: 1, v: 30, u: "°" }, { k: "O", l: "Longitude of ascending node Ω", min: 0, max: 360, step: 1, v: 40, u: "°" }, { k: "w", l: "Argument of perihelion ω", min: 0, max: 360, step: 1, v: 60, u: "°" }, { k: "e", l: "Eccentricity e", min: 0, max: 0.8, step: 0.01, v: 0.4 }],
  look: ["The grey disc is the reference plane (the ecliptic). Above it the orbit is drawn brighter.", "The node line is where the orbit cuts the reference plane; the ascending node is where the planet goes upwards.", "ω is measured in the orbit plane from the ascending node to perihelion."],
  eq: ["a,\\ e,\\ i,\\ \\Omega,\\ \\omega,\\ t_0"],
  view: { yaw: 0.7, pitch: 0.45, zoom: 1 },
  draw(g, P, t) {
    const a = 1.1, e = P.e, d2r = Math.PI / 180, i = P.i * d2r, O = P.O * d2r, w = P.w * d2r;
    const tf = p => { let q = V.rot(p, [0, 0, 1], w); q = V.rot(q, [1, 0, 0], i); return V.rot(q, [0, 0, 1], O); };
    sun(g, 0.07);
    g.disc([0, 0, 0], [0, 0, 1], 1.6, "#94a3b8", 0.08); grid(g, 1.6);
    g.arrow([0, 0, 0], [1.65, 0, 0], "rgba(255,255,255,.5)", 1.5); g.text([1.78, 0, 0], "♈ reference", "#cbd5e1", 10);
    const pts = ellPts(a, e, 140).map(tf);
    for (let k = 0; k < pts.length - 1; k++) g.seg(pts[k], pts[k + 1], pts[k][2] >= 0 ? "#60a5fa" : "rgba(96,165,250,.35)", 2);
    const nd = V.rot([1, 0, 0], [0, 0, 1], O);
    g.seg(V.mul(nd, -1.5), V.mul(nd, 1.5), "#f472b6", 1.5, 0.9, [5, 4]); g.text(V.mul(nd, 1.62), "ascending node", "#f9a8d4", 10);
    const peri = tf([a * (1 - e), 0, 0]); g.seg([0, 0, 0], peri, "#facc15", 1.5); g.text(V.add(peri, [0, 0, 0.1]), "perihelion", "#fde68a", 10);
    const nrm = tf([0, 0, 1]); g.arrow([0, 0, 0], V.mul(nrm, 0.6), "#34d399", 2); g.text(V.mul(nrm, 0.7), "orbit normal", "#86efac", 10);
    const E = kepE(TAU * ((t / 10) % 1), e); g.ball(tf(ell(a, e, E)), 0.05, "#e6e8ee");
  },
  read(P) { return `i = ${P.i}° · Ω = ${P.O}° · ω = ${P.w}° · e = ${P.e.toFixed(2)}<br><small>${P.i > 90 ? "retrograde" : "prograde"} orbit</small>`; }
});

// ------------------------------------------------------------------ Lagrange points and the effective potential
R({
  id: "lagrange", cat: "orbit", ch: [3, 19], title: "Lagrange points in the rotating frame",
  what: "In a frame rotating with a planet, gravity from the star and planet plus the centrifugal effect make a landscape of effective potential. Its five flat points are the Lagrange points: L1, L2 and L3 are saddles; L4 and L5, 60° ahead of and behind the planet, can hold Trojans.",
  params: [{ k: "q", l: "Planet mass ÷ star mass (log)", min: -4, max: -1, step: 0.1, v: -2 }, { k: "surf", l: "Show potential surface", bool: true, v: true }, { k: "troj", l: "Show a Trojan orbiting L4", bool: true, v: true }],
  look: ["L1 and L2 sit about one Hill radius either side of the planet; they move out as the planet's mass grows.", "L4 and L5 are at the tops of hills of potential, yet the Coriolis force makes them stable for small mass ratios (below about 1/25).", "Trojans wander around L4 or L5 on tadpole-shaped paths."],
  eq: ["r_H \\approx a\\left(\\frac{m}{3M}\\right)^{1/3}", "\\Phi_\\text{eff} = -\\frac{GM}{r_1} - \\frac{Gm}{r_2} - \\tfrac12\\Omega^2 r^2"],
  view: { yaw: 0.25, pitch: 0.75, zoom: 1.05 },
  draw(g, P, t) {
    const q = Math.pow(10, P.q), mu = q / (1 + q), a = 1.15;
    const xs = -mu * a, xp = (1 - mu) * a, rH = a * Math.cbrt(q / 3);
    if (P.surf) {
      const Phi = (x, y) => { const r1 = Math.hypot(x - xs, y), r2 = Math.hypot(x - xp, y); return -(1 - mu) / Math.max(0.08, r1 / a) - mu / Math.max(0.03, r2 / a) - 0.5 * (x * x + y * y) / (a * a); };
      const z = (x, y) => Math.max(-0.65, (Phi(x, y) + 1.5) * 0.9);
      g.surf((u, v) => [u, v, z(u, v)], -1.6, 1.6, 30, -1.6, 1.6, 30, (u, v, p) => { const h = Math.max(0, Math.min(1, (p[2] + 0.65) / 0.8)); return [40 + 160 * h, 70 + 90 * h, 160 - 40 * h]; }, 0.5, null);
    }
    g.ball([xs, 0, 0], 0.11, SUN); g.ball([xp, 0, 0], 0.05, "#60a5fa");
    g.ring([0, 0, 0], [0, 0, 1], a, "rgba(255,255,255,.15)", 1, 1, 90, [3, 4]);
    const L = [["L1", [xp - rH, 0]], ["L2", [xp + rH, 0]], ["L3", [-a * (1 + 5 * q / 12), 0]], ["L4", [a * Math.cos(Math.PI / 3) - mu * a, a * Math.sin(Math.PI / 3)]], ["L5", [a * Math.cos(Math.PI / 3) - mu * a, -a * Math.sin(Math.PI / 3)]]];
    for (const [n, p] of L) { g.dot([p[0], p[1], 0.02], 5, "#facc15"); g.text([p[0], p[1], 0.14], n, "#fde68a", 12, true); }
    if (P.troj) { const th = Math.PI / 3 + 0.35 * Math.sin(t * 0.8), rr = a * (1 + 0.03 * Math.cos(t * 0.8)); g.ball([rr * Math.cos(th) - mu * a, rr * Math.sin(th), 0.02], 0.03, "#34d399");
      const tp = []; for (let k = 0; k <= 60; k++) { const s = k / 60 * TAU, th2 = Math.PI / 3 + 0.35 * Math.sin(s), r3 = a * (1 + 0.03 * Math.cos(s)); tp.push([r3 * Math.cos(th2) - mu * a, r3 * Math.sin(th2), 0.02]); } g.line(tp, "rgba(52,211,153,.5)", 1.2); }
  },
  read(P) { const q = Math.pow(10, P.q); return `m/M = ${q.toExponential(1)}<br>Hill radius ≈ ${(Math.cbrt(q / 3)).toFixed(3)} a<br><small>Sun–Jupiter: m/M ≈ 1×10⁻³ · Sun–Earth: 3×10⁻⁶</small>`; }
});

// ------------------------------------------------------------------ mean-motion resonance
R({
  id: "resonance", cat: "orbit", ch: [3, 6], title: "Mean-motion resonance and conjunctions",
  what: "When two orbital periods are in a simple whole-number ratio, conjunctions (closest approaches) keep happening at the same few places, so the tugs add up. With an irrational ratio they spread all the way round and average out.",
  params: [{ k: "r", l: "Outer period ÷ inner period", opts: [["2", "2:1"], ["1.5", "3:2"], ["2.5", "5:2"], ["3", "3:1"], ["1.618", "1.618 (not resonant)"]], v: "2" }],
  look: ["Yellow marks show where each conjunction happened. In a p:q resonance they fall at only a few fixed longitudes.", "Repeated kicks at the same spot pump up eccentricity, which clears Kirkwood gaps and ring gaps, or protect bodies, as the 3:2 resonance protects Pluto from Neptune.", "With 1.618 the marks fill the whole circle: no build-up."],
  eq: ["\\frac{P_2}{P_1} = \\frac{p}{q}", "a = a_m\\left(\\frac{P}{P_m}\\right)^{2/3}", "P_\\text{syn}^{-1} = P_1^{-1} - P_2^{-1}"],
  view: { yaw: 0, pitch: 1.3, zoom: 1 },
  draw(g, P, t, S) {
    const ratio = Number(P.r), a1 = 0.75, a2 = a1 * Math.pow(ratio, 2 / 3) > 1.55 ? 1.5 : a1 * Math.pow(ratio, 2 / 3);
    const w1 = TAU / 2.2, w2 = w1 / ratio, th1 = w1 * t, th2 = w2 * t;
    sun(g, 0.07);
    g.ring([0, 0, 0], [0, 0, 1], a1, "rgba(96,165,250,.5)", 1.2); g.ring([0, 0, 0], [0, 0, 1], a2, "rgba(244,114,182,.5)", 1.2);
    S.c = S.c || []; S.last = S.last == null ? 0 : S.last;
    const rel = (th1 - th2) / TAU, n = Math.floor(rel);
    if (n > S.last) { S.last = n; S.c.push(th2); if (S.c.length > 60) S.c.shift(); }
    for (const c of S.c) g.dot([a2 * Math.cos(c), a2 * Math.sin(c), 0], 4, "#facc15", 0.85);
    const p1 = [a1 * Math.cos(th1), a1 * Math.sin(th1), 0], p2 = [a2 * Math.cos(th2), a2 * Math.sin(th2), 0];
    g.ball(p1, 0.05, "#60a5fa"); g.ball(p2, 0.065, "#f472b6");
    if (Math.cos(th1 - th2) > 0.995) g.seg(p1, p2, "#facc15", 2);
  },
  read(P, t, S) { return `period ratio ${P.r}<br>conjunctions so far: <b>${(S.c || []).length}</b><br><small>${P.r === "1.618" ? "spread evenly: kicks cancel" : "repeat at fixed points: kicks add up"}</small>`; }
});

// ------------------------------------------------------------------ Hill sphere
R({
  id: "hill", cat: "orbit", ch: [3], title: "The Hill sphere: where moons can orbit",
  what: "Around each planet is a region, the Hill sphere, where its gravity beats the star's tidal pull. A moon well inside it (within about half its radius) has a stable orbit; a moon near or beyond the edge is pulled away into orbit around the star.",
  params: [{ k: "m", l: "Planet mass (Earth masses, log)", min: -1, max: 3, step: 0.1, v: 2.5 }, { k: "f", l: "Moon distance ÷ Hill radius", min: 0.1, max: 1.3, step: 0.01, v: 0.4, reset: true }],
  look: ["The Hill radius grows only as the cube root of the planet's mass.", "Prograde moons are stable out to about 0.5 r_H; beyond about 1 r_H nothing stays bound.", "Jupiter's Hill sphere reaches 0.35 AU, so its outer irregular moons can orbit very far out."],
  eq: ["r_H = a(1-e)\\left(\\frac{m}{3M}\\right)^{1/3}"],
  view: { yaw: 0, pitch: 1.1, zoom: 1 },
  draw(g, P, t, S) {
    const m = Math.pow(10, P.m) * 3.0e-6, aP = 1.2, th = t * 0.25, rH = Math.cbrt(m / 3) * aP * 1, show = Math.min(0.9, Math.max(0.18, rH * 6));
    const pc = [aP * Math.cos(th), aP * Math.sin(th), 0];
    sun(g, 0.08); g.ring([0, 0, 0], [0, 0, 1], aP, "rgba(255,255,255,.12)", 1, 1, 90, [3, 4]);
    g.sphere(pc, show, "#a78bfa", 0.12, 10); g.ring(pc, [0, 0, 1], show, "#c4b5fd", 1.5, 0.8);
    g.ball(pc, 0.06, "#60a5fa");
    const f = P.f; S.esc = S.esc || 0;
    if (f > 0.9) S.esc += (g.dt || 0) * (f - 0.85) * 1.5;
    const rr = show * f * (1 + S.esc * S.esc), ang = t * (2.2 / Math.pow(f, 1.5)) * (S.esc ? 1 / (1 + S.esc) : 1);
    const mp = V.add(pc, [rr * Math.cos(ang), rr * Math.sin(ang), 0]);
    g.ball(mp, 0.03, f < 0.5 ? "#34d399" : f < 0.9 ? "#facc15" : "#fb7185");
  },
  read(P) { const m = Math.pow(10, P.m), rH = 1 * Math.cbrt(m * 3e-6 / 3); return `planet mass ${m < 10 ? m.toFixed(1) : Math.round(m)} M⊕ at 1 AU<br>Hill radius = ${rH.toFixed(4)} AU = ${(rH * 1.496e8 / 1e6).toFixed(2)} million km<br><small>${P.f < 0.5 ? "stable moon" : P.f < 0.9 ? "marginal: perturbed by the star" : "outside the stable zone: escapes"}</small>`; }
});
