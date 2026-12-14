// Tides & Roche, Planets & scale, Comets & asteroids.
const V = H.V, TAU = Math.PI * 2, SUN = "#fbbf24";
const sun = (g, r = 0.12, c = [0, 0, 0]) => { g.ball(c, r, SUN); g.ball(c, r * 1.7, SUN, 0.1); };
const kepE = (M, e) => { let E = e < 0.8 ? M : Math.PI; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; };
const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mix = (a, b, f) => a.map((x, i) => Math.round(x + (b[i] - x) * f));
// planet facts (NASA planetary fact sheet values)
const PL = {
  mercury: { n: "Mercury", a: 0.387, e: 0.206, P: 0.241, R: 2440, M: 0.0553, rho: 5427, day: "59 d", T: "−170 to 430 °C", moons: 0, tilt: 0.03, cols: ["#8f8a86", "#a29d98", "#7d7874"] },
  venus: { n: "Venus", a: 0.723, e: 0.007, P: 0.615, R: 6052, M: 0.815, rho: 5243, day: "−243 d", T: "464 °C", moons: 0, tilt: 177.4, cols: ["#e9d8a6", "#e3cc8f", "#d9bf7c"] },
  earth: { n: "Earth", a: 1.0, e: 0.017, P: 1.0, R: 6371, M: 1, rho: 5514, day: "23.9 h", T: "15 °C", moons: 1, tilt: 23.4, cols: ["#2b6cb0", "#2f855a", "#3182ce", "#e2e8f0"] },
  mars: { n: "Mars", a: 1.524, e: 0.094, P: 1.881, R: 3390, M: 0.107, rho: 3934, day: "24.6 h", T: "−65 °C", moons: 2, tilt: 25.2, cols: ["#c2410c", "#b45309", "#9a3412"] },
  jupiter: { n: "Jupiter", a: 5.203, e: 0.049, P: 11.86, R: 69911, M: 317.8, rho: 1326, day: "9.9 h", T: "−110 °C (1 bar)", moons: 95, tilt: 3.1, cols: ["#e7d3b0", "#c08a5a", "#f1e4c8", "#a8724a", "#e9dcc4"] },
  saturn: { n: "Saturn", a: 9.537, e: 0.057, P: 29.46, R: 58232, M: 95.2, rho: 687, day: "10.7 h", T: "−140 °C (1 bar)", moons: 146, tilt: 26.7, cols: ["#e9d8a6", "#d6bf86", "#efe2bd", "#c9ad73"], ring: true },
  uranus: { n: "Uranus", a: 19.19, e: 0.046, P: 84.0, R: 25362, M: 14.5, rho: 1270, day: "−17.2 h", T: "−195 °C (1 bar)", moons: 28, tilt: 97.8, cols: ["#a5f3fc", "#99e6ee", "#b4f5fc"], ring: "thin" },
  neptune: { n: "Neptune", a: 30.07, e: 0.010, P: 164.8, R: 24622, M: 17.1, rho: 1638, day: "16.1 h", T: "−200 °C (1 bar)", moons: 16, tilt: 28.3, cols: ["#3b82f6", "#2563eb", "#60a5fa"] },
  pluto: { n: "Pluto", a: 39.48, e: 0.244, P: 247.9, R: 1188, M: 0.0022, rho: 1854, day: "−6.4 d", T: "−225 °C", moons: 5, tilt: 122.5, cols: ["#d6c7b0", "#b9a68a", "#efe6d8"] }
};
const ORDER = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
// draw a banded planet of radius r at c with spin axis ax, rotated by phase ph
const planet = (g, key, c, r, ax, ph, n = 12) => {
  const p = PL[key], cols = p.cols.map(hex), u = V.perp(ax), w = V.cross(ax, u);
  g.surf((th, lo) => { const d = V.add(V.mul(ax, Math.cos(th)), V.add(V.mul(u, Math.sin(th) * Math.cos(lo + ph)), V.mul(w, Math.sin(th) * Math.sin(lo + ph)))); return V.add(c, V.mul(d, r)); }, 0, Math.PI, n, 0, TAU, n * 2,
    (th, lo) => { if (key === "earth") { const land = Math.sin(lo * 3 + 1.3) * Math.cos(th * 4) > 0.25; return th < 0.35 || th > 2.8 ? cols[3] : land ? cols[1] : cols[0]; }
      const b = Math.floor((th / Math.PI) * (p.cols.length * 3)) % cols.length; return cols[b]; }, 1);
};
const fmt = x => x >= 100 ? Math.round(x).toLocaleString() : x >= 1 ? x.toFixed(2) : x.toPrecision(2);

