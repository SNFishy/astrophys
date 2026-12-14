// Light, exoplanets, stars and stellar death.
const V = H.V, TAU = Math.PI * 2;
// ------------------------------------------------------------------ shared helpers
const TCOL = [[2500, [255, 138, 61]], [3500, [255, 180, 107]], [5000, [255, 228, 181]], [5800, [255, 244, 232]], [7500, [248, 247, 255]], [10000, [202, 216, 255]], [20000, [155, 176, 255]], [40000, [138, 162, 255]]];
const tcol = T => { T = Math.max(2500, Math.min(40000, T)); for (let i = 1; i < TCOL.length; i++) if (T <= TCOL[i][0]) { const a = TCOL[i - 1], b = TCOL[i], f = (T - a[0]) / (b[0] - a[0]); const c = a[1].map((x, j) => Math.round(x + (b[1][j] - x) * f)); return `rgb(${c[0]},${c[1]},${c[2]})`; } return "rgb(138,162,255)"; };
// flat chart in the x–z plane (seen face-on at yaw 0, pitch 0). Box x0..x1, z0..z1.
const chart = (g, o) => {
  const { x0 = -1.5, x1 = 1.5, z0 = -1, z1 = 1 } = o;
  g.poly([[x0, 0.02, z0], [x1, 0.02, z0], [x1, 0.02, z1], [x0, 0.02, z1]], "rgba(15,23,42,.55)", 1, "rgba(148,163,184,.25)", 1);
  g.seg([x0, 0, z0], [x1, 0, z0], "#94a3b8", 1.2); g.seg([x0, 0, z0], [x0, 0, z1], "#94a3b8", 1.2);
  if (o.xl) g.text([(x0 + x1) / 2, 0, z0 - 0.14], o.xl, "#cbd5e1", 10);
  if (o.zl) g.text([x0 - 0.05, 0, z1 + 0.08], o.zl, "#cbd5e1", 10);
  (o.xt || []).forEach(([u, s]) => { const x = x0 + (x1 - x0) * u; g.seg([x, 0, z0], [x, 0, z0 - 0.03], "#94a3b8", 1); g.text([x, 0, z0 - 0.08], s, "#94a3b8", 9); });
  (o.zt || []).forEach(([u, s]) => { const z = z0 + (z1 - z0) * u; g.seg([x0, 0, z], [x0 - 0.03, 0, z], "#94a3b8", 1); g.text([x0 - 0.12, 0, z], s, "#94a3b8", 9); });
  return { X: u => x0 + (x1 - x0) * u, Z: v => z0 + (z1 - z0) * v };
};
const glow = (g, c, r, col) => { for (const [k, a] of [[2.2, 0.06], [1.6, 0.12], [1.25, 0.2]]) g.ball(c, r * k, col, a); g.ball(c, r, col, 1); };
const planck = (lnm, T) => { const l = lnm * 1e-9; return 1 / (Math.pow(l, 5) * (Math.exp(1.4388e-2 / (l * T)) - 1)); };

// ================================================================== LIGHT
R({
  id: "blackbody", cat: "light", ch: [5], title: "Blackbody spectra and Wien's law",
  what: "Every hot, dense object glows with a blackbody spectrum that depends only on its temperature. Make it hotter and it gives out more light at every wavelength, and the peak moves to shorter (bluer) wavelengths.",
  params: [{ k: "T", l: "Temperature (K)", min: 2500, max: 30000, step: 100, v: 5800 }, { k: "sun", l: "Compare with the Sun (5772 K)", bool: true, v: true }],
  look: ["The peak wavelength falls as 1/T: double the temperature and the peak halves.", "The area under the curve is the total flux, which rises as T⁴.", "The colour swatch is roughly the colour the eye would see: red for cool stars, blue-white for hot ones."],
  eq: ["\\lambda_{max} = \\frac{b}{T},\\ b = 2.90\\times10^{-3}\\ \\text{m K}", "F = \\sigma T^4", "B_\\lambda = \\frac{2hc^2}{\\lambda^5}\\frac{1}{e^{hc/\\lambda kT} - 1}"],
  view: { yaw: 0, pitch: 0, zoom: 1 }, anim: false,
  draw(g, P) {
    const C = chart(g, { xl: "wavelength λ (nm)", zl: "brightness Bλ", xt: [[0, "0"], [0.25, "500"], [0.5, "1000"], [0.75, "1500"], [1, "2000"]] });
    const lmax = 2000, curves = [[P.T, tcol(P.T), 2.5]]; if (P.sun) curves.push([5772, "#fde68a", 1.5]);
    let top = 0; for (const [T] of curves) top = Math.max(top, planck(Math.min(lmax, 2.898e6 / T), T));
    for (let i = 0; i < 7; i++) { const l0 = 380 + i * 50; g.poly([[C.X(l0 / lmax), 0.01, -1], [C.X((l0 + 50) / lmax), 0.01, -1], [C.X((l0 + 50) / lmax), 0.01, -0.94], [C.X(l0 / lmax), 0.01, -0.94]], `hsl(${270 - i * 45},90%,60%)`, 0.8); }
    for (const [T, col, w] of curves) {
      const pts = H.range(121, i => { const l = 10 + (lmax - 10) * i / 120; return [C.X(l / lmax), 0, C.Z(planck(l, T) / top * 0.95)]; });
      g.line(pts, col, w);
      const lp = 2.898e6 / T; if (lp < lmax) { g.seg([C.X(lp / lmax), 0, -1], [C.X(lp / lmax), 0, C.Z(planck(lp, T) / top * 0.95)], col, 1, 0.6, [3, 3]); }
    }
    glow(g, [1.25, -0.1, 0.7], 0.12, tcol(P.T));
  },
  read(P) { const lp = 2.898e6 / P.T; return `T = ${P.T} K → λ<sub>max</sub> = <b>${lp.toFixed(0)} nm</b> ${lp < 400 ? "(ultraviolet)" : lp > 700 ? "(infrared)" : "(visible)"}<br>flux per m² ∝ T⁴: <b>${Math.pow(P.T / 5772, 4).toFixed(2)}×</b> the Sun's`; }
});

