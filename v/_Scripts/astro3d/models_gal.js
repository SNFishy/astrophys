// Gravitational waves, high-energy processes, galaxies and cosmology.
const V = H.V, TAU = Math.PI * 2;
const chart = (g, o) => {
  const { x0 = -1.5, x1 = 1.5, z0 = -1, z1 = 1 } = o;
  g.poly([[x0, 0.02, z0], [x1, 0.02, z0], [x1, 0.02, z1], [x0, 0.02, z1]], "rgba(15,23,42,.55)", 1, "rgba(148,163,184,.25)", 1);
  g.seg([x0, 0, z0], [x1, 0, z0], "#94a3b8", 1.2); g.seg([x0, 0, z0], [x0, 0, z1], "#94a3b8", 1.2);
  if (o.xl) g.text([(x0 + x1) / 2, 0, z0 - 0.14], o.xl, "#cbd5e1", 10);
  if (o.zl) g.text([x0 + 0.1, 0, z1 + 0.08], o.zl, "#cbd5e1", 10);
  return { X: u => x0 + (x1 - x0) * u, Z: v => z0 + (z1 - z0) * v };
};
const glow = (g, c, r, col) => { for (const [k, a] of [[2.2, 0.06], [1.6, 0.12], [1.25, 0.2]]) g.ball(c, r * k, col, a); g.ball(c, r, col, 1); };
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ================================================================== GRAVITATIONAL WAVES
R({
  id: "gwmerger", cat: "tides", ch: [4], title: "Black holes merging: the chirp",
  what: "Two black holes in orbit radiate gravitational waves, lose energy and spiral together. As they get closer they orbit faster, so the wave frequency and amplitude rise in a 'chirp' until they merge into one black hole, which rings down.",
  params: [{ k: "M", l: "Total mass (M☉)", min: 10, max: 100, step: 1, v: 65 }],
  look: ["The wave frequency is twice the orbital frequency.", "The ripples spread out at the speed of light, stretching and squeezing space across the direction they travel.", "LIGO's first detection (2015) changed arm lengths by 10⁻¹⁸ m, a strain of about 10⁻²¹."],
  eq: ["f_{GW} = 2f_{orb}", "h \\sim \\frac{GM}{c^2 d}\\frac{v^2}{c^2}", "\\Delta E \\sim 0.05\\,Mc^2"],
  view: { yaw: 0, pitch: 0.9, zoom: 1 },
  draw(g, P, t) {
    const T = 9, s = (t % T) / T, merged = s > 0.82, sep = merged ? 0 : 0.7 * Math.pow(1 - s / 0.82, 0.25), om = merged ? 0 : 1.2 * Math.pow(Math.max(0.05, sep / 0.7), -1.5);
    const ph = S_phase(s);
    if (!merged) { const p = [sep / 2 * Math.cos(ph), sep / 2 * Math.sin(ph), 0]; g.ball(p, 0.08, "#0b0b12"); g.ring(p, [0, 0, 1], 0.09, "#fde68a", 1.5); g.ball(V.mul(p, -1), 0.08, "#0b0b12"); g.ring(V.mul(p, -1), [0, 0, 1], 0.09, "#fde68a", 1.5); }
    else { g.ball([0, 0, 0], 0.12, "#0b0b12"); g.ring([0, 0, 0], [0, 0, 1], 0.13, "#fde68a", 2); }
    // spiral wave crests in the plane
    for (let k = 0; k < 2; k++) g.line(H.range(160, i => { const r = 0.15 + i * 0.012, a = ph * 1 - r * 5 + k * Math.PI; return [r * Math.cos(a), r * Math.sin(a), 0]; }), "rgba(96,165,250,.55)", 1.5);
  },
  read(P, t) { const s = (t % 9) / 9; const pts = H.range(161, i => { const u = i / 160 * 0.95, sp = 0.7 * Math.pow(Math.max(0.001, 1 - u / 0.82), 0.25), A = u < 0.82 ? 0.08 / Math.max(0.15, sp) : 0.5 * Math.exp(-(u - 0.82) * 40); return [i / 160, 0.5 + A * 0.75 * Math.sin(S_phase(u) * 2)]; });
    return `${P.M} M☉ → about <b>${(0.05 * P.M).toFixed(1)} M☉</b> turned into gravitational waves` + H.curve(pts, Math.min(1, s / 0.95), { label: "strain h(t)", col: "#60a5fa" }); }
});
function S_phase(s) { const u = Math.min(s, 0.8199) / 0.82; return 30 * (1 - Math.pow(1 - u, 0.625)) / 0.625; }

