"""Reference pages: All Definitions, All Equations, Derivation Index, the two data sheets and the Data Book;
plus _Data/explore.json (chapter mind maps built from the Simple Notes)."""
import re
from pagekit import fm, site, dv, back, subnav, lede, about, pagefoot, join, cards
from hubs import SUB
from data import CONSTANTS, ASTRO, PLANETS, MOONS, DWARFS, MAIN_SEQUENCE, STARS, GALAXIES, COSMO, BANDS, LINES
from numeric import sf


def _ref(title, kind, folder_lede):
    return join(fm(["oc-wide", "oc-site"], [f"oc/{kind.lower()}"]), site("Chapters"),
                back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, title]]), subnav(SUB["Chapters"], kind),
                f"# {title}", lede(folder_lede), dv("reference", {"kind": kind}), pagefoot([("Chapters", "← Back to Chapters"), ("00 Home", "⌂ Home")]))


def _sheet(title, lede_txt, body, label):
    return join(fm(["oc-wide", "oc-site", "oc-datasheet"], ["oc/datasheet"]), site("Look Up"),
                back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, title]]), subnav(SUB["Look Up"], label),
                f"# {title}", lede(lede_txt),
                about("Values are rounded for exam use. Physical constants: CODATA 2018 recommended values (NIST). Planetary data: NASA planetary fact sheets (public domain). Cosmological parameters: Planck 2018, rounded. Star and galaxy values are approximate and arranged for this site. Formulae are the ones this course uses; each links to the chapter where it is taught."),
                body, pagefoot([("Look Up", "← Back to Look Up"), ("00 Home", "⌂ Home")]))