R({
  id: "parallax", cat: "light", ch: [2], title: "Stellar parallax",
  what: "As the Earth goes round the Sun, a nearby star seems to shift back and forth against much more distant stars. Half the total shift is the parallax angle p, and the distance in parsecs is 1/p with p in arcseconds.",
  params: [{ k: "d", l: "Distance to the star (pc, exaggerated)", min: 1, max: 10, step: 0.5, v: 2 }],
  look: ["The baseline is the radius of the Earth's orbit, 1 AU.", "The closer the star, the bigger the shift: p ∝ 1/d.", "Even the nearest star, Proxima Centauri, has p = 0.77″, far smaller than this exaggerated picture."],
  eq: ["d\\ (\\text{pc}) = \\frac{1}{p\\ (\\text{arcsec})}", "1\\ \\text{pc} = 3.09\\times10^{16}\\ \\text{m} = 3.26\\ \\text{ly}"],
  view: { yaw: 0, pitch: 1.2, zoom: 1 },
  draw(g, P, t) {
    const sd = 0.25 + P.d * 0.12, star = [0, sd, 0], ph = t * 0.8, E = [0.45 * Math.cos(ph), 0.45 * Math.sin(ph) * 0.999, 0];
    glow(g, [0, 0, 0], 0.07, "#fbbf24"); g.ring([0, 0, 0], [0, 0, 1], 0.45, "rgba(96,165,250,.6)", 1.2);
    g.ball(E, 0.035, "#60a5fa"); glow(g, star, 0.03, "#fde68a"); g.text(V.add(star, [0.12, 0, 0.05]), "nearby star", "#fde68a", 10);
    // line of sight from Earth through the star to the background
    const dir = V.norm(V.sub(star, E)), far = V.add(E, V.mul(dir, (1.7 - E[1]) / Math.max(0.2, dir[1])));
    g.seg(E, far, "rgba(250,204,21,.55)", 1.2, 1, [4, 4]);
    for (let i = -6; i <= 6; i++) g.dot([i * 0.22, 1.7, 0], 2, "rgba(255,255,255,.6)");
    g.dot(far, 4, "#fde68a"); g.text([0, 1.85, 0], "distant background stars", "#94a3b8", 10);
    const pa = Math.atan(0.45 / sd);
    g.seg([0, 0, 0], star, "rgba(148,163,184,.5)", 1, 1, [2, 3]); g.seg([0.45, 0, 0], star, "rgba(244,114,182,.7)", 1.2);
    g.seg([0, 0, 0], [0.45, 0, 0], "#f472b6", 1.5); g.text([0.22, -0.08, 0], "1 AU", "#f9a8d4", 10); g.text(V.add(star, [0.05, -0.18, 0]), "p", "#f9a8d4", 12, true);
  },
  read(P) { return `distance ${P.d} pc → p = <b>${(1 / P.d).toFixed(3)}″</b><br>${(P.d * 3.26).toFixed(1)} ly · light takes ${(P.d * 3.26).toFixed(1)} years to reach us`; }
});

const airy = x => { if (Math.abs(x) < 1e-6) return 1; // J1 by series is fine for the small range used
  let s = 0, term = x / 2; for (let k = 0; k < 25; k++) { s += term; term *= -(x * x / 4) / ((k + 1) * (k + 2)); } return Math.pow(2 * s / x, 2); };
R({
  id: "resolve", cat: "light", ch: [8], title: "Resolving two stars: the Rayleigh criterion",
  what: "A telescope turns each point of light into a small Airy pattern because of diffraction at its aperture. Two stars can just be told apart when the peak of one falls on the first dark ring of the other: θ = 1.22λ/D.",
  params: [{ k: "s", l: "Separation (units of 1.22λ/D)", min: 0.3, max: 2.5, step: 0.05, v: 1 }, { k: "q", l: "Brightness of second star", min: 0.2, max: 1, step: 0.05, v: 1 }],
  look: ["Below 1 the two humps merge into one blob.", "A bigger mirror (larger D) or shorter wavelength shrinks the patterns, so you can separate closer stars.", "From the ground, turbulence (seeing) usually blurs images more than diffraction does."],
  eq: ["\\theta_{min} = 1.22\\frac{\\lambda}{D}"],
  view: { yaw: 0.5, pitch: 0.55, zoom: 1 }, anim: false,
  draw(g, P) {
    const z1 = 3.8317, sep = P.s * z1, sc = 0.17;
    const I = (x, y) => airy(Math.hypot(x + sep / 2, y)) + P.q * airy(Math.hypot(x - sep / 2, y));
    g.surf((u, v) => { const x = u, y = v; return [x * sc, y * sc, I(x, y) * 0.7 - 0.4]; }, -9, 9, 46, -6, 6, 30, (u, v) => { const k = Math.min(1, I(u, v)); return `hsl(${220 - 180 * k},85%,${25 + 45 * k}%)`; }, 0.95);
    g.text([-sep / 2 * sc, 0, 0.45], "star A", "#e2e8f0", 10); g.text([sep / 2 * sc, 0, 0.45], "star B", "#e2e8f0", 10);
  },
  read(P) { return P.s < 0.95 ? `<b>not resolved</b>: the patterns merge` : P.s < 1.05 ? `<b>just resolved</b> (Rayleigh criterion)` : `<b>clearly resolved</b>: a dip between the peaks`; }
});