// ================================================================== HIGH ENERGY
R({
  id: "larmor", cat: "hea", ch: [17], title: "Radiation from an accelerated charge",
  what: "A charge radiates only when it accelerates. At low speed the radiation pattern is a doughnut, sin²θ, with nothing along the acceleration. At speeds near light the pattern is swept forward into a narrow cone, of angle about 1/γ.",
  params: [{ k: "b", l: "Speed β = v/c (along the acceleration)", min: 0, max: 0.9, step: 0.01, v: 0 }],
  look: ["No radiation goes out exactly along the acceleration.", "The total power is the Larmor formula, P = q²a²/6πε₀c³.", "Relativistic beaming is why synchrotron emission and jets are so strongly directional."],
  eq: ["P = \\frac{q^2 a^2}{6\\pi\\varepsilon_0 c^3}", "\\frac{dP}{d\\Omega} \\propto \\frac{\\sin^2\\theta}{(1-\\beta\\cos\\theta)^5}"],
  view: { yaw: 0.6, pitch: 0.35, zoom: 1 }, anim: false,
  draw(g, P) {
    const f = th => Math.pow(Math.sin(th), 2) / Math.pow(1 - P.b * Math.cos(th), 5), mx = (() => { let m = 0; for (let i = 0; i <= 200; i++) m = Math.max(m, f(Math.PI * i / 200)); return m; })();
    g.surf((th, ph) => { const r = 1.15 * f(th) / mx; return [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)]; }, 0.001, Math.PI - 0.001, 40, 0, TAU, 28, th => `hsl(${200 - 160 * f(th) / mx},90%,60%)`, 0.6);
    g.ball([0, 0, 0], 0.05, "#f87171"); g.arrow([0, 0, 0], [0, 0, 0.8], "#f472b6", 2.5); g.text([0.12, 0, 0.85], "a, v", "#f9a8d4", 11);
  },
  read(P) { const gm = 1 / Math.sqrt(1 - P.b * P.b); return P.b < 0.05 ? "a <b>doughnut</b>: sin²θ, zero along the acceleration" : `γ = ${gm.toFixed(2)}: radiation beamed forward into ≈ <b>${(57.3 / gm).toFixed(0)}°</b>`; }
});

R({
  id: "synch", cat: "hea", ch: [18], title: "Synchrotron radiation",
  what: "An ultra-relativistic electron spirals around a magnetic field line. Its radiation is beamed into a cone of half-angle 1/γ along its velocity, so a distant observer sees a short flash once per turn. Many such short flashes add up to a broad spectrum peaking near the critical frequency.",
  params: [{ k: "g", l: "Lorentz factor γ", min: 2, max: 30, step: 1, v: 8 }, { k: "pa", l: "Pitch angle (°)", min: 15, max: 90, step: 1, v: 60 }],
  look: ["The cone sweeps past us for a fraction ~1/γ of each turn, but the pulse is squashed further by a factor ~γ², so we see frequencies ~γ³ times the gyrofrequency.", "A power-law of electron energies, N(E) ∝ E⁻ᵖ, gives a power-law spectrum S ∝ ν^−(p−1)/2.", "Synchrotron light is strongly polarised."],
  eq: ["\\nu_c \\approx \\tfrac32\\gamma^2\\nu_g\\sin\\alpha", "P = \\tfrac43\\sigma_T c\\,\\gamma^2\\beta^2 U_B", "\\alpha = \\frac{p-1}{2}"],
  view: { yaw: 0.4, pitch: 0.3, zoom: 1 },
  draw(g, P, t) {
    const pa = P.pa * Math.PI / 180, r = 0.35 * Math.sin(pa), pitch = 0.35 * Math.cos(pa) * 1.2, w = 2.2;
    g.arrow([0, 0, -1.2], [0, 0, 1.3], "rgba(96,165,250,.7)", 1.5); g.text([0.08, 0, 1.38], "B", "#93c5fd", 12, true);
    g.line(H.range(200, i => { const s = -3 + 6 * i / 199; return [r * Math.cos(w * s), r * Math.sin(w * s), pitch * s / 2.4 * 2]; }).filter(p => Math.abs(p[2]) < 1.2), "rgba(244,114,182,.5)", 1.2);
    const s = ((t * 0.5) % 6) - 3, pos = [r * Math.cos(w * s), r * Math.sin(w * s), pitch * s / 1.2], vel = V.norm([-r * w * Math.sin(w * s), r * w * Math.cos(w * s), pitch / 1.2]);
    if (Math.abs(pos[2]) < 1.2) { g.ball(pos, 0.04, "#f472b6"); const u = V.perp(vel), v = V.cross(vel, u), ang = Math.min(0.5, 1 / P.g), L = 0.7;
      for (let k = 0; k < 14; k++) { const th = TAU * k / 14, e = V.add(pos, V.add(V.mul(vel, L), V.add(V.mul(u, L * Math.tan(ang) * Math.cos(th)), V.mul(v, L * Math.tan(ang) * Math.sin(th))))); g.seg(pos, e, "rgba(253,224,71,.45)", 1); }
      g.ring(V.add(pos, V.mul(vel, L)), vel, L * Math.tan(ang), "rgba(253,224,71,.8)", 1.5); }
  },
  read(P) { return `γ = ${P.g}: cone half-angle ≈ <b>${(57.3 / P.g).toFixed(1)}°</b><br>emitted near ν ≈ γ²ν<sub>g</sub> = <b>${(1.5 * P.g * P.g).toFixed(0)}×</b> the gyrofrequency<br><small>(non-relativistic gyrofrequency 28 GHz per tesla)</small>`; }
});