// ================================================================== TIDES
R({
  id: "tideforce", cat: "tides", ch: [4], title: "Tidal forces and the two bulges",
  what: "The Moon pulls harder on Earth's near side than on its centre, and harder on the centre than on the far side. Subtracting the pull on the centre leaves a stretching (tidal) force: outwards on both the near and far sides, inwards round the middle. The oceans form two bulges.",
  params: [{ k: "sun", l: "Add the Sun", bool: true, v: false }, { k: "ang", l: "Sun–Earth–Moon angle", min: 0, max: 180, step: 1, v: 0, u: "°" }, { k: "ex", l: "Bulge exaggeration", min: 0, max: 1, step: 0.05, v: 0.6 }],
  look: ["The tidal force falls as $1/d^3$, so the Moon (closer) wins over the Sun (far more massive) by about 2.2 times.", "Two bulges means two high tides a day as Earth turns under them.", "Sun and Moon in line (0° or 180°) give spring tides; at 90° they partly cancel: neap tides."],
  eq: ["F_\\text{tide} \\approx \\frac{2GMm\\,R}{d^3}", "\\frac{F_\\text{Moon}}{F_\\text{Sun}} = \\frac{M_\\text{M}}{M_\\odot}\\left(\\frac{d_\\odot}{d_\\text{M}}\\right)^3 \\approx 2.2"],
  view: { yaw: 0, pitch: 1.2, zoom: 1.1 },
  draw(g, P, t) {
    const R0 = 0.5, k = P.ex * 0.35, ang = P.ang * Math.PI / 180, sk = 0.46;
    const md = [1.45, 0, 0];
    g.ball(md, 0.13, "#cbd5e1"); g.text([1.45, 0, 0.22], "Moon", "#e2e8f0", 11);
    const sdir = [Math.cos(ang), Math.sin(ang), 0];
    if (P.sun) { const sp = V.mul(sdir, -1.55); sun(g, 0.14, sp); g.text(V.add(sp, [0, 0, 0.25]), "to Sun", "#fde68a", 11); }
    // ocean shell: r(θ) = R(1 + k P2(cos θ)) for each body
    const pts = [];
    for (let i = 0; i <= 120; i++) { const th = TAU * i / 120, c1 = Math.cos(th), c2 = Math.cos(th - ang - Math.PI);
      const s = 1 + k * (1.5 * c1 * c1 - 0.5) + (P.sun ? k * sk * (1.5 * c2 * c2 - 0.5) : 0); pts.push([R0 * s * Math.cos(th), R0 * s * Math.sin(th), 0]); }
    g.poly(pts, "#3b82f6", 0.35, "#60a5fa", 1.5);
    g.sphere([0, 0, 0], R0 * 0.92, th => "#2f855a", 1, 8);
    for (let i = 0; i < 12; i++) { const th = TAU * i / 12, p = [R0 * Math.cos(th), R0 * Math.sin(th), 0];
      let f = [2 * Math.cos(th), -Math.sin(th), 0];
      if (P.sun) { const c = Math.cos(th - ang), s2 = Math.sin(th - ang), fs = [2 * c, -s2]; const fx = fs[0] * Math.cos(ang) - fs[1] * Math.sin(ang), fy = fs[0] * Math.sin(ang) + fs[1] * Math.cos(ang); f = [f[0] + sk * fx, f[1] + sk * fy, 0]; }
      g.arrow(p, V.add(p, V.mul(f, 0.13)), "#f472b6", 2); }
  },
  read(P) { const a = P.ang * Math.PI / 180, amp = P.sun ? Math.sqrt(1 + 0.46 * 0.46 + 2 * 0.46 * Math.cos(2 * a)) : 1;
    return `tidal range ≈ <b>${amp.toFixed(2)}</b> × Moon alone${P.sun ? (P.ang < 15 || P.ang > 165 ? " · <b>spring tide</b>" : Math.abs(P.ang - 90) < 15 ? " · <b>neap tide</b>" : "") : ""}<br><small>pink arrows: tidal force (pull minus pull on Earth's centre)</small>`; }
});