const SERIES = { lyman: ["Lyman (ultraviolet)", 1], balmer: ["Balmer (visible)", 2], paschen: ["Paschen (infrared)", 3] };
const lamH = (n1, n2) => 1 / (1.0968e7 * (1 / (n1 * n1) - 1 / (n2 * n2))) * 1e9;
const wlcol = l => l < 380 ? "#a78bfa" : l > 750 ? "#f87171" : `hsl(${Math.max(0, Math.min(270, 270 - (l - 380) / 370 * 270))},95%,62%)`;
R({
  id: "bohr", cat: "light", ch: [10], title: "Hydrogen energy levels and spectral lines",
  what: "An electron in hydrogen can only have certain energies, E = −13.6 eV / n². When it drops from a higher level to a lower one it emits a photon whose energy is the difference, so hydrogen's spectrum is a set of sharp lines.",
  params: [{ k: "ser", l: "Series", opts: [["lyman", "Lyman (to n = 1)"], ["balmer", "Balmer (to n = 2)"], ["paschen", "Paschen (to n = 3)"]], v: "balmer" }],
  look: ["The levels crowd together towards E = 0, the ionisation limit, so the lines crowd towards the series limit.", "Balmer lines Hα (656 nm) and Hβ (486 nm) are visible; Lyman lines are ultraviolet.", "In absorption the same lines appear dark, as electrons are lifted up by photons of exactly these energies."],
  eq: ["E_n = -\\frac{13.6\\ \\text{eV}}{n^2}", "\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)"],
  view: { yaw: 0, pitch: 0, zoom: 1 },
  draw(g, P, t) {
    const n1 = SERIES[P.ser][1], Z = E => 0.95 + 1.6 * E / 13.6 - 0.05; // E in eV (negative)
    for (let n = 1; n <= 7; n++) { const z = Z(-13.6 / (n * n)); g.seg([-1.4, 0, z], [0.2, 0, z], n === n1 ? "#fde68a" : "#94a3b8", n === n1 ? 2 : 1); g.text([-1.55, 0, z], "n=" + n, "#cbd5e1", 9); }
    g.seg([-1.4, 0, Z(0)], [0.2, 0, Z(0)], "#64748b", 1, 1, [4, 3]); g.text([0.42, 0, Z(0)], "ionised (0 eV)", "#94a3b8", 9);
    const k = Math.floor(t * 0.7) % 5, n2 = n1 + 1 + k;
    for (let j = 0; j < 5; j++) { const m = n1 + 1 + j, x = -1.2 + j * 0.25, l = lamH(n1, m), on = j === k;
      g.arrow([x, 0, Z(-13.6 / (m * m))], [x, 0, Z(-13.6 / (n1 * n1))], on ? wlcol(l) : "rgba(148,163,184,.4)", on ? 2.5 : 1.2); }
    // spectrum strip on the right
    const s0 = 0.5, s1 = 1.5, lo = lamH(n1, 30) * 0.95, hi = lamH(n1, n1 + 1) * 1.05;
    g.poly([[s0, 0.02, -0.9], [s1, 0.02, -0.9], [s1, 0.02, 0.6], [s0, 0.02, 0.6]], "#0b1020", 1, "#334155");
    for (let m = n1 + 1; m < 30; m++) { const l = lamH(n1, m), z = -0.9 + 1.5 * (l - lo) / (hi - lo); g.seg([s0, 0, z], [s1, 0, z], wlcol(l), m === n2 ? 3 : 1.5, m - n1 > 8 ? 0.4 : 1); if (m - n1 <= 3) g.text([s1 + 0.15, 0, z], l.toFixed(0) + " nm", "#cbd5e1", 9); }
    g.text([(s0 + s1) / 2, 0, 0.72], SERIES[P.ser][0], "#e2e8f0", 10);
  },
  read(P, t) { const n1 = SERIES[P.ser][1], k = Math.floor(t * 0.7) % 5, n2 = n1 + 1 + k, l = lamH(n1, n2); return `n = ${n2} → ${n1}: ΔE = <b>${(13.6 * (1 / (n1 * n1) - 1 / (n2 * n2))).toFixed(2)} eV</b>, λ = <b>${l.toFixed(0)} nm</b><br><small>series limit ${lamH(n1, 1e6).toFixed(0)} nm</small>`; }
});

// ================================================================== EXOPLANETS
R({
  id: "rvwobble", cat: "exo", ch: [7], title: "Radial-velocity wobble",
  what: "A planet and its star both orbit their common centre of mass. The star's small orbit gives it a periodic Doppler shift; from the period and amplitude K we get the planet's orbit and its minimum mass m sin i.",
  params: [{ k: "q", l: "Planet mass (Jupiter masses)", min: 0.3, max: 10, step: 0.1, v: 1 }, { k: "inc", l: "Inclination i (°)", min: 5, max: 90, step: 1, v: 90 }],
  look: ["The star and planet are always on opposite sides of the centre of mass.", "Only the motion along our line of sight (towards the bottom of the view) shows up as a Doppler shift.", "Face-on orbits (i near 0) give almost no signal, which is why we only get m sin i."],
  eq: ["K = \\left(\\frac{2\\pi G}{P}\\right)^{1/3}\\frac{m_p\\sin i}{M_\\star^{2/3}}", "M_\\star a_\\star = m_p a_p"],
  view: { yaw: 0, pitch: 1.0, zoom: 1 },
  draw(g, P, t) {
    const ph = t * 0.9, ap = 1.1, as = 0.12 * P.q / 3, inc = P.inc * Math.PI / 180;
    const tilt = p => [p[0], p[1] * Math.sin(inc), p[1] * Math.cos(inc)];
    g.line(H.range(73, i => tilt([ap * Math.cos(TAU * i / 72), ap * Math.sin(TAU * i / 72), 0])), "rgba(148,163,184,.5)", 1);
    g.line(H.range(73, i => tilt([as * Math.cos(TAU * i / 72), as * Math.sin(TAU * i / 72), 0])), "rgba(250,204,21,.6)", 1);
    const sp = tilt([-as * Math.cos(ph), -as * Math.sin(ph), 0]), pp = tilt([ap * Math.cos(ph), ap * Math.sin(ph), 0]);
    const vlos = -Math.cos(ph) * Math.sin(inc); // toward observer at -y
    glow(g, sp, 0.13, vlos > 0.05 ? "#fca5a5" : vlos < -0.05 ? "#93c5fd" : "#fde68a");
    g.ball(pp, 0.05, "#c08a5a"); g.dot([0, 0, 0], 3, "#f472b6");
    g.arrow([0, -1.6, -0.2], [0, -1.25, -0.2], "#94a3b8", 1.5); g.text([0, -1.7, -0.2], "to observer", "#94a3b8", 10);
  },
  read(P, t) { const K = 28.4 * P.q * Math.sin(P.inc * Math.PI / 180), ph = t * 0.9; const pts = H.range(41, i => [i / 40, 0.5 + 0.45 * Math.sin(TAU * i / 40 + Math.PI / 2) * Math.sin(P.inc * Math.PI / 180)]);
    return `K ≈ <b>${K.toFixed(1)} m/s</b> (1 yr orbit round a Sun-like star)<br>m sin i = ${(P.q * Math.sin(P.inc * Math.PI / 180)).toFixed(2)} M<sub>J</sub>` + H.curve(pts, ((ph / TAU) % 1 + 1) % 1, { label: "radial velocity", col: "#fca5a5" }); }
});