R({
  id: "invcompton", cat: "hea", ch: [18], title: "Inverse Compton scattering",
  what: "A low-energy photon bounces off a very fast electron. In the electron's frame the photon is blueshifted by about γ, scatters, and is boosted by γ again on the way back to our frame, so it leaves with about γ² times its original energy. Radio electrons scattering the CMB produce X-rays this way.",
  params: [{ k: "g", l: "Electron Lorentz factor γ", min: 1.5, max: 20, step: 0.5, v: 5 }],
  look: ["The scattered photons are beamed along the electron's direction.", "Mean energy gain is (4/3)γ²; a γ = 1000 electron turns a 6 × 10⁻⁴ eV CMB photon into about 1 keV.", "The ratio of inverse-Compton to synchrotron power is U_rad/U_B."],
  eq: ["\\langle\\varepsilon_1\\rangle \\approx \\tfrac43\\gamma^2\\varepsilon_0", "\\frac{P_{IC}}{P_{sync}} = \\frac{U_{rad}}{U_B}"],
  view: { yaw: 0, pitch: 0, zoom: 1 },
  draw(g, P, t) {
    const T = 4, s = (t % T) / T, hit = 0.5;
    const ex = -1.3 + 2.6 * s, wave = (a, b, lam, col, w) => { const d = V.sub(b, a), L = V.len(d), n = V.norm(d), pr = [-n[2], 0, n[0]], N = Math.max(8, Math.round(L / lam * 8)); g.line(H.range(N + 1, i => V.add(V.add(a, V.mul(n, L * i / N)), V.mul(pr, 0.05 * Math.sin(TAU * (L * i / N) / lam)))), col, w); };
    g.ball([ex, 0, 0], 0.05, "#60a5fa"); g.arrow([ex, 0, 0], [ex + 0.35, 0, 0], "#93c5fd", 2); g.text([ex, 0, -0.15], "e⁻ (γ = " + P.g + ")", "#93c5fd", 10);
    if (s < hit) { const px = 1.4 - (1.4 - (-1.3 + 2.6 * hit)) * s / hit; wave([px + 0.6, 0, 0.25], [px, 0, 0.03], 0.25, "#f87171", 2); g.text([1.1, 0, 0.45], "low-energy photon", "#fca5a5", 10); }
    else { const k = (s - hit) / (1 - hit), c0 = [-1.3 + 2.6 * hit, 0, 0], ang = Math.min(0.6, 1 / P.g); const end = V.add(c0, V.mul([Math.cos(ang), 0, Math.sin(ang)], 1.6 * k)); wave(c0, end, 0.25 / Math.min(12, P.g * P.g / 2 + 1), "#a78bfa", 2); g.text(V.add(end, [0, 0, 0.15]), "boosted photon", "#c4b5fd", 10); }
  },
  read(P) { return `energy boost ≈ (4/3)γ² = <b>${(4 / 3 * P.g * P.g).toFixed(0)}×</b><br><small>a γ = ${P.g} electron turns a 2 eV optical photon into ~${(4 / 3 * P.g * P.g * 2).toFixed(0)} eV</small>`; }
});

// Roche potential (corotating frame, separation 1, origin at centre of mass)
const roche = q => { const mu = q / (1 + q), x1 = -mu, x2 = 1 - mu; const Phi = (x, y) => -(1 - mu) / Math.hypot(x - x1, y) - mu / Math.hypot(x - x2, y) - 0.5 * (x * x + y * y);
  let a = x1 + 1e-3, b = x2 - 1e-3; const d = x => (Phi(x + 1e-6, 0) - Phi(x - 1e-6, 0)); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (d(a) * d(m) <= 0) b = m; else a = m; } const xL = (a + b) / 2, PL = Phi(xL, 0);
  const lobe = (cx) => H.range(73, i => { const th = TAU * i / 72, dx = Math.cos(th), dy = Math.sin(th); let lo = 1e-3, hi = 1e-3; while (hi < 1.2 && Phi(cx + hi * dx, hi * dy) < PL && (cx < xL ? cx + hi * dx <= xL : cx + hi * dx >= xL)) { lo = hi; hi += 0.004; } for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (Phi(cx + m * dx, m * dy) < PL && (cx < xL ? cx + m * dx <= xL : cx + m * dx >= xL)) lo = m; else hi = m; } return [cx + lo * dx, lo * dy]; });
  return { mu, x1, x2, xL, l1: lobe(x1), l2: lobe(x2) }; };
R({
  id: "accretion", cat: "hea", ch: [19], title: "Roche lobes and an accretion disc",
  what: "In a close binary each star has a teardrop-shaped Roche lobe. If the normal star swells to fill its lobe, gas spills through the inner Lagrange point L1. It has too much angular momentum to fall straight in, so it forms an accretion disc around the compact star and slowly spirals inwards, heating up until it glows in X-rays.",
  params: [{ k: "q", l: "Mass ratio q = M_donor/M_compact", min: 0.1, max: 1, step: 0.02, v: 0.4 }],
  look: ["The lobes touch at L1, the saddle point of the potential.", "Where the stream hits the disc there is a bright hot spot.", "Gas near a neutron star releases about 10 % of its rest-mass energy: far more than fusion's 0.7 %."],
  eq: ["L_{acc} = \\frac{GM\\dot M}{R}", "\\frac{r_L}{a} \\approx \\frac{0.49q^{2/3}}{0.6q^{2/3} + \\ln(1+q^{1/3})}", "L_{Edd} = \\frac{4\\pi GMm_pc}{\\sigma_T}"],
  view: { yaw: 0, pitch: 1.0, zoom: 1 },
  draw(g, P, t) {
    const Rc = roche(P.q), k = 1.6, sh = x => (x - 0.0) * k, rot = t * 0.2, R2 = p => { const c = Math.cos(rot), s = Math.sin(rot); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2] || 0]; };
    g.line(Rc.l1.map(p => R2([sh(p[0]), p[1] * k, 0])), "rgba(148,163,184,.7)", 1.2); g.line(Rc.l2.map(p => R2([sh(p[0]), p[1] * k, 0])), "rgba(148,163,184,.7)", 1.2);
    g.poly(Rc.l2.map(p => R2([sh(p[0]), p[1] * k, 0])), "#fb923c", 0.85); g.text(R2([sh(Rc.x2), 0, 0.5]), "donor star", "#fdba74", 10);
    const c1 = R2([sh(Rc.x1), 0, 0]); g.ball(c1, 0.03, "#e0e7ff");
    for (let i = 6; i >= 1; i--) g.disc(c1, [0, 0, 1], 0.06 + 0.42 * (1 - Math.abs(Rc.xL - Rc.x1) * 0) * i / 6 * Math.min(1, Math.abs(Rc.xL - Rc.x1) * 1.3), `hsl(${210 - 25 * i},90%,${80 - 7 * i}%)`, 0.55);
    const L1 = R2([sh(Rc.xL), 0, 0]); g.dot(L1, 4, "#f472b6"); g.text(V.add(L1, [0, 0, 0.12]), "L1", "#f9a8d4", 10);
    const st = H.range(20, i => { const u = i / 19; return R2([sh(Rc.xL - (Rc.xL - Rc.x1) * 0.75 * u), -0.35 * Math.sin(Math.PI * u * 0.9) * k * Math.abs(Rc.xL - Rc.x1), 0]); }); g.line(st, "#fdba74", 3, 0.85);
    g.dot(st[st.length - 1], 6, "#fef08a"); g.text([0, -1.4, 0], "rotating frame shown turning slowly", "#64748b", 9);
  },
  read(P) { const q = P.q, rl = 0.49 * Math.pow(q, 2 / 3) / (0.6 * Math.pow(q, 2 / 3) + Math.log(1 + Math.pow(q, 1 / 3))); return `donor Roche lobe radius r<sub>L</sub> = <b>${rl.toFixed(3)} a</b> (Eggleton)<br><small>neutron star: accretion releases ~0.1 mc², ~10× fusion</small>`; }
});