R({
  id: "locking", cat: "tides", ch: [4], title: "Tidal locking and orbital migration",
  what: "A spinning moon (or planet) drags its tidal bulge ahead of the line to the other body. The pull on the offset bulge makes a torque that slows the spin until the spin period equals the orbital period: the body becomes tidally locked, always showing the same face.",
  params: [{ k: "w0", l: "Starting spin ÷ orbital rate", min: 1, max: 6, step: 0.1, v: 4, reset: true }, { k: "fast", l: "Fast-forward despinning", bool: true, v: true }],
  look: ["While the moon spins faster than it orbits, the bulge points ahead of the planet and is pulled back: spin-down.", "Angular momentum lost from the spin goes into the orbit; for Earth and Moon the Moon recedes about 3.8 cm per year.", "Once locked, the bulge points straight at the planet and the torque vanishes. The white mark shows the face that ends up facing the planet."],
  eq: ["\\tau \\propto \\frac{Gm^2R^5}{d^6}", "\\omega_\\text{spin} \\to n_\\text{orbit}"],
  view: { yaw: 0, pitch: 1.35, zoom: 1 },
  draw(g, P, t, S) {
    const d = 1.05, n = 0.6;
    if (S.w == null) { S.w = P.w0; S.ph = 0; }
    const dt = g.dt || 0; S.w += (1 - S.w) * dt * (P.fast ? 0.25 : 0.04); S.ph += S.w * n * dt;
    const th = n * t, mc = [d * Math.cos(th), d * Math.sin(th), 0];
    g.ball([0, 0, 0], 0.32, "#60a5fa"); g.text([0, 0, 0.42], "planet", "#93c5fd", 11);
    g.ring([0, 0, 0], [0, 0, 1], d, "rgba(255,255,255,.12)", 1, 1, 90, [3, 4]);
    const lag = Math.atan(0.7 * (S.w - 1)) * 0.5, toP = th + Math.PI, bul = toP + lag;
    const pts = []; for (let i = 0; i <= 60; i++) { const a = TAU * i / 60, c = Math.cos(a - bul), r = 0.14 * (1 + 0.32 * (1.5 * c * c - 0.5)); pts.push(V.add(mc, [r * Math.cos(a), r * Math.sin(a), 0])); }
    g.poly(pts, "#cbd5e1", 0.95, "#e2e8f0", 1);
    const mk = th + Math.PI + (S.ph - n * t); g.dot(V.add(mc, [0.13 * Math.cos(mk), 0.13 * Math.sin(mk), 0.01]), 4, "#fb7185");
    g.seg(mc, V.add(mc, [0.3 * Math.cos(bul), 0.3 * Math.sin(bul), 0]), "#facc15", 1.5, 0.9, [3, 3]);
    g.seg(mc, [0, 0, 0], "rgba(255,255,255,.2)", 1);
  },
  read(P, t, S) { const w = S.w || P.w0; return `spin ÷ orbit = <b>${w.toFixed(2)}</b>${w < 1.02 ? " · <b>locked</b>" : ""}<br>bulge lead angle ≈ ${(Math.atan(0.7 * (w - 1)) * 0.5 * 180 / Math.PI).toFixed(0)}°<br><small>yellow: bulge axis · red dot: a marked point on the surface</small>`; }
});