R({
  id: "transit", cat: "exo", ch: [7], title: "Transits and light curves",
  what: "If a planet's orbit is nearly edge-on, it passes in front of its star once per orbit and blocks a fraction (R_p/R_⋆)² of the light. The depth gives the planet's size and the timing gives its period.",
  params: [{ k: "k", l: "Planet radius R_p/R⋆", min: 0.03, max: 0.25, step: 0.005, v: 0.1 }, { k: "b", l: "Impact parameter b", min: 0, max: 1.1, step: 0.02, v: 0.3 }, { k: "ld", l: "Limb darkening", bool: true, v: true }],
  look: ["A Jupiter in front of the Sun blocks about 1 %; an Earth only 0.008 %.", "Limb darkening makes the bottom of the dip rounded, not flat.", "At b > 1 + R_p/R⋆ the planet misses the disc and there is no transit."],
  eq: ["\\delta = \\frac{\\Delta F}{F} = \\left(\\frac{R_p}{R_\\star}\\right)^2", "\\Pr(\\text{transit}) \\approx \\frac{R_\\star}{a}"],
  view: { yaw: 0, pitch: 0, zoom: 1 },
  draw(g, P, t) {
    const R0 = 0.8, x = ((t * 0.35) % 2.4 - 1.2) * 1.6 * R0 / 1.2 * 1.2;
    for (let i = 10; i >= 1; i--) { const r = R0 * i / 10, mu = Math.sqrt(1 - (r / R0) * (r / R0)); g.disc([0, 0.05, 0], [0, 1, 0], r, P.ld ? `hsl(40,100%,${45 + 30 * mu}%)` : "hsl(40,100%,70%)", 1, 48); }
    g.disc([x, -0.05, -P.b * R0], [0, 1, 0], P.k * R0, "#0f172a", 1, 30);
    g.seg([-1.5, 0, -P.b * R0], [1.5, 0, -P.b * R0], "rgba(148,163,184,.35)", 1, 1, [3, 4]);
  },
  read(P, t) { const k = P.k, b = P.b; const pts = H.range(81, i => { const x = -1.4 + 2.8 * i / 80, d = Math.hypot(x, b); let f = 0; if (d < 1 - k) f = k * k; else if (d < 1 + k) f = k * k * (1 + k - d) / (2 * k); return [i / 80, 1 - f / Math.max(0.0625, k * k) * 0.7]; });
    const x = ((t * 0.35) % 2.4 - 1.2) * 1.6 / 1.2 * 1.2; const at = Math.min(1, Math.max(0, (x + 1.4) / 2.8));
    return `depth = <b>${(k * k * 100).toFixed(2)} %</b>${b > 1 + k ? " · <b>no transit</b>" : ""}` + H.curve(pts, at, { label: "brightness", col: "#fde68a" }); }
});

// ================================================================== STARS
const HRS = [["Sun", 5772, 1], ["Proxima Cen", 3000, 0.0017], ["Sirius A", 9940, 25], ["Sirius B", 25000, 0.056], ["Vega", 9600, 40], ["Arcturus", 4290, 170], ["Aldebaran", 3900, 440], ["Spica", 25000, 2e4], ["Betelgeuse", 3600, 1e5], ["Rigel", 12000, 1.2e5], ["Polaris", 6000, 1300]];
const MS = [[42000, 5e5], [30000, 3e4], [15400, 800], [9800, 40], [7300, 6], [5772, 1], [5200, 0.4], [3800, 0.07], [3100, 0.003], [2600, 0.0005]];
const hrX = T => 1.4 - 2.8 * (Math.log10(T) - Math.log10(2500)) / (Math.log10(45000) - Math.log10(2500));
const hrZ = L => -1 + 2 * (Math.log10(L) + 4.5) / 11;
const hrAxes = g => { chart(g, { xl: "surface temperature (K) ← hotter", zl: "luminosity (L☉)", x0: -1.45, x1: 1.45 });
  [[30000, "30 000"], [10000, "10 000"], [6000, "6000"], [3000, "3000"]].forEach(([T, s]) => g.text([hrX(T), 0, -1.09], s, "#94a3b8", 9));
  [[1e-4, "10⁻⁴"], [1e-2, "10⁻²"], [1, "1"], [1e2, "100"], [1e4, "10⁴"], [1e6, "10⁶"]].forEach(([L, s]) => { if (hrZ(L) <= 1) g.text([-1.6, 0, hrZ(L)], s, "#94a3b8", 9); });
  for (const Rr of [0.01, 1, 100]) { const pts = H.range(30, i => { const T = 2600 * Math.pow(45000 / 2600, i / 29), L = Rr * Rr * Math.pow(T / 5772, 4); return [hrX(T), 0.01, hrZ(L)]; }).filter(p => p[2] > -1 && p[2] < 1); if (pts.length > 1) { g.line(pts, "rgba(148,163,184,.3)", 1, 1, [3, 4]); g.text(pts[Math.floor(pts.length / 2)], Rr + " R☉", "rgba(148,163,184,.7)", 8); } } };
R({
  id: "hrd", cat: "stars", ch: [11, 15], title: "The Hertzsprung–Russell diagram",
  what: "Plot stars by surface temperature and luminosity and they fall into groups: the main sequence (stars fusing hydrogen in their cores), giants and supergiants above it, and white dwarfs below. Lines of constant radius run diagonally because L = 4πR²σT⁴.",
  params: [{ k: "track", l: "Show the life of a 1 M☉ star", bool: true, v: true }, { k: "names", l: "Name bright stars", bool: true, v: true }],
  look: ["Temperature increases to the left, by tradition.", "Main-sequence stars further up are hotter, bigger and more massive.", "The Sun leaves the main sequence, climbs the red-giant branch, then ends as a white dwarf after losing its envelope."],
  eq: ["L = 4\\pi R^2\\sigma T^4", "L \\propto M^{3.5}\\ \\text{(main sequence)}"],
  view: { yaw: 0, pitch: 0, zoom: 1 },
  draw(g, P, t) {
    hrAxes(g);
    g.line(MS.map(([T, L]) => [hrX(T), 0, hrZ(L)]), "rgba(253,230,138,.35)", 14);
    for (let i = 0; i < 160; i++) { const u = (Math.sin(i * 12.9898) * 43758.5453) % 1, f = Math.abs(u), k = Math.min(MS.length - 2, Math.floor(f * (MS.length - 1))), w = f * (MS.length - 1) - k;
      const T = MS[k][0] + (MS[k + 1][0] - MS[k][0]) * w, L = MS[k][1] * Math.pow(MS[k + 1][1] / MS[k][1], w) * Math.pow(10, 0.25 * Math.sin(i * 7.1)); g.dot([hrX(T), 0, hrZ(L)], 2, tcol(T), 0.85); }
    for (let i = 0; i < 25; i++) { const T = 4000 + 1200 * Math.sin(i * 3.3), L = 30 * Math.pow(10, 1.5 * Math.abs(Math.sin(i * 1.7))); g.dot([hrX(T), 0, hrZ(L)], 2.5, tcol(T), 0.85); }
    for (let i = 0; i < 15; i++) { const T = 8000 + 12000 * Math.abs(Math.sin(i * 2.1)), L = 1e-4 * Math.pow(10, 1.5 * Math.abs(Math.sin(i * 5.3))); g.dot([hrX(T), 0, hrZ(L)], 2, tcol(T), 0.85); }
    g.text([0.5, 0, -0.12], "main sequence", "#fde68a", 10); g.text([-0.7, 0, 0.35], "giants", "#fdba74", 10); g.text([-0.6, 0, 0.88], "supergiants", "#fca5a5", 10); g.text([0.6, 0, -0.85], "white dwarfs", "#bfdbfe", 10);
    if (P.names) for (const [n, T, L] of HRS) { g.ball([hrX(T), -0.02, hrZ(L)], 0.025, tcol(T)); g.text([hrX(T) + 0.05 + 0.025 * n.length, -0.02, hrZ(L) + 0.05], n, "#e2e8f0", 9); }
    if (P.track) { const TR = [[5600, 0.7], [5772, 1], [5900, 1.6], [5000, 2.5], [4500, 10], [4000, 100], [3500, 2000], [4800, 50], [5000, 40], [3500, 3000], [3200, 5000], [30000, 3000], [100000, 300], [60000, 1], [20000, 0.01], [8000, 1e-3]];
      const pts = TR.map(([T, L]) => [hrX(Math.min(45000, T)), -0.01, hrZ(L)]); g.line(pts, "#f472b6", 1.5, 0.8, [5, 3]); const s = (t * 0.12) % 1, k = Math.min(pts.length - 2, Math.floor(s * (pts.length - 1))), w = s * (pts.length - 1) - k; g.ball(V.lerp(pts[k], pts[k + 1], w), 0.04, "#f472b6"); }
  },
  read(P, t) { if (!P.track) return "drag to tilt the diagram, or turn on the 1 M☉ track"; const s = (t * 0.12) % 1, st = ["main sequence (10 Gyr)", "subgiant", "red-giant branch", "helium flash, horizontal branch", "asymptotic giant branch", "planetary nebula", "white dwarf cooling"][Math.min(6, Math.floor(s * 7))]; return `1 M☉ star: <b>${st}</b><br><small>the dashed line is the path, not the time: most of the life is on the main sequence</small>`; }
});