R({
  id: "fermi", cat: "hea", ch: [20], title: "Particle acceleration at a shock",
  what: "Fast particles are scattered back and forth across a shock front by magnetic irregularities. Each time they cross, they meet gas coming towards them and gain a little energy, like a ball bouncing between two approaching walls. Some escape downstream after each cycle, which gives a power-law spectrum.",
  params: [{ k: "U", l: "Shock speed (fraction of c, exaggerated)", min: 0.05, max: 0.3, step: 0.01, v: 0.15 }],
  look: ["The fractional energy gain per round trip is about (4/3)(U/c).", "For a strong shock (compression ratio 4) the result is N(E) ∝ E⁻², close to what cosmic rays need.", "Supernova remnant shocks can accelerate protons to around 10¹⁵ eV."],
  eq: ["\\frac{\\Delta E}{E} \\approx \\frac43\\frac{U}{c}", "N(E) \\propto E^{-p},\\ p = \\frac{r+2}{r-1} = 2\\ (r = 4)"],
  view: { yaw: 0, pitch: 0.2, zoom: 1 },
  draw(g, P, t) {
    g.poly([[0, -0.6, -0.9], [0, 0.6, -0.9], [0, 0.6, 0.9], [0, -0.6, 0.9]], "rgba(96,165,250,.25)", 1, "#60a5fa", 2);
    g.text([-0.8, 0, 1.05], "upstream (unshocked)", "#94a3b8", 10); g.text([0.8, 0, 1.05], "downstream (shocked)", "#94a3b8", 10);
    for (let i = 0; i < 18; i++) { const z = -0.85 + 1.7 * rnd(i), x = -1.4 + ((t * 0.5 + rnd(i + 50) * 2) % 1.4); g.arrow([x, 0, z], [x + 0.12, 0, z], "rgba(148,163,184,.4)", 1); }
    const n = Math.floor(t * 0.8) % 12, f = (t * 0.8) % 1, side = n % 2 ? 1 : -1, x = side * (0.15 + 0.7 * Math.sin(Math.PI * f)), z = -0.6 + 0.1 * n;
    g.ball([x, 0, z], 0.035 + 0.006 * n, `hsl(${50 - 4 * n},100%,${60 + n}%)`);
  },
  read(P, t) { const n = Math.floor(t * 0.8) % 12, E = Math.pow(1 + 4 / 3 * P.U, n); return `crossings so far: ${n} → energy × <b>${E.toFixed(2)}</b><br><small>gain per crossing ≈ ${(400 / 3 * P.U).toFixed(0)} %</small>`; }
});