R({
  id: "roche", cat: "tides", ch: [4, 6], title: "Roche limit: a moon torn into a ring",
  what: "A fluid moon held together only by its own gravity is stretched more and more as it nears a planet. Inside the Roche limit the planet's tidal force beats the moon's self-gravity and the moon is pulled apart; the debris spreads round the orbit into a ring.",
  params: [{ k: "d", l: "Distance ÷ Roche limit", min: 0.6, max: 2.5, step: 0.01, v: 1.6, reset: true }, { k: "rho", l: "Planet density ÷ moon density", min: 0.3, max: 3, step: 0.05, v: 1 }],
  look: ["The moon becomes egg-shaped well before the limit, pointing at the planet.", "Denser moons survive closer in: $d \\propto (\\rho_p/\\rho_m)^{1/3}$.", "Saturn's main rings lie inside its Roche limit for ice; its large moons lie outside."],
  eq: ["d_\\text{fluid} = 2.44R\\left(\\frac{\\rho_p}{\\rho_m}\\right)^{1/3}", "d_\\text{rigid} = 1.26R\\left(\\frac{\\rho_p}{\\rho_m}\\right)^{1/3}"],
  view: { yaw: 0, pitch: 1.0, zoom: 1 },
  draw(g, P, t, S) {
    const Rp = 0.3, dR = 2.44 * Rp * Math.cbrt(P.rho) * 0.42, d = Math.min(1.5, dR * P.d), n = 0.9 / Math.pow(d / 0.6, 1.5), th = n * t;
    planet(g, "saturn", [0, 0, 0], Rp, [0, 0, 1], t * 0.6, 10);
    g.ring([0, 0, 0], [0, 0, 1], dR, "#fb7185", 1.5, 0.8, 90, [5, 4]); g.text([dR * 0.71, -dR * 0.71, 0.05], "Roche limit", "#fda4af", 10);
    if (P.d >= 1) { const s = Math.min(0.6, 0.18 / Math.pow(P.d, 3)), mc = [d * Math.cos(th), d * Math.sin(th), 0], ax = [Math.cos(th), Math.sin(th), 0];
      g.surf((u, v) => { const x = Math.sin(u) * Math.cos(v), y = Math.sin(u) * Math.sin(v), z = Math.cos(u); const r = 0.09; const st = [x * (1 + s), y / Math.sqrt(1 + s), z / Math.sqrt(1 + s)]; return V.add(mc, V.add(V.mul(ax, st[0] * r), V.add(V.mul([-ax[1], ax[0], 0], st[1] * r), [0, 0, st[2] * r]))); }, 0, Math.PI, 8, 0, TAU, 14, () => "#cbd5e1", 1);
      S.n = null; }
    else { if (!S.n) { S.n = H.range(260, i => ({ a: d * (1 + (Math.random() - 0.5) * 0.08), ph: th + (Math.random() - 0.5) * 0.2, z: (Math.random() - 0.5) * 0.02 })); S.t0 = t; }
      for (const p of S.n) { const w = 0.9 / Math.pow(p.a / 0.6, 1.5), a = p.ph + w * (t - S.t0); g.dot([p.a * Math.cos(a), p.a * Math.sin(a), p.z], 1.8, "#e2e8f0", 0.85); } }
  },
  read(P) { const k = 2.44 * Math.cbrt(P.rho); return `fluid Roche limit = <b>${k.toFixed(2)}</b> planet radii<br>moon at ${P.d.toFixed(2)} × limit: <b>${P.d >= 1 ? "survives (stretched)" : "torn apart → ring"}</b>`; }
});

// ================================================================== PLANETS & SCALE
R({
  id: "scale", cat: "solar", ch: [1, 6], title: "Scale of the Solar System",
  what: "The planets on their real relative orbits, moving at their real relative speeds. The inner planets crowd close to the Sun while the giants are spread far apart. Switch between a true scale and a squashed (square-root) scale to see everything at once.",
  params: [{ k: "sc", l: "Distance scale", opts: [["sqrt", "Square-root (all planets)"], ["lin", "True (inner planets)"], ["lin2", "True (all planets)"]], v: "sqrt" }, { k: "lab", l: "Labels", bool: true, v: true }, { k: "yr", l: "Years per second", min: 0.05, max: 10, step: 0.05, v: 0.5 }],
  look: ["Kepler's third law: Neptune takes 165 years to orbit while Mercury takes 88 days.", "On a true scale the four inner planets fit inside 1.5 AU; Neptune is 30 AU out.", "Mercury's orbit is noticeably eccentric; Pluto's (not shown) even more so."],
  eq: ["P^2 = a^3\\ \\ (P\\text{ in years}, a\\text{ in AU})"],
  view: { yaw: 0, pitch: 1.05, zoom: 1 },
  draw(g, P, t, S) {
    S.y = (S.y || 0) + (g.dt || 0) * P.yr;
    const keys = P.sc === "lin" ? ORDER.slice(0, 5) : ORDER, max = P.sc === "lin" ? 1.6 : P.sc === "lin2" ? 30.1 : Math.sqrt(30.1), sc = 1.55 / max;
    const map = a => (P.sc === "sqrt" ? Math.sqrt(a) : a) * sc;
    sun(g, P.sc === "lin" ? 0.06 : 0.07);
    for (const k of keys) { const p = PL[k], a = map(p.a); if (a > 1.7) continue;
      g.ring([0, 0, 0], [0, 0, 1], a, "rgba(255,255,255,.14)", 1, 1, 90);
      const M = TAU * (S.y / p.P), E = kepE(M % TAU, p.e), x = p.a * (Math.cos(E) - p.e), y = p.a * Math.sqrt(1 - p.e * p.e) * Math.sin(E), r = Math.hypot(x, y), s = map(r) / r;
      const pos = [x * s, y * s, 0]; g.ball(pos, k === "jupiter" || k === "saturn" ? 0.05 : 0.032, p.cols[0]);
      if (P.lab) g.text(V.add(pos, [0, 0, 0.1]), p.n, "#cbd5e1", 10); }
  },
  read(P, t, S) { return `time elapsed: <b>${(S.y || 0).toFixed(1)}</b> years<br><small>${P.sc === "sqrt" ? "distances squashed (√a) so all fit" : "true relative distances"}</small>`; }
});