R({
  id: "ebinary", cat: "stars", ch: [11], title: "Eclipsing binary stars",
  what: "Two stars orbit their centre of mass. If we see the orbit nearly edge-on, each star passes in front of the other, giving two dips in brightness per orbit. With radial velocities as well, the eclipse timing gives both masses and both radii.",
  params: [{ k: "q", l: "Mass ratio M₂/M₁", min: 0.2, max: 1, step: 0.05, v: 0.6 }, { k: "inc", l: "Inclination (°)", min: 70, max: 90, step: 0.5, v: 88 }],
  look: ["The deeper dip happens when the hotter star is hidden (it has more light per unit area).", "Masses follow from Kepler's third law with the orbital speeds.", "Lower inclinations give shallower, partial eclipses, then none at all."],
  eq: ["M_1 + M_2 = \\frac{4\\pi^2 a^3}{GP^2}", "\\frac{M_1}{M_2} = \\frac{v_2}{v_1}"],
  view: { yaw: 0, pitch: 0.15, zoom: 1 },
  draw(g, P, t) {
    const ph = t * 0.6, inc = P.inc * Math.PI / 180, a = 1.2, a1 = a * P.q / (1 + P.q), a2 = a / (1 + P.q), R1 = 0.28, R2 = 0.28 * Math.pow(P.q, 0.8);
    const pos = (r, s) => [r * s * Math.cos(ph), r * s * Math.sin(ph) * Math.sin(inc), r * s * Math.sin(ph) * Math.cos(inc)];
    g.ball(pos(a1, -1), R1, "#bfdbfe"); g.ball(pos(a2, 1), R2, "#fdba74");
    g.ring([0, 0, 0], [0, -Math.cos(inc), Math.sin(inc)], a2, "rgba(253,186,116,.3)", 1); g.ring([0, 0, 0], [0, -Math.cos(inc), Math.sin(inc)], a1, "rgba(191,219,254,.3)", 1);
  },
  read(P, t) { const inc = P.inc * Math.PI / 180, a = 1.2, R1 = 0.28, R2 = 0.28 * Math.pow(P.q, 0.8), L1 = R1 * R1 * 1, L2 = R2 * R2 * 0.25;
    const ov = (d, r1, r2) => { if (d >= r1 + r2) return 0; if (d <= Math.abs(r1 - r2)) return Math.PI * Math.min(r1, r2) ** 2; const A = r1 * r1 * Math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1)) + r2 * r2 * Math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2)) - 0.5 * Math.sqrt((-d + r1 + r2) * (d + r1 - r2) * (d - r1 + r2) * (d + r1 + r2)); return A; };
    const F = ph => { const sep = a * Math.hypot(Math.cos(ph), Math.sin(ph) * Math.cos(inc)), A = ov(sep, R1, R2), front2 = Math.sin(ph) < 0; return (L1 + L2 - (front2 ? A / (Math.PI * R1 * R1) * L1 : A / (Math.PI * R2 * R2) * L2)) / (L1 + L2); };
    const pts = H.range(121, i => [i / 120, 0.1 + 0.85 * F(TAU * i / 120)]); const s = ((t * 0.6) / TAU) % 1;
    return `two dips per orbit${pts.every(p => p[1] > 0.94) ? " · <b>no eclipses</b> at this inclination" : ""}` + H.curve(pts, s, { label: "total brightness", col: "#bfdbfe" }); }
});