// ================================================================== GALAXIES
R({
  id: "milkyway", cat: "gal", ch: [21], title: "The Milky Way",
  what: "Our Galaxy is a barred spiral about 30 kpc across. The Sun sits 8 kpc from the centre in the thin disc, which holds young stars, gas and dust in spiral arms. A central bulge and bar of old stars surround the 4 × 10⁶ M☉ black hole Sgr A*, and a roughly spherical halo holds globular clusters and most of the dark matter.",
  params: [{ k: "halo", l: "Show halo and globular clusters", bool: true, v: true }, { k: "sun", l: "Mark the Sun", bool: true, v: true }],
  look: ["Seen edge-on the disc is thin: about 0.3 kpc thick for young stars.", "The Sun takes about 230 million years to orbit the centre.", "Globular clusters are old, metal-poor and spread through the halo, not the disc."],
  eq: ["v_\\odot \\approx 230\\ \\text{km s}^{-1}", "R_\\odot \\approx 8.2\\ \\text{kpc}"],
  view: { yaw: 0.3, pitch: 0.9, zoom: 1 },
  draw(g, P, t) {
    const rot = t * 0.05;
    for (let i = 0; i < 700; i++) { const arm = i % 2, u = rnd(i), r = 0.12 + 1.2 * u, th = arm * Math.PI + Math.log(r / 0.12) / 0.3 + 0.35 * (rnd(i + 7) - 0.5) + rot; const z = 0.02 * (rnd(i + 3) - 0.5); g.dot([r * Math.cos(th), r * Math.sin(th), z], 1.6, rnd(i + 9) < 0.25 ? "#bfdbfe" : "#fde68a", 0.7); }
    for (let i = 0; i < 160; i++) { const r = 0.3 * Math.pow(rnd(i + 99), 1.5), a = TAU * rnd(i + 199), b = Math.acos(2 * rnd(i + 299) - 1); g.dot([r * 1.6 * Math.sin(b) * Math.cos(a + rot), r * 0.7 * Math.sin(b) * Math.sin(a + rot), r * 0.5 * Math.cos(b)], 1.8, "#fdba74", 0.8); }
    g.dot([0, 0, 0], 4, "#f8fafc");
    if (P.halo) { g.ring([0, 0, 0], [0, 0, 1], 1.5, "rgba(167,139,250,.25)", 6); g.ring([0, 0, 0], [1, 0, 0], 1.5, "rgba(167,139,250,.18)", 6); for (let i = 0; i < 30; i++) { const r = 0.4 + 1.0 * rnd(i + 500), a = TAU * rnd(i + 600), b = Math.acos(2 * rnd(i + 700) - 1); g.dot([r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b)], 3, "#f0abfc"); } }
    if (P.sun) { const a = 0.6 + rot, p = [0.66 * Math.cos(a), 0.66 * Math.sin(a), 0]; g.ball(p, 0.03, "#facc15"); g.text(V.add(p, [0, 0, 0.12]), "Sun (8 kpc)", "#fde68a", 10); }
  },
  read() { return `disc ~30 kpc across · ~10¹¹ stars · total mass ~10¹² M☉<br><small>pink dots: globular clusters in the halo</small>`; }
});

R({
  id: "rotcurve", cat: "gal", ch: [21, 22], title: "Rotation curves and dark matter",
  what: "If most of a galaxy's mass were in the stars we see, orbital speeds would fall off at large radius, like the planets round the Sun. Instead, rotation curves of spiral galaxies stay flat far beyond the visible disc. The mass inside radius r keeps growing as M ∝ r: evidence for a dark-matter halo.",
  params: [{ k: "dm", l: "Include a dark-matter halo", bool: true, v: true }],
  look: ["Watch the outer stars: with no halo they lag far behind the inner ones.", "21 cm radio emission from hydrogen lets us measure speeds well beyond the stars.", "For a flat curve, M(r) = v²r/G."],
  eq: ["v(r) = \\sqrt{\\frac{GM(r)}{r}}", "v = \\text{const} \\Rightarrow M(r) \\propto r"],
  view: { yaw: 0, pitch: 1.05, zoom: 1 },
  draw(g, P, t) {
    const vr = r => { const vd = Math.sqrt(1 - Math.exp(-r / 0.25) * (1 + r / 0.25)) / Math.sqrt(r / 0.25 + 0.05) * 1.2; const vh = P.dm ? Math.sqrt(Math.max(0, 1 - Math.atan(r / 0.3) * 0.3 / r)) * 0.95 : 0; return Math.sqrt(vd * vd + vh * vh); };
    for (let i = 0; i < 400; i++) { const r = 0.05 + 1.35 * Math.sqrt(rnd(i)), a0 = TAU * rnd(i + 1000), w = vr(r) / r * 0.6; const a = a0 + w * t; g.dot([r * Math.cos(a), r * Math.sin(a), 0], 1.8, r < 0.4 ? "#fde68a" : "#bfdbfe", 0.85); }
    for (let k = 0; k < 6; k++) { const r = 0.2 + k * 0.24, a = vr(r) / r * 0.6 * t; g.ball([r * Math.cos(a), r * Math.sin(a), 0], 0.03, "#f472b6"); }
    if (P.dm) g.disc([0, 0, -0.01], [0, 0, 1], 1.5, "rgba(167,139,250,.12)", 1, 48);
  },
  read(P) { const vr = r => { const vd = Math.sqrt(1 - Math.exp(-r / 0.25) * (1 + r / 0.25)) / Math.sqrt(r / 0.25 + 0.05) * 1.2; const vh = P.dm ? Math.sqrt(Math.max(0, 1 - Math.atan(r / 0.3) * 0.3 / r)) * 0.95 : 0; return Math.sqrt(vd * vd + vh * vh); };
    const pts = H.range(41, i => [i / 40, Math.min(1, vr(0.02 + 1.4 * i / 40) * 0.7)]); return (P.dm ? "with a halo: the curve stays <b>flat</b>" : "stars only: the curve <b>falls</b> like Kepler") + H.curve(pts, 0.6, { label: "orbital speed v(r)", col: "#f472b6" }); }
});