R({
  id: "tour", cat: "solar", ch: [6], title: "Planet tour",
  what: "Turn each planet and compare its size, tilt, day length, density and moons. Sizes are drawn to scale with each other when you tick 'True relative size'.",
  params: [{ k: "pl", l: "Planet", opts: [...ORDER, "pluto"].map(k => [k, PL[k].n]), v: "earth" }, { k: "true", l: "True relative size", bool: true, v: false }, { k: "axis", l: "Show spin axis", bool: true, v: true }],
  look: ["Venus spins backwards (tilt 177°) and Uranus lies on its side (98°).", "Saturn's density, 687 kg m⁻³, is less than water's.", "Jupiter and Saturn are flattened by their fast spin (days of about 10 hours)."],
  eq: ["\\bar\\rho = \\frac{3M}{4\\pi R^3}", "g = \\frac{GM}{R^2}"],
  view: { yaw: 0.5, pitch: 0.2, zoom: 1 },
  draw(g, P, t) {
    const k = P.pl, p = PL[k], r = P.true ? Math.max(0.03, 0.9 * p.R / 69911) : 0.75, tl = p.tilt * Math.PI / 180, ax = [Math.sin(tl), 0, Math.cos(tl)];
    const sgn = p.day.startsWith("−") ? -1 : 1;
    planet(g, k, [0, 0, 0], r, ax, sgn * t * 0.5, 14);
    if (p.ring) { const u = V.perp(ax), w = V.cross(ax, u); const K = p.ring === "thin" ? [[1.7, 0.4]] : [[1.25, 0.25], [1.55, 0.55], [1.9, 0.45], [2.15, 0.3]];
      for (const [kk, al] of K) { const pts = H.range(91, i => { const a = TAU * i / 90; return V.add(V.mul(u, Math.cos(a) * r * kk), V.mul(w, Math.sin(a) * r * kk)); }); g.line(pts, p.ring === "thin" ? "#94a3b8" : "#e9d8a6", p.ring === "thin" ? 1 : 8 * r, al); } }
    if (P.axis) { g.seg(V.mul(ax, -r * 1.5), V.mul(ax, r * 1.5), "#f472b6", 1.5, 0.8, [4, 3]); g.seg([0, 0, -r * 1.4], [0, 0, r * 1.4], "rgba(255,255,255,.25)", 1, 1, [2, 4]); }
  },
  read(P) { const p = PL[P.pl]; return `<b>${p.n}</b> · radius ${p.R.toLocaleString()} km · mass ${fmt(p.M)} M⊕<br>density ${p.rho} kg m⁻³ · day ${p.day} · year ${fmt(p.P)} yr<br>tilt ${p.tilt}° · ${p.moons} moons · surface ${p.T}`; }
});