R({
  id: "ppchain", cat: "stars", ch: [12], title: "The proton–proton chain",
  what: "In the Sun's core four protons are turned into one helium-4 nucleus in three steps. Two protons fuse to deuterium (one turns into a neutron, releasing a positron and a neutrino), deuterium captures a proton to make helium-3, then two helium-3 nuclei make helium-4 and give back two protons.",
  params: [{ k: "slow", l: "Pause on each step", bool: true, v: true }],
  look: ["The first step needs the weak interaction, so it is extremely slow: a given proton waits billions of years.", "The mass of the helium-4 is 0.7 % less than four protons; that mass becomes 26.7 MeV.", "The neutrinos escape the Sun at once, which lets us see the core directly."],
  eq: ["p + p \\to {}^2\\text{H} + e^+ + \\nu_e", "{}^2\\text{H} + p \\to {}^3\\text{He} + \\gamma", "{}^3\\text{He} + {}^3\\text{He} \\to {}^4\\text{He} + 2p"],
  view: { yaw: 0, pitch: 0, zoom: 1 },
  draw(g, P, t) {
    const T = 12, s = (t % T) / T, st = Math.min(2, Math.floor(s * 3)), u = H.ease(Math.min(1, (s * 3 - st) * (P.slow ? 1.6 : 1)));
    const pr = (c, lab = "p") => { g.ball(c, 0.07, "#f87171"); g.text(V.add(c, [0, -0.05, 0]), lab, "#fff", 9, true); }, ne = c => g.ball(c, 0.07, "#94a3b8");
    const nucleus = (c, np, nn) => { const tot = np + nn; for (let i = 0; i < tot; i++) { const a = TAU * i / tot, o = tot > 1 ? 0.06 : 0; (i < np ? pr : ne)(V.add(c, [o * Math.cos(a), -0.01 * i, o * Math.sin(a)])); } };
    const titles = ["Step 1: p + p → deuterium + e⁺ + ν", "Step 2: deuterium + p → helium-3 + γ", "Step 3: helium-3 + helium-3 → helium-4 + 2p"];
    g.text([0, 0, 0.9], titles[st], "#fde68a", 12, true);
    if (st === 0) { if (u < 0.5) { pr([-0.8 + 1.4 * u, 0, 0]); pr([0.8 - 1.4 * u, 0, 0]); } else { nucleus([0, 0, 0], 1, 1); const k = (u - 0.5) * 2; g.ball([0.9 * k, 0, 0.5 * k], 0.03, "#60a5fa"); g.text([0.9 * k + 0.1, 0, 0.5 * k + 0.08], "e⁺", "#93c5fd", 10); g.dot([-1.2 * k, 0, 0.6 * k], 3, "#a3e635"); g.text([-1.2 * k - 0.1, 0, 0.6 * k + 0.08], "ν", "#bef264", 11); } }
    if (st === 1) { if (u < 0.5) { nucleus([-0.8 + 1.4 * u, 0, 0], 1, 1); pr([0.8 - 1.4 * u, 0, 0]); } else { nucleus([0, 0, 0], 2, 1); const k = (u - 0.5) * 2; g.line(H.range(20, i => [0.2 + 1.0 * k * i / 19, 0, 0.05 * Math.sin(i * 1.5)]), "#facc15", 2); g.text([0.3 + k, 0, 0.12], "γ", "#fde68a", 11); } }
    if (st === 2) { if (u < 0.5) { nucleus([-0.8 + 1.4 * u, 0, 0], 2, 1); nucleus([0.8 - 1.4 * u, 0, 0], 2, 1); } else { const k = (u - 0.5) * 2; nucleus([0, 0, 0], 2, 2); pr([-0.9 * k, 0, -0.5 * k]); pr([0.9 * k, 0, -0.5 * k]); g.text([0, 0, -0.25], "helium-4", "#e2e8f0", 10); } }
    g.text([0, 0, -0.85], "red: protons · grey: neutrons", "#94a3b8", 9);
  },
  read() { return `net: 4 p → ⁴He + 2e⁺ + 2ν + <b>26.7 MeV</b><br><small>mass defect 0.7 % · the Sun converts 4 × 10⁹ kg of mass to energy each second</small>`; }
});

R({
  id: "hydro", cat: "stars", ch: [13], title: "Hydrostatic equilibrium",
  what: "A star is held up by pressure. For a thin shell, the pressure pushing up from below must be bigger than the pressure pushing down from above by just enough to balance the weight of the shell. So pressure must rise all the way to the centre.",
  params: [{ k: "r", l: "Shell radius r/R", min: 0.1, max: 0.95, step: 0.01, v: 0.5 }],
  look: ["The upward arrow (pressure from below) is longer than the downward one (pressure from above).", "Their difference balances gravity on the shell, which depends on the mass inside r.", "A rough estimate gives P_c ~ GM²/R⁴, about 10¹⁶ Pa for the Sun."],
  eq: ["\\frac{dP}{dr} = -\\frac{G m(r)\\rho(r)}{r^2}", "P_c \\sim \\frac{GM^2}{R^4}"],
  view: { yaw: 0.6, pitch: 0.35, zoom: 1 }, anim: false,
  draw(g, P) {
    const R0 = 0.95, r = P.r * R0, ph = 3.0;
    g.surf((th, lo) => [R0 * Math.sin(th) * Math.cos(lo), R0 * Math.sin(th) * Math.sin(lo), R0 * Math.cos(th)], 0, Math.PI, 12, ph + Math.PI / 2, ph + TAU, 20, () => "#f59e0b", 0.35);
    for (let i = 8; i >= 1; i--) { const rr = R0 * i / 8; g.disc([0, 0, 0], [Math.cos(ph + Math.PI / 4), Math.sin(ph + Math.PI / 4), 0], rr, `hsl(${30 + 25 * i / 8},95%,${70 - 30 * i / 8}%)`, 0.25, 40); }
    g.ring([0, 0, 0], [0, 0, 1], r, "#fde68a", 2.5);
    const u = V.norm([Math.cos(ph + 0.9), Math.sin(ph + 0.9), 0.45]), c = V.mul(u, r);
    g.ball(c, 0.05, "#f8fafc"); const P1 = Math.pow(1 - P.r * P.r, 2.5), d = 0.25 + 0.6 * P1;
    g.arrow(V.sub(c, V.mul(u, 0.02)), V.add(c, V.mul(u, d * 0.6)), "#34d399", 3); g.arrow(V.add(c, V.mul(u, d * 0.6 + 0.25)), V.add(c, V.mul(u, 0.06)), "#60a5fa", 2);
    g.arrow(V.add(c, V.mul(u, -0.05)), V.add(c, V.mul(u, -0.35)), "#f87171", 2.5);
    g.text(V.add(c, V.mul(u, d * 0.6 + 0.35)), "pressure from above", "#93c5fd", 9); g.text(V.add(c, V.mul(u, -0.45)), "gravity", "#fca5a5", 9);
  },
  read(P) { const x = P.r, m = Math.min(1, 1.25 * x * x * x * (1 - 0.6 * x * x) / (1 - 0.6)), Pr = Math.pow(1 - x * x, 2.5); return `at r = ${x.toFixed(2)} R: mass inside ≈ <b>${(m * 100).toFixed(0)} %</b>, pressure ≈ <b>${(Pr * 100).toFixed(0)} %</b> of central` + H.curve(H.range(41, i => [i / 40, Math.pow(1 - (i / 40) ** 2, 2.5)]), x, { label: "pressure P(r)/P_c", col: "#34d399" }); }
});