def physics_sheet():
    rows = "\n".join(f"| {n} | ${s}$ | ${l}$ | {u} |" for s, n, v, u, l in CONSTANTS)
    pre = "| Prefix | Symbol | Factor |\n|---|---|---|\n" + "\n".join(f"| {a} | {b} | $10^{{{c}}}$ |" for a, b, c in [("tera", "T", 12), ("giga", "G", 9), ("mega", "M", 6), ("kilo", "k", 3), ("centi", "c", -2), ("milli", "m", -3), ("micro", "μ", -6), ("nano", "n", -9), ("pico", "p", -12)])
    f = [("Mechanics", [("Newton's second law", r"F = ma"), ("Momentum", r"p = mv"), ("Kinetic energy", r"E_k = \tfrac12 mv^2"), ("Centripetal acceleration", r"a = \frac{v^2}{r} = \omega^2 r"),
                        ("Angular speed", r"\omega = \frac{2\pi}{T}"), ("Angular momentum", r"L = I\omega = mvr"), ("Moment of inertia, uniform sphere", r"I = \tfrac25 MR^2"), ("Pressure in a fluid", r"P = \rho g h")]),
         ("Gravitation", [("Newton's law of gravitation", r"F = \frac{GMm}{r^2}"), ("Gravitational field strength", r"g = \frac{GM}{r^2}"), ("Gravitational potential energy", r"E_p = -\frac{GMm}{r}"),
                          ("Escape speed", r"v_\text{esc} = \sqrt{\frac{2GM}{R}}"), ("Circular orbital speed", r"v = \sqrt{\frac{GM}{r}}")]),
         ("Thermal physics and radiation", [("Ideal gas", r"pV = NkT = nRT"), ("Mean kinetic energy of a particle", r"\tfrac32 kT"), ("Stefan–Boltzmann law", r"L = 4\pi R^2\sigma T^4"),
                                            ("Wien's displacement law", r"\lambda_\text{max} T = b"), ("Inverse-square law", r"F = \frac{L}{4\pi d^2}"), ("Photon energy", r"E = hf = \frac{hc}{\lambda}"), ("Conduction", r"q = k\frac{\mathrm{d}T}{\mathrm{d}z}")]),
         ("Electricity and magnetism", [("Coulomb's law", r"F = \frac{q_1q_2}{4\pi\varepsilon_0 r^2}"), ("Force on a moving charge", r"F = qvB\sin\theta"), ("Magnetic energy density", r"u_B = \frac{B^2}{2\mu_0}"),
                                        ("Radiation energy density", r"u = aT^4"), ("Gyroradius", r"r_g = \frac{p_\perp}{qB}"), ("Gyrofrequency", r"\nu_g = \frac{qB}{2\pi m}")]),
         ("Waves and relativity", [("Wave speed", r"v = f\lambda"), ("Doppler shift (v ≪ c)", r"\frac{\Delta\lambda}{\lambda} = \frac{v_r}{c}"), ("Lorentz factor", r"\gamma = \frac{1}{\sqrt{1-v^2/c^2}}"),
                                   ("Relativistic energy", r"E = \gamma mc^2"), ("Energy and momentum", r"E^2 = p^2c^2 + m^2c^4")]),
         ("Quantum and nuclear", [("de Broglie wavelength", r"\lambda = \frac{h}{p}"), ("Uncertainty principle", r"\Delta x\,\Delta p \geq \frac{\hbar}{2}"), ("Hydrogen energy levels", r"E_n = -\frac{13.6\ \text{eV}}{n^2}"),
                                  ("Boltzmann factor", r"\frac{n_2}{n_1} = \frac{g_2}{g_1}e^{-\Delta E/kT}"), ("Mass–energy", r"E = \Delta m\,c^2"), ("Radioactive decay", r"N = N_0 e^{-\lambda t}")]),
         ("Maths", [("Volume of a sphere", r"V = \tfrac43\pi r^3"), ("Surface area of a sphere", r"A = 4\pi r^2"), ("Area of an ellipse", r"A = \pi ab"), ("Ellipse", r"b = a\sqrt{1-e^2}"),
                    ("Small angles (radians)", r"\sin\theta \approx \tan\theta \approx \theta"), ("Logarithms", r"\log(ab) = \log a + \log b"), ("Binomial approximation", r"(1+x)^n \approx 1 + nx \text{ for } x \ll 1")])]
    fs = "\n\n".join(f"### {g}\n| Quantity | Formula |\n|---|---|\n" + "\n".join(f"| {a} | ${b}$ |" for a, b in L) for g, L in f)
    body = f"## Fundamental constants\n| Quantity | Symbol | Value | Unit |\n|---|---|---|---|\n{rows}\n\n## Prefixes\n{pre}\n\n## Formulae\n{fs}\n\n## Unit conversions\n| | |\n|---|---|\n| 1 eV | $1.60\\times10^{{-19}}$ J |\n| 1 bar | $10^5$ Pa |\n| 1 atm | $1.01\\times10^5$ Pa |\n| 0 °C | 273.15 K |\n| 1 rad | 57.3° |\n| 1″ (arcsecond) | $4.85\\times10^{{-6}}$ rad |"
    return _sheet("Physics Data Sheet", "Constants, prefixes, unit conversions and the general physics formulae you can use in every paper.", body, "Physics Data")