R({
  id: "lensing", cat: "gal", ch: [22], title: "Gravitational lensing",
  what: "Mass bends light. A galaxy or cluster between us and a distant source acts as a lens: the source appears as two images, or as an Einstein ring if it is exactly behind. The size of the ring measures the lens mass, dark matter included.",
  params: [{ k: "b", l: "Source offset β (units of θ_E)", min: 0, max: 2, step: 0.02, v: 0.4 }],
  look: ["At β = 0 the images merge into a full Einstein ring.", "The images are stretched along the ring into arcs, and the total brightness is magnified.", "The deflection angle is 4GM/c²b: twice the Newtonian value."],
  eq: ["\\theta_E = \\sqrt{\\frac{4GM}{c^2}\\frac{D_{LS}}{D_L D_S}}", "\\theta_\\pm = \\tfrac12\\left(\\beta \\pm \\sqrt{\\beta^2 + 4\\theta_E^2}\\right)", "\\alpha = \\frac{4GM}{c^2 b}"],
  view: { yaw: 0, pitch: 0, zoom: 1 }, anim: false,
  draw(g, P) {
    const k = 0.7, b = P.b, rs = 0.12;
    g.ring([0, 0, 0], [0, 1, 0], k, "rgba(148,163,184,.35)", 1, 1, 72, [4, 4]); glow(g, [0, 0.1, 0], 0.08, "#fde68a"); g.text([0, 0, -0.18], "lens galaxy", "#fde68a", 9);
    g.ring([b * k, 0.1, 0], [0, 1, 0], rs * k, "rgba(96,165,250,.6)", 1, 1, 30, [2, 3]); g.text([b * k, 0, rs * k + 0.12], "true source position", "#93c5fd", 9);
    // map the source disc through the lens equation: image points satisfy beta = theta - 1/theta (theta_E = 1)
    for (let i = 0; i < 90; i++) for (let j = 0; j < 40; j++) { const th = 0.1 + 2.4 * i / 89, ph = TAU * j / 40, x = th * Math.cos(ph), y = th * Math.sin(ph), bx = x - x / (th * th), by = y - y / (th * th);
      if (Math.hypot(bx - b, by) < rs) g.dot([x * k, -0.05, y * k], 2.6, "#60a5fa"); }
  },
  read(P) { const tp = (P.b + Math.sqrt(P.b * P.b + 4)) / 2, tm = (P.b - Math.sqrt(P.b * P.b + 4)) / 2, mu = (u => (u * u + 2) / (u * Math.sqrt(u * u + 4)))(Math.max(0.01, P.b)); return P.b < 0.05 ? "source directly behind: an <b>Einstein ring</b>" : `two images at <b>${tp.toFixed(2)}</b> and <b>${tm.toFixed(2)}</b> θ<sub>E</sub> · total magnification <b>${mu.toFixed(2)}×</b>`; }
});

R({
  id: "agn", cat: "gal", ch: [23], title: "Unified model of active galaxies",
  what: "Most active galaxies are thought to be the same kind of object seen from different angles: a supermassive black hole with a hot accretion disc, fast-moving broad-line clouds close in, a dusty torus further out, slower narrow-line clouds, and sometimes a pair of relativistic jets.",
  params: [{ k: "v", l: "Our viewing angle from the jet (°)", min: 0, max: 90, step: 1, v: 45 }, { k: "jet", l: "Radio-loud (with jets)", bool: true, v: true }],
  look: ["Looking past the torus we see the disc and broad lines (type 1); through the torus they are hidden (type 2).", "Looking straight down a jet, beaming makes it look bright and highly variable: a blazar.", "Polarised (reflected) broad lines in some type 2 Seyferts support the model."],
  eq: ["L_{Edd} \\approx 1.3\\times10^{31}\\frac{M}{M_\\odot}\\ \\text{W}", "\\dot M = \\frac{L}{\\eta c^2}"],
  view: { yaw: 0.5, pitch: 0.3, zoom: 1 },
  draw(g, P, t) {
    const torus = (R, r) => g.surf((u, v) => [(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)], 0, TAU, 36, 0, TAU, 14, (u, v) => `hsl(25,40%,${18 + 12 * Math.sin(v)}%)`, 0.85);
    torus(0.8, 0.3);
    for (let i = 5; i >= 1; i--) g.disc([0, 0, 0], [0, 0, 1], 0.06 + 0.07 * i, `hsl(${40 + 30 * i},95%,${85 - 8 * i}%)`, 0.7);
    g.ball([0, 0, 0], 0.05, "#000");
    for (let i = 0; i < 30; i++) { const r = 0.4 + 0.08 * rnd(i), a = TAU * rnd(i + 3) + t * 0.6, b = (rnd(i + 5) - 0.5) * 1.2; g.dot([r * Math.cos(a) * Math.cos(b), r * Math.sin(a) * Math.cos(b), r * Math.sin(b)], 2.5, "#fca5a5"); }
    for (let i = 0; i < 20; i++) { const r = 1.3 + 0.2 * rnd(i + 40), a = TAU * rnd(i + 41), z = (rnd(i + 42) - 0.5) * 1.6 + Math.sign(rnd(i + 43) - 0.5) * 0.6; g.dot([r * 0.5 * Math.cos(a), r * 0.5 * Math.sin(a), z], 2.5, "#a5b4fc", 0.8); }
    if (P.jet) for (const s of [1, -1]) { g.seg([0, 0, 0.05 * s], [0, 0, 1.45 * s], "rgba(96,165,250,.8)", 4); for (let k = 0; k < 4; k++) { const z = ((t * 0.6 + k / 4) % 1) * 1.4 * s; g.dot([0, 0, z], 4, "#dbeafe"); } }
    const v = P.v * Math.PI / 180, o = [Math.sin(v), 0, Math.cos(v)]; g.arrow(V.mul(o, 2.0), V.mul(o, 1.55), "#facc15", 2.5); g.text(V.mul(o, 2.15), "observer", "#fde68a", 10);
  },
  read(P) { const a = P.v; const type = a < 10 ? (P.jet ? "blazar (BL Lac / FSRQ)" : "type 1, pole-on") : a < 45 ? (P.jet ? "radio-loud quasar / broad-line radio galaxy" : "Seyfert 1 / radio-quiet quasar") : (P.jet ? "narrow-line radio galaxy" : "Seyfert 2"); return `seen at ${a}° → <b>${type}</b>`; }
});