R({
  id: "teq", cat: "solar", ch: [6], title: "Equilibrium temperature",
  what: "A planet absorbs sunlight over its cross-section, πR², but radiates heat from its whole surface, 4πR². Balancing the two gives a temperature that depends only on distance from the Sun and albedo, not on the planet's size.",
  params: [{ k: "d", l: "Distance from Sun (AU, log)", min: -0.6, max: 1.6, step: 0.01, v: 0 }, { k: "A", l: "Bond albedo A", min: 0, max: 0.9, step: 0.01, v: 0.3 }],
  look: ["Temperature falls as $1/\\sqrt d$: four times further, half the temperature.", "A brighter (higher albedo) planet reflects more and is colder.", "Real surface temperatures are higher where there is a greenhouse effect: Venus is 737 K, not 230 K."],
  eq: ["T_\\text{eq} = \\left(\\frac{L(1-A)}{16\\pi\\sigma d^2}\\right)^{1/4} = 278.6\\,(1-A)^{1/4}\\left(\\frac{d}{1\\ \\text{AU}}\\right)^{-1/2}\\ \\text{K}"],
  view: { yaw: 0, pitch: 0.25, zoom: 1 },
  draw(g, P, t) {
    const d = Math.pow(10, P.d), T = 278.6 * Math.pow(1 - P.A, 0.25) / Math.sqrt(d), f = Math.max(0, Math.min(1, (T - 30) / 600));
    sun(g, 0.22, [-1.4, 0, 0]);
    const n = Math.max(1, Math.round(9 / d));
    for (let i = 0; i < 9; i++) { const y = (i - 4) * 0.11; g.arrow([-1.1, y, 0], [0.25, y, 0], "rgba(253,224,71," + (i < n ? 0.7 : 0.12) + ")", 1.5); }
    const col = mix([96, 165, 250], [239, 68, 68], f);
    g.sphere([0.6, 0, 0], 0.42, () => col, 1, 12);
    for (let i = 0; i < 10; i++) { const a = TAU * i / 10; g.arrow([0.6 + 0.45 * Math.cos(a), 0.45 * Math.sin(a), 0], [0.6 + 0.65 * Math.cos(a), 0.65 * Math.sin(a), 0], "rgba(248,113,113,.55)", 1.5); }
    g.text([0.6, 0, 0.62], "radiates from 4πR²", "#fca5a5", 10); g.text([-0.4, 0, 0.62], "absorbs over πR²", "#fde68a", 10);
  },
  read(P) { const d = Math.pow(10, P.d), T = 278.6 * Math.pow(1 - P.A, 0.25) / Math.sqrt(d);
    return `d = <b>${d.toFixed(2)}</b> AU · A = ${P.A.toFixed(2)}<br>T<sub>eq</sub> = <b>${T.toFixed(0)} K</b> (${(T - 273).toFixed(0)} °C)<br><small>flux = ${(1361 / (d * d)).toFixed(0)} W m⁻²</small>`; }
});

R({
  id: "disk", cat: "exo", ch: [7], title: "Protoplanetary disk and the snow line",
  what: "The young Sun is surrounded by a disk of gas and dust that is hot near the star and cold far out. Beyond the snow line, about 2.7 AU, water freezes into ice, so solids are more plentiful and giant planet cores grow fast; inside it only rock and metal condense.",
  params: [{ k: "age", l: "Time (Myr)", min: 0, max: 10, step: 0.1, v: 2 }, { k: "snow", l: "Show snow line", bool: true, v: true }],
  look: ["Colours show temperature: white-hot inside, blue-cold outside.", "Rocky planetesimals (brown) form inside the snow line, icy ones (blue) outside.", "The gas disk disperses after about 3–10 Myr, so gas giants must grow their cores and capture gas before then."],
  eq: ["T(r) \\approx 280\\,\\text{K}\\left(\\frac{r}{1\\ \\text{AU}}\\right)^{-1/2}", "r_\\text{snow} \\approx 2.7\\ \\text{AU}"],
  view: { yaw: 0.3, pitch: 0.7, zoom: 1 },
  draw(g, P, t, S) {
    const gas = Math.max(0, 1 - P.age / 8), map = r => Math.sqrt(r / 30) * 1.6;
    sun(g, 0.09);
    for (let i = 0; i < 26; i++) { const r = 0.2 + i * 1.2, T = 280 / Math.sqrt(r), f = Math.min(1, T / 600); g.ring([0, 0, 0], [0, 0, 1], map(r), `rgb(${Math.round(80 + 175 * f)},${Math.round(120 + 100 * f)},${Math.round(255 - 120 * f)})`, 6, 0.25 * gas + 0.03, 72); }
    if (P.snow) { g.ring([0, 0, 0], [0, 0, 1], map(2.7), "#e0f2fe", 2, 0.9, 90, [5, 4]); g.text([map(2.7), 0, 0.1], "snow line", "#e0f2fe", 11); }
    S.p = S.p || H.range(160, i => { const r = Math.pow(Math.random(), 1.6) * 28 + 0.4; return { r, a: Math.random() * TAU }; });
    const grow = Math.min(1, P.age / 6);
    for (const p of S.p) { const a = p.a + t * 0.6 / Math.pow(p.r, 1.5), q = [map(p.r) * Math.cos(a), map(p.r) * Math.sin(a), 0]; g.dot(q, 1.2 + grow * (p.r > 2.7 && p.r < 12 ? 2.4 : 1), p.r > 2.7 ? "#93c5fd" : "#d6a477"); }
  },
  read(P) { return `t = ${P.age.toFixed(1)} Myr · gas remaining ≈ ${Math.round(100 * Math.max(0, 1 - P.age / 8))} %<br><small>Jupiter's core must reach ~10 M⊕ before the gas is gone</small>`; }
});