def astro_sheet():
    rows = "\n".join(f"| {n} | ${s}$ | ${l}$ | {u} |" for s, n, v, u, l in ASTRO)
    f = [("Distances and brightness (chapters 1–2)", [("Parallax distance", r"d\ (\text{pc}) = \frac{1}{p\ (\text{arcsec})}", 2), ("Magnitudes", r"m_1 - m_2 = -2.5\log_{10}\frac{F_1}{F_2}", 2), ("Distance modulus", r"m - M = 5\log_{10}\frac{d}{10\ \text{pc}} + A", 2),
                                                  ("Small-angle formula", r"\theta = \frac{D}{d}", 2), ("Proper motion", r"v_t = 4.74\,\mu d\ \text{km s}^{-1}", 2)]),
         ("Gravity and orbits (chapters 3–4, 7)", [("Kepler's third law", r"P^2 = \frac{4\pi^2}{G(M+m)}a^3", 3), ("Solar units", r"P_\text{yr}^2 = \frac{a_\text{AU}^3}{M/M_\odot}", 3), ("Vis-viva", r"v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)", 3),
                                                   ("Tidal acceleration", r"a_t \approx \frac{2GMR}{d^3}", 4), ("Schwarzschild radius", r"R_S = \frac{2GM}{c^2}", 4), ("Radial-velocity amplitude", r"K = \left(\frac{2\pi G}{P}\right)^{1/3}\frac{m_p\sin i}{M_\star^{2/3}}", 7),
                                                   ("Transit depth", r"\delta = (R_p/R_\star)^2", 7)]),
         ("Light and telescopes (chapters 5, 8–10)", [("Stefan–Boltzmann", r"L = 4\pi R^2\sigma T^4", 5), ("Wien's law", r"\lambda_\text{max} = \frac{b}{T}", 5), ("Planck function", r"B_\lambda = \frac{2hc^2}{\lambda^5}\frac{1}{e^{hc/\lambda kT}-1}", 5),
                                                      ("Equilibrium temperature", r"T_\text{eq} = T_\star\sqrt{\frac{R_\star}{2d}}(1-A)^{1/4}", 6), ("Diffraction limit", r"\theta = 1.22\frac{\lambda}{D}", 8), ("Rydberg formula", r"\frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)", 10),
                                                      ("Saha equation (form)", r"\frac{n_{i+1}n_e}{n_i} \propto T^{3/2}e^{-\chi/kT}", 10)]),
         ("Stars (chapters 11–16)", [("Mass–luminosity", r"L \propto M^{3.5}", 11), ("Main-sequence lifetime", r"t \approx 10\ \text{Gyr}\left(\frac{M}{M_\odot}\right)^{-2.5}", 15), ("Kelvin–Helmholtz time", r"t_{KH} = \frac{GM^2}{RL}", 12),
                                     ("Hydrostatic equilibrium", r"\frac{dP}{dr} = -\frac{Gm(r)\rho}{r^2}", 13), ("Free-fall time", r"t_\text{ff} = \sqrt{\frac{3\pi}{32G\rho}}", 13), ("White-dwarf mass–radius", r"R \propto M^{-1/3}", 14),
                                     ("Chandrasekhar mass", r"M_{Ch} \approx 1.4\,M_\odot", 14), ("Pulsar spin-down age", r"\tau_c = \frac{P}{2\dot P}", 16)]),
         ("High-energy astrophysics (chapters 17–20)", [("Larmor formula", r"P = \frac{q^2a^2}{6\pi\varepsilon_0c^3}", 17), ("Synchrotron power", r"P = \tfrac43\sigma_Tc\gamma^2\beta^2u_B", 18), ("Inverse Compton", r"\langle\varepsilon\rangle \approx \tfrac43\gamma^2\varepsilon_0", 18),
                                                        ("Spectral index", r"\alpha = \frac{p-1}{2}", 18), ("Accretion luminosity", r"L = \frac{GM\dot M}{R} = \eta\dot Mc^2", 19), ("Eddington luminosity", r"L_{Edd} = \frac{4\pi GMm_pc}{\sigma_T}", 19),
                                                        ("Alfvén speed", r"v_A = \frac{B}{\sqrt{\mu_0\rho}}", 20), ("Hillas criterion", r"E_\text{max} \approx ZeBRc", 20)]),
         ("Galaxies and cosmology (chapters 21–24)", [("Circular speed", r"v^2 = \frac{GM(r)}{r}", 21), ("Virial mass", r"M \approx \frac{\sigma^2R}{G}", 22), ("Einstein radius", r"\theta_E = \sqrt{\frac{4GM}{c^2}\frac{D_{LS}}{D_LD_S}}", 22),
                                                      ("Superluminal speed", r"\beta_\text{app} = \frac{\beta\sin\theta}{1-\beta\cos\theta}", 23), ("Hubble's law", r"v = H_0d", 22), ("Redshift and scale factor", r"1 + z = \frac{1}{a}", 24),
                                                      ("Critical density", r"\rho_c = \frac{3H^2}{8\pi G}", 24), ("Friedmann equation", r"H^2 = \frac{8\pi G\rho}{3} - \frac{kc^2}{a^2} + \frac{\Lambda c^2}{3}", 24)])]
    fs = "\n\n".join(f"### {g}\n| Quantity | Formula | Chapter |\n|---|---|---|\n" + "\n".join(f"| {a} | ${b}$ | [[{c:02d} Equations\\|{c}]] |" for a, b, c in L) for g, L in f)
    body = f"## Astronomical constants and data\n| Quantity | Symbol | Value | Unit |\n|---|---|---|---|\n{rows}\n\nStars, galaxies, cosmological parameters, spectral lines and planets: see the [[Data Book]].\n\n## Formulae\n{fs}\n\n## Useful numbers\n| | |\n|---|---|\n| $GM_\\odot$ | $1.327\\times10^{{20}}$ m³ s⁻² |\n| 1 pc | 206 265 AU = 3.26 ly |\n| 1 Mpc | $3.09\\times10^{{22}}$ m |\n| Light-travel time for 1 AU | 499 s |\n| Hubble time $1/H_0$ ($H_0 = 70$) | 14.0 Gyr |\n| Eddington luminosity per solar mass | $1.26\\times10^{{31}}$ W |\n| Sun's mass-to-energy rate | $4.3\\times10^9$ kg s⁻¹ |"
    return _sheet("Astrophysics Data Sheet", "Astronomical units and constants, and every astrophysics formula in the course, with the chapter that teaches it.", body, "Astro Data")