R({
  id: "cluster", cat: "stars", ch: [15], title: "Star cluster ages from the turn-off",
  what: "All the stars in a cluster formed at the same time. The most massive ones use their fuel fastest and leave the main sequence first, so the main sequence gets peeled away from the top. The turn-off point tells us the cluster's age.",
  params: [{ k: "age", l: "log₁₀ age (years)", min: 6.5, max: 10.1, step: 0.05, v: 8 }],
  look: ["The main-sequence lifetime is about 10 Gyr × (M/M☉)⁻²·⁵.", "Stars just past the turn-off become giants, so a giant branch appears.", "Globular clusters (about 12 Gyr) have turn-offs just below the Sun's position."],
  eq: ["t_{MS} \\approx 10\\ \\text{Gyr}\\left(\\frac{M}{M_\\odot}\\right)^{-2.5}", "L \\propto M^{3.5}"],
  view: { yaw: 0, pitch: 0, zoom: 1 }, anim: false,
  draw(g, P) {
    hrAxes(g); const Mto = Math.pow(Math.pow(10, P.age) / 1e10, -1 / 2.5);
    for (let i = 0; i < 220; i++) { const M = 0.1 * Math.pow(400, ((i * 0.618034) % 1)), L = Math.pow(M, 3.5), T = 5772 * Math.pow(M, 0.55); if (M > Mto * 1.05) continue;
      const j = 1 + 0.15 * Math.sin(i * 9.1); g.dot([hrX(Math.min(45000, T)), 0, hrZ(Math.min(6e5, L) * j)], 2.2, tcol(T)); }
    const Lto = Math.pow(Mto, 3.5), Tto = 5772 * Math.pow(Mto, 0.55);
    if (Lto < 6e5) { for (let i = 0; i < 18; i++) { const f = i / 17, T = Tto * (1 - f) + Math.min(4500, Tto) * f * 0.95, L = Lto * Math.pow(10, 2 * f * f) * (1 + 0.1 * Math.sin(i)); if (hrZ(L) < 1) g.dot([hrX(T), 0, hrZ(L)], 2.5, tcol(T)); }
      g.ring([hrX(Math.min(45000, Tto)), -0.02, hrZ(Lto)], [0, 1, 0], 0.07, "#f472b6", 2); g.text([hrX(Math.min(45000, Tto)) - 0.3, -0.02, hrZ(Lto) + 0.1], "turn-off", "#f9a8d4", 10); }
  },
  read(P) { const age = Math.pow(10, P.age), Mto = Math.pow(age / 1e10, -1 / 2.5); return `age ${age >= 1e9 ? (age / 1e9).toFixed(1) + " Gyr" : (age / 1e6).toFixed(0) + " Myr"} → turn-off mass <b>${Mto.toFixed(2)} M☉</b>`; }
});

// ================================================================== STELLAR DEATH
R({
  id: "compact", cat: "death", ch: [14, 16], title: "White dwarfs, neutron stars and black holes",
  what: "When a star's fuel runs out its core is held up either by electron degeneracy pressure (a white dwarf, about Earth-sized) or neutron degeneracy pressure (a neutron star, about 12 km across). Heavier white dwarfs are smaller, and above the Chandrasekhar mass of 1.4 M☉ none can exist.",
  params: [{ k: "M", l: "White-dwarf mass (M☉)", min: 0.2, max: 1.44, step: 0.01, v: 0.6 }, { k: "z", l: "Zoom", opts: [["wd", "White dwarf vs Earth"], ["ns", "Neutron star vs city"]], v: "wd" }],
  look: ["A teaspoon of white-dwarf matter weighs tonnes; of neutron-star matter, about a billion tonnes.", "R ∝ M^(−1/3): adding mass squeezes the electrons closer, which raises their pressure.", "Near 1.4 M☉ the electrons become relativistic and the pressure cannot keep up, so the radius falls to zero."],
  eq: ["R_{WD} \\propto M^{-1/3}", "M_{Ch} \\approx 1.4\\ M_\\odot", "P \\propto \\rho^{5/3}\\ (\\text{non-rel.}),\\ \\rho^{4/3}\\ (\\text{rel.})"],
  view: { yaw: 0.4, pitch: 0.3, zoom: 1 },
  draw(g, P, t) {
    if (P.z === "wd") { const Rw = 0.6 * Math.pow(P.M / 0.6, -1 / 3) * Math.pow(Math.max(0.001, 1 - Math.pow(P.M / 1.44, 4 / 3)), 0.5) / Math.pow(1 - Math.pow(0.6 / 1.44, 4 / 3), 0.5);
      glow(g, [-0.6, 0, 0], Math.max(0.01, Rw * 0.55), "#dbeafe"); g.text([-0.6, 0, -0.8], "white dwarf", "#bfdbfe", 10);
      g.ball([0.7, 0, 0], 0.55, "#2f6fd6"); g.ring([0.7, 0, 0], [0, 0, 1], 0.551, "#2f855a", 2, 0.6); g.text([0.7, 0, -0.8], "Earth (6371 km)", "#93c5fd", 10); }
    else { g.poly([[-1.3, 0, -0.5], [1.3, 0, -0.5], [1.3, 0.6, -0.5], [-1.3, 0.6, -0.5]], "rgba(71,85,105,.4)", 1); for (let i = 0; i < 10; i++) g.poly([[-1.2 + i * 0.25, 0.3, -0.5], [-1.1 + i * 0.25, 0.3, -0.5], [-1.1 + i * 0.25, 0.3, -0.5 + 0.1 + 0.25 * Math.abs(Math.sin(i * 2))], [-1.2 + i * 0.25, 0.3, -0.5 + 0.1 + 0.25 * Math.abs(Math.sin(i * 2))]], "#64748b", 0.9);
      glow(g, [0, -0.2, 0.15], 0.6, "#c7d2fe"); g.text([0, -0.2, 0.95], "neutron star: 1.4 M☉ in 12 km", "#c7d2fe", 10); g.text([0, 0.3, -0.7], "a 20 km city for scale", "#94a3b8", 9); }
  },
  read(P) { const R = 8700 * Math.pow(P.M / 0.6, -1 / 3) * Math.pow(Math.max(0.001, 1 - Math.pow(P.M / 1.44, 4 / 3)), 0.5) / Math.pow(1 - Math.pow(0.6 / 1.44, 4 / 3), 0.5); const rho = P.M * 1.989e30 / (4 / 3 * Math.PI * Math.pow(R * 1e3, 3));
    return `M = ${P.M.toFixed(2)} M☉ → R ≈ <b>${R.toFixed(0)} km</b>, mean density <b>${rho.toExponential(1)} kg/m³</b>${P.M > 1.4 ? "<br><b>at the Chandrasekhar limit</b>" : ""}`; }
});