R({
  id: "superluminal", cat: "gal", ch: [23], title: "Superluminal motion",
  what: "A blob in a jet moving close to the speed of light, nearly towards us, can appear to cross the sky faster than light. Light from later positions has less far to travel, so the time between our observations is squashed, and the apparent sideways speed can exceed c.",
  params: [{ k: "b", l: "Blob speed β", min: 0.5, max: 0.995, step: 0.005, v: 0.98 }, { k: "th", l: "Angle to line of sight θ (°)", min: 2, max: 90, step: 1, v: 15 }],
  look: ["Nothing really moves faster than light: it is a light-travel-time effect.", "The largest apparent speed for a given β is βγ, at cos θ = β.", "M87's jet and quasar 3C 273 both show apparent speeds of several c."],
  eq: ["\\beta_{app} = \\frac{\\beta\\sin\\theta}{1 - \\beta\\cos\\theta}", "\\beta_{app,max} = \\beta\\gamma"],
  view: { yaw: 0, pitch: 0, zoom: 1 },
  draw(g, P, t) {
    const th = P.th * Math.PI / 180, d = [Math.sin(th), 0, -Math.cos(th)], s = (t * 0.3) % 1.2;
    g.ball([0, 0, 0.9], 0.07, "#fde68a"); g.text([0.15, 0, 1.0], "core", "#fde68a", 10);
    g.seg([0, 0, 0.9], V.add([0, 0, 0.9], V.mul(d, 1.8)), "rgba(96,165,250,.6)", 2);
    g.ball(V.add([0, 0, 0.9], V.mul(d, 1.5 * s)), 0.05, "#93c5fd");
    g.arrow([0, 0, -0.7], [0, 0, -1.05], "#94a3b8", 2); g.text([0.25, 0, -1.0], "to Earth", "#94a3b8", 10);
    const ba = P.b * Math.sin(th) / (1 - P.b * Math.cos(th)); g.seg([-1.4, 0, -0.6], [-1.4 + Math.min(2.8, 0.35 * ba), 0, -0.6], "#f472b6", 4); g.text([-1.0, 0, -0.45], "apparent speed (bar: 1c = 0.35)", "#f9a8d4", 9);
  },
  read(P) { const th = P.th * Math.PI / 180, ba = P.b * Math.sin(th) / (1 - P.b * Math.cos(th)), gm = 1 / Math.sqrt(1 - P.b * P.b); return `apparent speed <b>${ba.toFixed(2)} c</b>${ba > 1 ? " (superluminal)" : ""}<br><small>maximum for this β: βγ = ${(P.b * gm).toFixed(2)} c at θ = ${(Math.acos(P.b) * 57.3).toFixed(0)}°</small>`; }
});

// ================================================================== COSMOLOGY
R({
  id: "hubble", cat: "cosmo", ch: [22, 24], title: "Expansion and Hubble's law",
  what: "In an expanding universe every distance grows in proportion to the scale factor a(t). Seen from any galaxy, the others recede with speeds proportional to their distance, v = H₀d. No galaxy is at the centre.",
  params: [{ k: "c", l: "Watch from galaxy", opts: [["0", "the middle one"], ["1", "one near the edge"]], v: "0" }, { k: "arrows", l: "Show velocity arrows", bool: true, v: true }],
  look: ["The pattern of galaxies keeps its shape; only the scale changes.", "Switch the viewpoint: the law v ∝ d looks the same from every galaxy.", "Redshift here is the stretching of light by expansion: 1 + z = a(now)/a(then)."],
  eq: ["v = H_0 d", "1 + z = \\frac{1}{a}", "t_H = \\frac{1}{H_0} \\approx 14\\ \\text{Gyr}"],
  view: { yaw: 0, pitch: 1.4, zoom: 1 },
  draw(g, P, t) {
    const a = 0.55 + 0.45 * ((t * 0.12) % 1), G = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) G.push([i * 0.42 + 0.08 * (rnd(i * 7 + j) - 0.5), j * 0.42 + 0.08 * (rnd(i * 3 + j + 100) - 0.5)]);
    const o = P.c === "0" ? G[24] : G[8];
    for (const p of G) { const q = [(p[0] - o[0]) * a, (p[1] - o[1]) * a, 0]; g.dot(q, 3.5, p === o ? "#facc15" : "#bfdbfe"); if (P.arrows && p !== o) g.arrow(q, V.add(q, V.mul(q, 0.25)), "rgba(248,113,113,.7)", 1.3); }
    g.text([0, 0, 0.12], "you", "#fde68a", 10);
  },
  read(P, t) { const a = 0.55 + 0.45 * ((t * 0.12) % 1); return `scale factor a = <b>${a.toFixed(2)}</b> (1 = today)<br>light emitted now arrives redshifted by z = ${(1 / a - 1).toFixed(2)} relative to a = 1<br><small>red arrows ∝ distance: Hubble's law</small>`; }
});