def planet_page():
    P = "| Planet | Type | a (AU) | e | i (°) | P (days) | Day (h) | M (kg) | R (km) | ρ (kg m⁻³) | g (m s⁻²) | v_esc (km s⁻¹) | Bond albedo | Tilt (°) | T (K) | Moons | B (μT) |\n|" + "---|" * 17 + "\n"
    P += "\n".join(f"| {p['name']} | {p['kind']} | {p['a']} | {p['e']} | {p['i']} | {p['P']:,} | {p['rot']} | {sf(p['M'])} | {p['R']:,} | {p['rho']} | {p['g']} | {p['vesc']} | {p['A']} | {p['obl']} | {p['T']} | {p['moons']} | {p['B']} |" for p in PLANETS)
    M = "| Moon | Planet | a (km) | P (days) | R (km) | ρ (kg m⁻³) | Notes |\n|---|---|---|---|---|---|---|\n" + "\n".join(f"| {m['name']} | {m['host']} | {m['a']:,} | {m['P']} | {m['R']:,} | {m['rho']} | {m['note']} |" for m in MOONS)
    D = "| Dwarf planet | a (AU) | e | P (days) | R (km) | ρ (kg m⁻³) | Where |\n|---|---|---|---|---|---|---|\n" + "\n".join(f"| {d['name']} | {d['a']} | {d['e']} | {d['P']:,} | {d['R']:,} | {d['rho']} | {d['where']} |" for d in DWARFS)
    body = f"## Planets\n{P}\n\nNegative day lengths and periods mean retrograde rotation or orbit. B is the surface equatorial field.\n\n## Major moons\n{M}\n\n## Dwarf planets\n{D}\n\n## See them in 3D\n" + dv("astro3d", {"mode": "scale", "lab": True})
    return _book("Planetary Data", "Every planet, major moon and dwarf planet: orbits, sizes, densities, temperatures and fields.", body, "Planets")


def _book(title, lede_txt, body, label):
    return join(fm(["oc-wide", "oc-site", "oc-datasheet"], ["oc/databook"]), site("Look Up"),
                back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], ["Data Book", "Data Book"], [None, title]]), subnav(SUB["Data Book"], label),
                f"# {title}", lede(lede_txt),
                about("Values are rounded and approximate, collected for revision. Constants: CODATA 2018 (NIST). Planets: NASA planetary fact sheets. Cosmology: Planck 2018, rounded. Star and galaxy values are typical published figures, arranged for this site."),
                body, pagefoot([("Data Book", "← Back to the Data Book"), ("Look Up", "Look Up"), ("00 Home", "⌂ Home")]))