R({
  id: "pulsar", cat: "death", ch: [16], title: "A pulsar: the lighthouse model",
  what: "A neutron star spins rapidly with a strong magnetic field whose axis is tilted from the spin axis. Beams of radio waves come out along the magnetic poles. Each time a beam sweeps across the Earth we see a pulse.",
  params: [{ k: "a", l: "Magnetic tilt α (°)", min: 0, max: 90, step: 1, v: 35 }, { k: "obs", l: "Observer angle from spin axis (°)", min: 0, max: 90, step: 1, v: 50 }],
  look: ["If the beam never crosses our line of sight we never see the pulsar.", "The spin slows as rotational energy is radiated away; P and Ṗ give the age and field.", "Periods range from 1.4 ms (recycled millisecond pulsars) to several seconds."],
  eq: ["\\tau_c = \\frac{P}{2\\dot P}", "B \\approx 3\\times10^{15}\\sqrt{P\\dot P}\\ \\text{T}", "\\dot E = \\frac{4\\pi^2 I\\dot P}{P^3}"],
  view: { yaw: 0.6, pitch: 0.25, zoom: 1 },
  draw(g, P, t) {
    const ph = t * 2.2, a = P.a * Math.PI / 180, ob = P.obs * Math.PI / 180, m = [Math.sin(a) * Math.cos(ph), Math.sin(a) * Math.sin(ph), Math.cos(a)];
    g.seg([0, 0, -1.2], [0, 0, 1.2], "rgba(148,163,184,.6)", 1, 1, [4, 4]); g.text([0, 0, 1.3], "spin axis", "#94a3b8", 9);
    glow(g, [0, 0, 0], 0.13, "#c7d2fe");
    for (const s of [1, -1]) { const ax = V.mul(m, s), u = V.perp(ax), w = V.cross(ax, u);
      for (let k = 0; k < 12; k++) { const th = TAU * k / 12, edge = V.add(V.mul(ax, 1.3), V.add(V.mul(u, 0.22 * Math.cos(th)), V.mul(w, 0.22 * Math.sin(th)))); g.seg(V.mul(ax, 0.13), edge, "rgba(253,224,71,.35)", 1); }
      g.ring(V.mul(ax, 1.3), ax, 0.22, "rgba(253,224,71,.6)", 1.5);
      for (const k of [0.5, 0.9]) { g.line(H.range(30, i => { const th = -1.2 + 2.4 * i / 29; return V.add(V.mul(ax, 0.13 * Math.cos(th) + 0.5 * k * Math.sin(Math.abs(th)) * 0), V.mul(V.rot(ax, u, th), 0.13 + k * Math.sin(Math.abs(th)) ** 2 * 0.6)); }), "rgba(244,114,182,.5)", 1); } }
    const o = [Math.sin(ob), 0, Math.cos(ob)]; g.arrow(V.mul(o, 1.2), V.mul(o, 1.6), "#60a5fa", 2); g.text(V.mul(o, 1.75), "to Earth", "#93c5fd", 10);
  },
  read(P, t) { const a = P.a * Math.PI / 180, ob = P.obs * Math.PI / 180, cone = 0.17, hit = Math.abs(a - ob) < cone || Math.abs(Math.PI - a - ob) < cone;
    const pts = H.range(121, i => { const ph = TAU * i / 60, m = [Math.sin(a) * Math.cos(ph), Math.sin(a) * Math.sin(ph), Math.cos(a)], o = [Math.sin(ob), 0, Math.cos(ob)], c = Math.abs(V.dot(m, o)); return [i / 120, 0.08 + 0.85 * Math.exp(-Math.pow(Math.acos(Math.min(1, c)) / 0.12, 2))]; });
    return (hit ? "the beam sweeps past Earth: <b>pulses seen</b>" : "the beam misses Earth: <b>no pulses</b>") + H.curve(pts, ((t * 2.2) / TAU / 2) % 1, { label: "radio signal at Earth", col: "#fde047" }); }
});

R({
  id: "collapse", cat: "death", ch: [16], title: "Core collapse in a massive star",
  what: "A massive star ends with an onion of burning shells around an iron core. Iron fusion releases no energy, so when the core passes about 1.4 M☉ it collapses in under a second to nuclear density, bounces, and sends a shock outwards. Neutrinos help push the shock through the star: a core-collapse supernova.",
  params: [{ k: "auto", l: "Play the collapse", bool: true, v: true }],
  look: ["Each shell burns the ash of the shell outside it: H → He → C → O → Ne → Si → Fe.", "The core collapses from Earth-size to 20 km; the binding energy released (~10⁴⁶ J) leaves mostly as neutrinos.", "Only about 1 % of the energy goes into the explosion, and 0.01 % into light."],
  eq: ["E \\sim \\frac{GM_{core}^2}{R_{NS}} \\sim 3\\times10^{46}\\ \\text{J}"],
  view: { yaw: 0.15, pitch: 0.15, zoom: 1 },
  draw(g, P, t) {
    const L = [[1, "#fca5a5", "H"], [0.8, "#fdba74", "He"], [0.6, "#fde68a", "C"], [0.45, "#bef264", "O"], [0.32, "#67e8f9", "Ne"], [0.22, "#a5b4fc", "Si"], [0.13, "#94a3b8", "Fe"]];
    const T = 10, s = P.auto ? (t % T) / T : 0, ph = Math.PI / 2, R0 = 1;
    const core = s < 0.3 ? 0.13 : s < 0.4 ? 0.13 * (1 - (s - 0.3) / 0.1 * 0.85) : 0.02, shock = s < 0.4 ? 0 : Math.min(1.25, (s - 0.4) * 2.2);
    L.forEach(([r, col, lab], i) => { const rr = i === L.length - 1 ? core : r * R0; if (shock > rr && i < L.length - 1) return; g.disc([0, -0.02 * i, 0], [Math.cos(ph), Math.sin(ph), 0], rr, col, 1, 48); const nx = i + 1 < L.length ? (i + 1 === L.length - 1 ? core : L[i + 1][0] * R0) : 0; if (shock < rr) g.text([0, -0.2, (rr + nx) / 2], lab, "#f8fafc", 10, true); });
    if (shock > 0) { g.ring([0, 0, 0], [Math.cos(ph), Math.sin(ph), 0], shock, "#f8fafc", 3); for (let k = 0; k < 40; k++) { const a = TAU * k / 40, rr = shock * (0.4 + 0.6 * ((k * 0.37) % 1)); g.dot(V.add(V.mul([-Math.sin(ph), Math.cos(ph), 0], rr * Math.cos(a)), [0, 0, rr * Math.sin(a)]), 2, "#fef3c7", 0.7); } }
    if (s > 0.38 && s < 0.6) for (let k = 0; k < 16; k++) { const a = TAU * k / 16, d = (s - 0.38) * 7; g.seg([0, 0, 0], V.add(V.mul([-Math.sin(ph), Math.cos(ph), 0], d * Math.cos(a)), [0, 0, d * Math.sin(a)]), "#a3e635", 1, 0.5, [2, 6]); }
  },
  read(P, t) { const s = P.auto ? (t % 10) / 10 : 0; return s < 0.3 ? "<b>shells burning</b> around an inert iron core" : s < 0.4 ? "<b>collapse</b>: the iron core falls in at a quarter of the speed of light" : s < 0.6 ? "<b>bounce</b>: a neutron star forms; a flood of neutrinos (green)" : "<b>supernova</b>: the shock blows the envelope off"; }
});