// ================================================================== COMETS & ASTEROIDS
R({
  id: "comet", cat: "solar", ch: [6], title: "A comet's two tails",
  what: "As a comet nears the Sun its ice sublimates into a coma. Gas ions are swept straight away from the Sun by the fast solar wind (blue ion tail); dust grains, pushed gently by radiation pressure, follow their own curved orbits and lag behind (yellow-white dust tail).",
  params: [{ k: "beta", l: "Dust β (radiation ÷ gravity)", min: 0.02, max: 1.2, step: 0.01, v: 0.3 }, { k: "e", l: "Orbit eccentricity", min: 0.5, max: 0.95, step: 0.01, v: 0.85, reset: true }],
  look: ["The ion tail always points almost directly away from the Sun, even when the comet is moving away: it then travels tail first.", "Bigger β (smaller grains) bends the dust tail further from the orbit; β > 1 grains are blown straight out of the Solar System.", "Tails grow only within a few AU of the Sun, where ice sublimates."],
  eq: ["\\beta = \\frac{F_\\text{rad}}{F_\\text{grav}} = \\frac{3LQ}{16\\pi GMc\\rho s}", "F = \\frac{GM(1-\\beta)m}{r^2}"],
  view: { yaw: 0, pitch: 1.2, zoom: 0.8 },
  draw(g, P, t, S) {
    const e = P.e, a = 1.3, T = 14;
    const pos = M => { const E = kepE(M, e); return [a * Math.cos(E), a * Math.sqrt(1 - e * e) * Math.sin(E), 0]; };
    const sunc = [a * e, 0, 0]; sun(g, 0.08, sunc);
    g.line(H.range(121, i => pos(TAU * i / 120)), "rgba(255,255,255,.15)", 1, 1, [3, 4]);
    const M = TAU * ((t / T) % 1) - 0.45, c = pos(M), rv = V.sub(c, sunc), r = V.len(rv) / 0.3, act = Math.max(0, Math.min(1, 1.8 / (r * r) - 0.1));
    S.d = S.d || [];
    const dt = g.dt || 0, GM = Math.pow(TAU / T, 2) * a * a * a;
    if (act > 0.02 && dt > 0) for (let k = 0; k < 3; k++) { const M2 = M + 0.002, c2 = pos(M2), v = V.mul(V.sub(c2, c), (TAU / T) / 0.002); S.d.push({ x: c.slice(), v: v.map(x => x * (0.98 + Math.random() * 0.04)), age: 0, b: P.beta * (0.6 + Math.random() * 0.8) }); }
    for (const p of S.d) { for (let s = 0; s < 3; s++) { const d = V.sub(p.x, sunc), rr = V.len(d), acc = V.mul(d, -GM * (1 - p.b) / (rr * rr * rr)); p.v = V.add(p.v, V.mul(acc, dt / 3)); p.x = V.add(p.x, V.mul(p.v, dt / 3)); } p.age += dt; }
    S.d = S.d.filter(p => p.age < 2.2 && Math.abs(p.x[0]) < 3 && Math.abs(p.x[1]) < 3); if (S.d.length > 900) S.d.splice(0, S.d.length - 900);
    for (const p of S.d) g.dot(p.x, 1.6, "#fef3c7", Math.max(0, 0.75 - p.age * 0.32));
    if (act > 0.02) { const dir = V.norm(rv), L = 0.25 + 0.9 * act; for (let k = 0; k < 6; k++) g.seg(V.add(c, [0, 0, (k - 2.5) * 0.004]), V.add(c, V.mul(dir, L * (0.8 + 0.05 * k))), "#60a5fa", 1.5, 0.35 * act); g.ball(c, 0.03 + 0.04 * act, "#e0f2fe", 0.35); }
    g.ball(c, 0.025, "#94a3b8");
  },
  read(P, t) { const e = P.e; return `β = ${P.beta.toFixed(2)} ${P.beta >= 1 ? "· grains escape on hyperbolic paths" : P.beta >= 0.5 ? "· grains released from a circular orbit would escape" : "· grains stay bound"}<br><small>blue: ion tail (solar wind) · cream: dust tail (radiation pressure)</small>`; }
});