def data_book():
    out = {}
    D = "05 Data Sheets/Data Book/"
    out["05 Data Sheets/Data Book.md"] = join(fm(["oc-wide", "oc-site", "oc-hub"], ["oc/databook"]), site("Look Up"), back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, "Data Book"]]),
        subnav(SUB["Data Book"], "Overview"), "# Data Book", lede("Every table of numbers in the course in one place: constants and units, stars and the main sequence, the planets, galaxies and cosmology, and the electromagnetic spectrum. Use it alongside the two data sheets."),
        cards([["Constants and Units", "🔢", "Physical and astronomical constants, units, prefixes"], ["Stars and the Main Sequence", "⭐", "Spectral types, main-sequence table, bright and nearby stars"],
               ["Planetary Data", "🪐", "Planets, major moons and dwarf planets"], ["Galaxies and Cosmology", "🌌", "Local galaxies and clusters, cosmological parameters"],
               ["Spectrum and Lines", "🌈", "EM bands, photon energies and key spectral lines"], ["Physics Data Sheet", "📋", "General physics formulae"], ["Astrophysics Data Sheet", "🌠", "Every astrophysics formula, by chapter"]]),
        pagefoot([("Look Up", "← Back to Look Up"), ("00 Home", "⌂ Home")]))
    c = "| Quantity | Symbol | Value | Unit |\n|---|---|---|---|\n" + "\n".join(f"| {n} | ${s}$ | ${l}$ | {u} |" for s, n, v, u, l in CONSTANTS)
    a = "| Quantity | Symbol | Value | Unit |\n|---|---|---|---|\n" + "\n".join(f"| {n} | ${s}$ | ${l}$ | {u} |" for s, n, v, u, l in ASTRO)
    pre = "| Prefix | Symbol | Factor |\n|---|---|---|\n" + "\n".join(f"| {x} | {y} | $10^{{{z}}}$ |" for x, y, z in [("exa", "E", 18), ("peta", "P", 15), ("tera", "T", 12), ("giga", "G", 9), ("mega", "M", 6), ("kilo", "k", 3), ("milli", "m", -3), ("micro", "μ", -6), ("nano", "n", -9), ("pico", "p", -12), ("femto", "f", -15)])
    conv = "| | |\n|---|---|\n" + "\n".join(f"| {x} | {y} |" for x, y in [("1 AU", "$1.496\\times10^{11}$ m = 499 light seconds"), ("1 pc", "206 265 AU = 3.26 ly = $3.09\\times10^{16}$ m"), ("1 ly", "$9.46\\times10^{15}$ m = 63 240 AU"),
        ("1 eV", "$1.60\\times10^{-19}$ J; a photon of 1 eV has λ = 1240 nm"), ("1 keV", "$1.16\\times10^{7}$ K (kT)"), ("1 Jy (jansky)", "$10^{-26}$ W m⁻² Hz⁻¹"), ("1 erg", "$10^{-7}$ J"), ("1 G (gauss)", "$10^{-4}$ T"),
        ("1 rad", "57.3° = 206 265″"), ("1 Å (ångström)", "$10^{-10}$ m = 0.1 nm"), ("1 barn", "$10^{-28}$ m²")])
    out[D + "Constants and Units.md"] = _book("Constants and Units", "Physical and astronomical constants, unit conversions and prefixes.", f"## Physical constants\n{c}\n\n## Astronomical constants\n{a}\n\n## Conversions\n{conv}\n\n## Prefixes\n{pre}", "Constants")
    ms = "| Type | T_eff (K) | M (M☉) | R (R☉) | L (L☉) | M_V |\n|---|---|---|---|---|---|\n" + "\n".join(f"| {t} | {T:,} | {M} | {R} | {L:g} | {mv} |" for t, T, M, R, L, mv in MAIN_SEQUENCE)
    sp = "| Class | Colour | T_eff (K) | Strongest lines |\n|---|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} | {d} |" for a, b, c, d in [("O", "blue", "> 30 000", "He II, highly ionised atoms"), ("B", "blue-white", "10 000–30 000", "He I, hydrogen growing"),
        ("A", "white", "7500–10 000", "hydrogen Balmer lines strongest"), ("F", "yellow-white", "6000–7500", "hydrogen weakening, Ca II strengthening"), ("G", "yellow", "5200–6000", "Ca II H and K, many metal lines"),
        ("K", "orange", "3700–5200", "neutral metals, Ca II strong"), ("M", "red", "2400–3700", "TiO molecular bands")])
    lc = "| Class | Name | Example |\n|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} |" for a, b, c in [("Ia, Ib", "supergiants", "Betelgeuse, Rigel"), ("II", "bright giants", "Canopus"), ("III", "giants", "Arcturus, Aldebaran"), ("IV", "subgiants", "Procyon A"), ("V", "main sequence (dwarfs)", "Sun, Sirius A"), ("D", "white dwarfs", "Sirius B")])
    st = "| Star | Type | d (pc) | V | L (L☉) | T (K) | R (R☉) | Notes |\n|---|---|---|---|---|---|---|---|\n" + "\n".join(f"| {x['name']} | {x['sp']} | {'—' if x['name'] == 'Sun' else x['d']} | {x['V']} | {x['L']:g} | {x['T']:,} | {x['R']:g} | {x['note']} |" for x in STARS)
    out[D + "Stars and the Main Sequence.md"] = _book("Stars and the Main Sequence", "Spectral classes, luminosity classes, a main-sequence table and data for bright and nearby stars.",
        f"## Spectral classes\n{sp}\n\n## Luminosity classes\n{lc}\n\n## The main sequence\n{ms}\n\n## Bright and nearby stars\n{st}\n\n## See them in 3D\n" + dv("astro3d", {"mode": "stars", "lab": True}), "Stars")
    gx = "| Object | Type | d (Mpc) | Notes |\n|---|---|---|---|\n" + "\n".join(f"| {x['name']} | {x['type']} | {'—' if x['d'] == 0 else x['d']} | {x['note']} |" for x in GALAXIES)
    co = "| Quantity | Symbol | Value |\n|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} |" for a, b, c in COSMO)
    hist = "| Time after the Big Bang | Temperature | Event |\n|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} |" for a, b, c in [("10⁻³⁶–10⁻³² s", "~10²⁸ K", "inflation (proposed)"), ("10⁻⁶ s", "~10¹³ K", "quarks combine into protons and neutrons"),
        ("1 s", "10¹⁰ K", "neutrinos decouple; n/p ratio freezes out near 1/6"), ("3 min", "10⁹ K", "nucleosynthesis: helium-4 (Y ≈ 0.25), deuterium, lithium"), ("50 000 yr", "~10⁴ K", "matter–radiation equality"),
        ("380 000 yr", "3000 K", "recombination; CMB released (z ≈ 1090)"), ("~0.2–1 Gyr", "~60–20 K (CMB)", "first stars and galaxies; reionisation"), ("~9 Gyr", "3.9 K", "Sun forms"), ("13.8 Gyr", "2.725 K", "today")])
    out[D + "Galaxies and Cosmology.md"] = _book("Galaxies and Cosmology", "Nearby galaxies and clusters, cosmological parameters and a timeline of the Universe.",
        f"## Galaxies and clusters\n{gx}\n\n## Cosmological parameters\n{co}\n\n## A short history of the Universe\n{hist}\n\n## See them in 3D\n" + dv("astro3d", {"mode": "cosmo", "lab": True}), "Galaxies")
    bd = "| Band | Wavelength | Photon energy | Blackbody T peaking here | Typical sources |\n|---|---|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} | {d} | {e} |" for a, b, c, d, e in BANDS)
    ln = "| Line | Wavelength or energy | Origin |\n|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} |" for a, b, c in LINES)
    at = "| Window | Reaches the ground? | Observed from |\n|---|---|---|\n" + "\n".join(f"| {a} | {b} | {c} |" for a, b, c in [("Radio (1 cm–10 m)", "yes", "ground-based dishes and arrays"), ("Sub-mm / far-IR", "partly, from high dry sites", "Atacama, Mauna Kea, aircraft, space"),
        ("Near-IR", "in windows", "large ground telescopes, space"), ("Visible", "yes", "ground and space"), ("Ultraviolet", "no (ozone)", "space"), ("X-ray", "no", "space (grazing-incidence mirrors)"), ("Gamma ray", "no, but showers in the air", "space; Cherenkov telescopes on the ground for TeV")])
    out[D + "Spectrum and Lines.md"] = _book("Spectrum and Lines", "The electromagnetic bands, the atmospheric windows, and the spectral lines that appear throughout the course.",
        f"## Electromagnetic bands\n{bd}\n\n## Atmospheric windows\n{at}\n\n## Key spectral lines\n{ln}", "Spectrum")
    return out