R({
  id: "friedmann", cat: "cosmo", ch: [24], title: "How the scale factor grows",
  what: "The Friedmann equation links the expansion rate to what the Universe contains. A matter-only flat universe grows as a ∝ t^(2/3); more matter makes it slow down and possibly recollapse; dark energy makes the expansion speed up, as observed.",
  params: [{ k: "m", l: "Ω_m (matter)", min: 0.05, max: 2, step: 0.01, v: 0.31 }, { k: "l", l: "Ω_Λ (dark energy)", min: 0, max: 1.2, step: 0.01, v: 0.69 }],
  look: ["All curves pass through a = 1 today with the same slope H₀.", "Ω_m + Ω_Λ = 1 is a flat universe.", "Our Universe (0.31, 0.69) decelerated until about 6 Gyr ago, then started accelerating."],
  eq: ["\\left(\\frac{\\dot a}{a}\\right)^2 = H_0^2\\left(\\frac{\\Omega_m}{a^3} + \\Omega_\\Lambda + \\frac{1-\\Omega_m-\\Omega_\\Lambda}{a^2}\\right)", "a \\propto t^{2/3}\\ \\text{(matter only)}"],
  view: { yaw: 0, pitch: 0, zoom: 1 }, anim: false,
  draw(g, P) {
    const C = chart(g, { xl: "time from today (Gyr) →", zl: "scale factor a" });
    const run = (om, ol, col, w) => { const H0 = 1 / 14, E = a => om / (a * a * a) + ol + (1 - om - ol) / (a * a); const pts = [];
      for (const dir of [-1, 1]) { let a = 1, tt = 0; const seg = []; for (let i = 0; i < 4000; i++) { const e = E(a); if (e <= 0 || a < 0.01 || a > 3) break; const da = a * H0 * Math.sqrt(e) * 0.02 * dir; a += da; tt += 0.02 * dir; seg.push([tt, a]); } if (dir < 0) pts.push(...seg.reverse()); pts.push([0, 1]); if (dir > 0) pts.push(...seg); }
      const XY = pts.filter(p => p[0] > -20 && p[0] < 20).map(([tt, a]) => [C.X((tt + 20) / 40), 0, C.Z(Math.min(1, a / 3))]); g.line(XY, col, w); return pts; };
    run(1, 0, "rgba(148,163,184,.6)", 1); run(0.31, 0.69, "rgba(250,204,21,.5)", 1); const pts = run(P.m, P.l, "#f472b6", 2.5);
    g.dot([C.X(0.5), 0, C.Z(1 / 3)], 5, "#fff"); g.text([C.X(0.5) + 0.15, 0, C.Z(1 / 3) - 0.08], "today", "#e2e8f0", 9);
    g.text([C.X(0.08), 0, C.Z(0.92)], "grey: matter only · gold: our Universe", "#94a3b8", 9);
  },
  read(P) { const ok = 1 - P.m - P.l, q0 = P.m / 2 - P.l; let age = 0; { let a = 1, tt = 0; const E = a => P.m / a ** 3 + P.l + ok / a ** 2; for (let i = 0; i < 20000 && a > 0.001; i++) { const e = E(a); if (e <= 0) break; a -= a * Math.sqrt(e) / 14 * 0.005; tt += 0.005; } age = tt; }
    return `${Math.abs(ok) < 0.01 ? "flat" : ok > 0 ? "open (negative curvature)" : "closed (positive curvature)"} · deceleration q₀ = <b>${q0.toFixed(2)}</b> ${q0 < 0 ? "(accelerating)" : "(decelerating)"}<br>age ≈ <b>${age.toFixed(1)} Gyr</b> for H₀ = 70`; }
});

R({
  id: "cmb", cat: "cosmo", ch: [24], title: "The cosmic microwave background",
  what: "About 380 000 years after the Big Bang the Universe cooled to about 3000 K, electrons joined nuclei and the Universe became transparent. The light released then fills space today, stretched by a factor of about 1100 into microwaves at 2.725 K. Tiny hot and cold spots (1 part in 10⁵) are the seeds of galaxies.",
  params: [{ k: "z", l: "Redshift z", min: 0, max: 1100, step: 1, v: 1090 }, { k: "boost", l: "Exaggerate the spots", bool: true, v: true }],
  look: ["We sit at the centre of our own 'surface of last scattering'.", "T ∝ 1/a = 1 + z, so the CMB was hotter in the past.", "The spot sizes (about 1°) show the Universe is spatially flat."],
  eq: ["T(z) = T_0(1+z)", "T_0 = 2.725\\ \\text{K}", "\\frac{\\Delta T}{T} \\sim 10^{-5}"],
  view: { yaw: 0.5, pitch: 0.4, zoom: 1 },
  draw(g, P, t) {
    const amp = P.boost ? 1 : 0.15, T = 2.725 * (1 + P.z), hue = T > 2000 ? 20 : T > 300 ? 0 : 230;
    g.surf((th, ph) => [1.1 * Math.sin(th) * Math.cos(ph + t * 0.05), 1.1 * Math.sin(th) * Math.sin(ph + t * 0.05), 1.1 * Math.cos(th)], 0, Math.PI, 26, 0, TAU, 40,
      (th, ph) => { const n = Math.sin(th * 7.3 + ph * 3.1) * Math.cos(ph * 5.2 - th * 2.7) + 0.6 * Math.sin(th * 13 + ph * 11); const k = 0.5 + 0.5 * n * amp; return `hsl(${210 - 190 * k},85%,${35 + 25 * k}%)`; }, 0.55);
    g.ball([0, 0, 0], 0.05, "#facc15"); g.text([0, 0, 0.14], "us", "#fde68a", 10);
    for (let k = 0; k < 6; k++) { const a = TAU * k / 6, d = [Math.cos(a), Math.sin(a), 0.3 * Math.sin(2 * a)]; const f = (t * 0.25 + k / 6) % 1; g.dot(V.mul(V.norm(d), 1.1 * (1 - f)), 3, "#fde68a"); }
  },
  read(P) { const T = 2.725 * (1 + P.z); return `z = ${P.z}: radiation temperature <b>${T.toFixed(T < 100 ? 2 : 0)} K</b>, peak λ = <b>${(2.898e-3 / T * 1e6).toFixed(T < 100 ? 0 : 2)} μm</b>`; }
});