const KG = [[2.50, "3:1"], [2.82, "5:2"], [2.96, "7:3"], [3.28, "2:1"]];
R({
  id: "kirkwood", cat: "solar", ch: [6], title: "The asteroid belt and Kirkwood gaps",
  what: "Thousands of asteroids orbit between Mars and Jupiter, but almost none have orbital periods in simple ratios with Jupiter's. Repeated kicks at those resonances pump up their eccentricities until they are removed, leaving the Kirkwood gaps.",
  params: [{ k: "hist", l: "Show histogram", bool: true, v: true }, { k: "jup", l: "Show Jupiter", bool: true, v: true }],
  look: ["The gaps at 2.50, 2.82, 2.96 and 3.28 AU match Jupiter's 3:1, 5:2, 7:3 and 2:1 resonances.", "The gaps are in semi-major axis, so they are hard to see in a snapshot: eccentric orbits criss-cross them. The histogram shows them clearly.", "Resonances are also the route that delivers asteroids and meteorites to Earth."],
  eq: ["a = a_J\\left(\\frac{P}{P_J}\\right)^{2/3}", "a_{3:1} = 5.20 \\times (1/3)^{2/3} = 2.50\\ \\text{AU}"],
  view: { yaw: 0, pitch: 1.3, zoom: 1 },
  draw(g, P, t, S) {
    const sc = 0.28;
    if (!S.a) { const L = []; while (L.length < 1100) { const a = 2.1 + Math.random() * 1.25; if (KG.some(([x]) => Math.abs(a - x) < 0.03 + (x === 3.28 ? 0.04 : 0))) continue; if (a > 3.3 && Math.random() < 0.8) continue; L.push({ a, ph: Math.random() * TAU, e: Math.random() * 0.15 }); } S.a = L; }
    sun(g, 0.07);
    g.ring([0, 0, 0], [0, 0, 1], 1.524 * sc, "rgba(248,113,113,.5)", 1); g.ring([0, 0, 0], [0, 0, 1], 1 * sc, "rgba(96,165,250,.5)", 1);
    for (const p of S.a) { const M = p.ph + t * 0.6 / Math.pow(p.a, 1.5), r = p.a * (1 - p.e * Math.cos(M)) * sc; g.dot([r * Math.cos(M), r * Math.sin(M), 0], 1.1, "#d6a477", 0.8); }
    if (P.jup) { const th = t * 0.6 / Math.pow(5.2, 1.5), j = [5.2 * sc * Math.cos(th), 5.2 * sc * Math.sin(th), 0]; g.ring([0, 0, 0], [0, 0, 1], 5.2 * sc, "rgba(253,186,116,.4)", 1); g.ball(j, 0.06, "#fdba74"); g.text(V.add(j, [0, 0, 0.12]), "Jupiter", "#fed7aa", 10); }
  },
  read(P, t, S) { if (!P.hist || !S.a) return ""; const bins = H.range(50, () => 0); for (const p of S.a) { const i = Math.floor((p.a - 2.1) / 1.25 * 50); if (i >= 0 && i < 50) bins[i]++; } const mx = Math.max(...bins);
    return `<svg width="210" height="92" viewBox="0 0 210 92"><text x="4" y="10" fill="#aab2c5" font-size="9">number of asteroids vs a (AU)</text>${bins.map((b, i) => `<rect x="${8 + i * 4}" y="${80 - 62 * b / mx}" width="3.4" height="${62 * b / mx}" fill="#d6a477"/>`).join("")}${KG.map(([x, l]) => `<text x="${8 + (x - 2.1) / 1.25 * 200}" y="90" fill="#fde68a" font-size="8" text-anchor="middle">${l}</text>`).join("")}</svg>`; }
});