def pages(CHS, S):
    out = {}
    out["02 Definitions/All Definitions.md"] = _ref("All Definitions", "Definitions", "One chapter of definitions at a time. Pick a chapter chip, or search every chapter at once.")
    out["03 Equations/All Equations.md"] = _ref("All Equations", "Equations", "Every equation in the course with what each symbol means and when to use it. Pick a chapter or search them all.")
    rows = []
    for n, C in sorted(CHS.items()):
        if C["derivs"]:
            rows.append(f"## Chapter {n} · {C['title']}\n" + "\n".join(f"- [[{n:02d} Derivations#{d['name']}|{d['name']}]] → {d['goal']}" for d in C["derivs"]))
    out["04 Derivations/Derivation Index.md"] = join(fm(["oc-wide", "oc-site"], ["oc/derivations"]), site("Chapters"), back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, "Derivation Index"]]),
                                                     subnav(SUB["Chapters"], "Derivations"), "# Derivation Index", lede(f"All {S['derivs']} derivations, chapter by chapter. Practise them in [[Build the Derivation]]."),
                                                     "\n\n".join(rows), pagefoot([("Chapters", "← Back to Chapters"), ("00 Home", "⌂ Home")]))
    out["05 Data Sheets/Physics Data Sheet.md"] = physics_sheet()
    out["05 Data Sheets/Astrophysics Data Sheet.md"] = astro_sheet()
    out["05 Data Sheets/Data Book/Planetary Data.md"] = planet_page()
    out.update(data_book())
    return out


def explore_json(CHS):
    mind = {}
    strip = lambda s: re.sub(r"\[\[[^|\]]*\|([^\]]+)\]\]", r"\1", s).replace("[[", "").replace("]]", "").replace("**", "")
    for n, C in sorted(CHS.items()):
        br, links = [], []
        for h, body in re.findall(r"^## (.+?)\n(.*?)(?=^## |\Z)", C["simple"], flags=re.S | re.M):
            if re.match(r"Common mistakes", h):
                continue
            if re.match(r"Links to related", h):
                for m in re.finditer(r"^- \[\[(\d+) Simple Notes\|[^·]*· ([^\]]+)\]\]:\s*(.+)$", body, flags=re.M):
                    links.append({"n": int(m.group(1)), "t": m.group(2).strip(), "why": m.group(3).strip()})
                continue
            pts = [strip(re.sub(r"^- ", "", x)).strip() for x in body.split("\n") if x.startswith("- ")]
            leaves = [m.group(1) for m in re.finditer(r"\[\[[^|\]]*\|([^\]]+)\]\]", body)][:3] or [p[:30] + "…" for p in pts[:2]]
            t = re.sub(r"\s*\(\d+\.\d+\)\s*$", "", h)
            br.append({"t": t, "h": h, "leaves": leaves, "pts": pts})
        mind[str(n)] = {"title": C["title"], "page": f"{n:02d} Simple Notes", "branches": br, "links": links}
    return {"mind": mind, "motd": [], "timeline": []}
