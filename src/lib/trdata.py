"""Question pools for the generic trainer engine: _Data/tr/<id>.json {title, mode, about, items}."""
import random, re
import numeric
from data import PLANETS, MOONS, DWARFS, CONSTANTS, ASTRO, STARS, GALAXIES, MAIN_SEQUENCE, LINES, BANDS
from numeric import sf

COMMAND_WORDS = [
    ("State", "Give a short answer with no explanation."),
    ("Define", "Give the precise meaning of a term."),
    ("Describe", "Say what happens or what something is like, step by step, without explaining why."),
    ("Explain", "Give reasons or causes: say why or how something happens."),
    ("Calculate", "Work out a number from given data, showing the working and giving units."),
    ("Estimate", "Work out an approximate value, using sensible assumptions and rounded values."),
    ("Derive", "Start from stated principles and show each algebraic step to reach the result."),
    ("Show that", "Prove the given result is correct, showing every step; the answer is given so the method earns the marks."),
    ("Sketch", "Draw an approximate graph or diagram showing the key features, shapes and labels, not to scale."),
    ("Suggest", "Apply what you know to an unfamiliar situation; more than one answer may be acceptable."),
    ("Compare", "Give similarities and differences between two things, point by point."),
    ("Evaluate", "Weigh up evidence or arguments and reach a supported judgement."),
    ("Discuss", "Present the key points for and against, with evidence, and reach a conclusion."),
    ("Outline", "Set out the main points briefly, without detail."),
    ("Justify", "Give evidence or reasons that support a statement or a choice."),
    ("Determine", "Find a value or answer, usually from data or a graph, by a definite method."),
    ("Predict", "Say what you expect to happen, based on a model or pattern."),
    ("Identify", "Pick out or name something from information given."),
    ("Deduce", "Draw a conclusion from the information given, by reasoning."),
    ("Order of magnitude", "Give the power of ten closest to the answer."),
]

REARRANGE = [
    ("P^2 = \\frac{4\\pi^2}{GM}a^3", "M", "M = \\frac{4\\pi^2 a^3}{G P^2}", ["M = \\frac{4\\pi^2 P^2}{G a^3}", "M = \\frac{G P^2}{4\\pi^2 a^3}", "M = \\frac{4\\pi^2 a^2}{G P^3}"]),
    ("P^2 = \\frac{4\\pi^2}{GM}a^3", "a", "a = \\left(\\frac{GMP^2}{4\\pi^2}\\right)^{1/3}", ["a = \\left(\\frac{4\\pi^2 P^2}{GM}\\right)^{1/3}", "a = \\frac{GMP^2}{4\\pi^2}", "a = \\left(\\frac{GMP^2}{4\\pi^2}\\right)^{2/3}"]),
    ("v_{esc} = \\sqrt{\\frac{2GM}{R}}", "R", "R = \\frac{2GM}{v_{esc}^2}", ["R = \\frac{v_{esc}^2}{2GM}", "R = \\sqrt{\\frac{2GM}{v_{esc}}}", "R = \\frac{GM}{2v_{esc}^2}"]),
    ("R_S = \\frac{2GM}{c^2}", "M", "M = \\frac{R_S c^2}{2G}", ["M = \\frac{2G}{R_S c^2}", "M = \\frac{R_S c}{2G}", "M = \\frac{2GR_S}{c^2}"]),
    ("v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)", "a", "a = \\left(\\frac{2}{r} - \\frac{v^2}{GM}\\right)^{-1}", ["a = \\frac{2}{r} - \\frac{v^2}{GM}", "a = \\left(\\frac{v^2}{GM} - \\frac{2}{r}\\right)^{-1}", "a = \\frac{GM}{v^2} - \\frac{r}{2}"]),
    ("L = 4\\pi R^2 \\sigma T^4", "R", "R = \\sqrt{\\frac{L}{4\\pi\\sigma T^4}}", ["R = \\frac{L}{4\\pi\\sigma T^4}", "R = \\sqrt{\\frac{4\\pi\\sigma T^4}{L}}", "R = \\left(\\frac{L}{4\\pi\\sigma}\\right)^{1/4}"]),
    ("L = 4\\pi R^2 \\sigma T^4", "T", "T = \\left(\\frac{L}{4\\pi R^2\\sigma}\\right)^{1/4}", ["T = \\frac{L}{4\\pi R^2\\sigma}", "T = \\left(\\frac{4\\pi R^2\\sigma}{L}\\right)^{1/4}", "T = \\sqrt{\\frac{L}{4\\pi R^2\\sigma}}"]),
    ("F = \\frac{L}{4\\pi d^2}", "d", "d = \\sqrt{\\frac{L}{4\\pi F}}", ["d = \\frac{L}{4\\pi F}", "d = \\sqrt{\\frac{4\\pi F}{L}}", "d = \\left(\\frac{L}{4\\pi F}\\right)^{1/4}"]),
    ("\\lambda_{max} = \\frac{b}{T}", "T", "T = \\frac{b}{\\lambda_{max}}", ["T = b\\lambda_{max}", "T = \\frac{\\lambda_{max}}{b}", "T = \\frac{1}{b\\lambda_{max}}"]),
    ("m - M = 5\\log_{10}\\left(\\frac{d}{10\\,\\text{pc}}\\right)", "d", "d = 10^{(m-M+5)/5}\\,\\text{pc}", ["d = 10^{(m-M)/5}\\,\\text{pc}", "d = 10^{(M-m+5)/5}\\,\\text{pc}", "d = 10^{(m-M+5)/2.5}\\,\\text{pc}"]),
    ("m_1 - m_2 = -2.5\\log_{10}\\frac{F_1}{F_2}", "F_1/F_2", "\\frac{F_1}{F_2} = 10^{-0.4(m_1-m_2)}", ["\\frac{F_1}{F_2} = 10^{0.4(m_1-m_2)}", "\\frac{F_1}{F_2} = 2.5^{m_1-m_2}", "\\frac{F_1}{F_2} = 10^{-2.5(m_1-m_2)}"]),
    ("d = \\frac{1}{p}", "p", "p = \\frac{1}{d}", ["p = d", "p = d^2", "p = \\frac{1}{d^2}"]),
    ("\\frac{v_r}{c} = \\frac{\\Delta\\lambda}{\\lambda_0}", "\\lambda_0", "\\lambda_0 = \\frac{c\\Delta\\lambda}{v_r}", ["\\lambda_0 = \\frac{v_r\\Delta\\lambda}{c}", "\\lambda_0 = \\frac{v_r}{c\\Delta\\lambda}", "\\lambda_0 = c v_r\\Delta\\lambda"]),
    ("\\theta = 1.22\\frac{\\lambda}{D}", "D", "D = 1.22\\frac{\\lambda}{\\theta}", ["D = \\frac{\\theta}{1.22\\lambda}", "D = 1.22\\lambda\\theta", "D = \\frac{1.22\\theta}{\\lambda}"]),
    ("E = \\frac{hc}{\\lambda}", "\\lambda", "\\lambda = \\frac{hc}{E}", ["\\lambda = \\frac{E}{hc}", "\\lambda = hcE", "\\lambda = \\frac{h}{cE}"]),
    ("t_{ff} = \\sqrt{\\frac{3\\pi}{32G\\rho}}", "\\rho", "\\rho = \\frac{3\\pi}{32 G t_{ff}^2}", ["\\rho = \\frac{32 G t_{ff}^2}{3\\pi}", "\\rho = \\sqrt{\\frac{3\\pi}{32G t_{ff}}}", "\\rho = \\frac{3\\pi t_{ff}^2}{32G}"]),
    ("t_{KH} = \\frac{GM^2}{RL}", "L", "L = \\frac{GM^2}{R\\,t_{KH}}", ["L = \\frac{R\\,t_{KH}}{GM^2}", "L = GM^2 R\\,t_{KH}", "L = \\frac{GM}{R\\,t_{KH}}"]),
    ("E = \\Delta m\\,c^2", "\\Delta m", "\\Delta m = \\frac{E}{c^2}", ["\\Delta m = Ec^2", "\\Delta m = \\frac{c^2}{E}", "\\Delta m = \\frac{E}{c}"]),
    ("\\frac{n_2}{n_1} = \\frac{g_2}{g_1}e^{-\\Delta E/kT}", "T", "T = \\frac{\\Delta E}{k\\ln\\left(\\frac{g_2 n_1}{g_1 n_2}\\right)}", ["T = \\frac{\\Delta E}{k}\\ln\\left(\\frac{g_2 n_1}{g_1 n_2}\\right)", "T = \\frac{k\\ln(g_2 n_1/g_1 n_2)}{\\Delta E}", "T = -\\frac{\\Delta E}{k\\ln(g_2/g_1)}"]),
    ("L_{Edd} = \\frac{4\\pi G M m_p c}{\\sigma_T}", "M", "M = \\frac{L_{Edd}\\sigma_T}{4\\pi G m_p c}", ["M = \\frac{4\\pi G m_p c}{L_{Edd}\\sigma_T}", "M = \\frac{L_{Edd}}{4\\pi G m_p c\\sigma_T}", "M = \\frac{L_{Edd}\\sigma_T c}{4\\pi G m_p}"]),
    ("L = \\eta\\dot M c^2", "\\dot M", "\\dot M = \\frac{L}{\\eta c^2}", ["\\dot M = \\frac{\\eta L}{c^2}", "\\dot M = L\\eta c^2", "\\dot M = \\frac{\\eta c^2}{L}"]),
    ("L_{acc} = \\frac{GM\\dot M}{R}", "R", "R = \\frac{GM\\dot M}{L_{acc}}", ["R = \\frac{L_{acc}}{GM\\dot M}", "R = GM\\dot M L_{acc}", "R = \\sqrt{\\frac{GM\\dot M}{L_{acc}}}"]),
    ("r_g = \\frac{p}{qB}", "B", "B = \\frac{p}{q r_g}", ["B = \\frac{q r_g}{p}", "B = \\frac{r_g}{pq}", "B = p q r_g"]),
    ("\\nu_g = \\frac{eB}{2\\pi m_e}", "B", "B = \\frac{2\\pi m_e\\nu_g}{e}", ["B = \\frac{e}{2\\pi m_e\\nu_g}", "B = \\frac{e\\nu_g}{2\\pi m_e}", "B = 2\\pi e m_e\\nu_g"]),
    ("v_A = \\frac{B}{\\sqrt{\\mu_0\\rho}}", "\\rho", "\\rho = \\frac{B^2}{\\mu_0 v_A^2}", ["\\rho = \\frac{\\mu_0 v_A^2}{B^2}", "\\rho = \\frac{B}{\\mu_0 v_A}", "\\rho = \\frac{B^2 v_A^2}{\\mu_0}"]),
    ("M = \\frac{v^2 r}{G}", "v", "v = \\sqrt{\\frac{GM}{r}}", ["v = \\frac{GM}{r}", "v = \\sqrt{\\frac{r}{GM}}", "v = \\sqrt{GMr}"]),
    ("v = H_0 d", "d", "d = \\frac{v}{H_0}", ["d = vH_0", "d = \\frac{H_0}{v}", "d = \\frac{1}{vH_0}"]),
    ("1 + z = \\frac{1}{a}", "a", "a = \\frac{1}{1+z}", ["a = 1 + z", "a = \\frac{1}{z} - 1", "a = 1 - z"]),
    ("\\rho_c = \\frac{3H^2}{8\\pi G}", "H", "H = \\sqrt{\\frac{8\\pi G\\rho_c}{3}}", ["H = \\frac{8\\pi G\\rho_c}{3}", "H = \\sqrt{\\frac{3}{8\\pi G\\rho_c}}", "H = \\left(\\frac{8\\pi G\\rho_c}{3}\\right)^2"]),
    ("T \\propto \\frac{1}{a}", "a", "a = \\frac{T_0}{T}", ["a = \\frac{T}{T_0}", "a = T T_0", "a = \\left(\\frac{T_0}{T}\\right)^2"]),
    ("\\tau_c = \\frac{P}{2\\dot P}", "\\dot P", "\\dot P = \\frac{P}{2\\tau_c}", ["\\dot P = \\frac{2\\tau_c}{P}", "\\dot P = 2P\\tau_c", "\\dot P = \\frac{P\\tau_c}{2}"]),
    ("\\theta_E = \\sqrt{\\frac{4GM}{c^2}\\frac{D_{LS}}{D_L D_S}}", "M", "M = \\frac{\\theta_E^2 c^2 D_L D_S}{4G D_{LS}}", ["M = \\frac{\\theta_E c^2 D_L D_S}{4G D_{LS}}", "M = \\frac{4G D_{LS}}{\\theta_E^2 c^2 D_L D_S}", "M = \\frac{\\theta_E^2 c^2 D_{LS}}{4G D_L D_S}"]),
]

# (quantity, depends on, exponent, chapter)
SCALING = [
    ("the orbital period", "the semi-major axis", 1.5, 3), ("the circular orbital speed", "the orbital radius", -0.5, 3), ("the escape speed (fixed mass)", "the radius", -0.5, 3),
    ("the tidal acceleration", "the distance to the perturber", -3, 4), ("the Schwarzschild radius", "the mass", 1, 4), ("the mean density inside the Schwarzschild radius", "the black-hole mass", -2, 4),
    ("the flux received", "the distance to the star", -2, 2), ("the parallax angle", "the distance", -1, 2), ("the luminosity of a star", "its radius (same temperature)", 2, 5),
    ("the luminosity of a star", "its surface temperature (same radius)", 4, 5), ("the peak wavelength", "the temperature", -1, 5), ("the radiation pressure", "the temperature", 4, 5),
    ("the equilibrium temperature of a planet", "its distance from the star", -0.5, 6), ("the transit depth", "the planet's radius", 2, 7), ("the radial-velocity amplitude", "the planet's mass", 1, 7),
    ("the light collected by a telescope", "its aperture diameter", 2, 8), ("the diffraction limit (angle)", "the aperture diameter", -1, 8), ("the exposure time for a given S/N", "the S/N wanted", 2, 8),
    ("the main-sequence luminosity", "the stellar mass", 3.5, 11), ("the main-sequence lifetime", "the stellar mass", -2.5, 15), ("the Kelvin–Helmholtz time", "the stellar mass (fixed R and L)", 2, 12),
    ("the free-fall time", "the density", -0.5, 13), ("the photon diffusion time", "the stellar radius (fixed mean free path)", 2, 13), ("the central temperature", "M/R", 1, 13),
    ("the white-dwarf radius", "its mass", -1 / 3, 14), ("the degeneracy pressure (non-relativistic)", "the electron density", 5 / 3, 14), ("the Jeans mass", "the temperature (fixed density)", 1.5, 15),
    ("the spin period after collapse", "the radius", 2, 16), ("the magnetic field after collapse", "the radius", -2, 16), ("the Larmor power", "the acceleration", 2, 17),
    ("the synchrotron power", "the Lorentz factor", 2, 18), ("the synchrotron power", "the field strength", 2, 18), ("the synchrotron cooling time", "the electron energy", -1, 18),
    ("the Eddington luminosity", "the mass", 1, 19), ("the Hillas maximum energy", "the size of the accelerator", 1, 20), ("the gyroradius", "the field strength", -1, 20),
    ("the enclosed mass (flat rotation curve)", "the radius", 1, 22), ("the luminosity (Tully–Fisher)", "the rotation speed", 4, 22), ("the CMB temperature", "the scale factor", -1, 24),
    ("the matter density", "the scale factor", -3, 24), ("the radiation energy density", "the scale factor", -4, 24), ("the critical density", "the Hubble parameter", 2, 24),
]


def _frac(x):
    for s, v in (("½", 0.5), ("⅓", 1 / 3), ("¼", 0.25), ("⅛", 0.125), ("1/9", 1 / 9), ("1/16", 1 / 16), ("1/27", 1 / 27), ("1/64", 1 / 64)):
        if abs(x - v) < 1e-9:
            return s
    return sf(x, 3)


def _parse_where(where):
    """'where $T$ = time (s), $d$ = distance (m)' → [(sym, meaning)]"""
    w = re.sub(r"^where\s*", "", where or "")
    out = []
    for m in re.finditer(r"(\$[^$]+\$(?:\s*(?:and|,)\s*\$[^$]+\$)*)\s*=\s*(.+?)(?=,\s*\$|\.\s*$|\.\s+[A-Z]|$)", w):
        meaning = m.group(2).strip().rstrip(".")
        if 3 <= len(meaning) <= 120:
            out.append((m.group(1).strip(), meaning))
    return out


def build(chapters, cards_by_ch):
    R = random.Random(19)
    T = {}
    allc = sorted(chapters)

    def put(k, title, mode, about, items):
        for i, it in enumerate(items):
            it.setdefault("id", f"{k}-{i}")
        T[k] = {"title": title, "mode": mode, "about": about, "items": items}

    # ---- Recall
    put("t-flip", "Flashcard Flip", "flip", "Every flashcard in the course. Think of the answer, flip, then rate yourself.",
        [{"c": n, "q": q, "a": a, "tag": deck} for n in allc for deck, q, a in cards_by_ch[n]])
    put("t-define", "Define It", "type", "You get the term; write the definition. It is auto-marked against the key words and you can change the mark.",
        [{"c": n, "q": f"Define: **{t}**", "a": d, "pts": [x.strip() for x in re.split(r"(?<=[.;])\s+", d) if len(x.strip()) > 8][:3] or [d], "rows": 3} for n in allc for t, d in chapters[n]["defs"]])
    eqs = [(n, e) for n in allc for e in chapters[n]["eqns"]]
    items = []
    for n, e in eqs:
        others = [x for m, x in eqs if x["name"] != e["name"]]
        R.shuffle(others)
        opts = [f"$${e['latex']}$$"] + [f"$${x['latex']}$$" for x in others[:3]]
        items.append({"c": n, "q": f"Which is the equation for **{e['name']}**?", "opts": opts, "ans": 0, "ex": e["use"] or ""})
    put("t-eqrecall", "Equation Recall", "mcq", "Pick the right equation from four. The wrong options are real equations from elsewhere in the course.", items)
    pairs = [(n, e, s, m) for n, e in eqs for s, m in _parse_where(e["where"])]
    items = []
    for n, e, s, m in pairs:
        others = list({mm for _, _, ss, mm in pairs if mm != m})
        R.shuffle(others)
        items.append({"c": n, "q": f"In $${e['latex']}$$ what does {s} stand for?", "opts": [m] + others[:3], "ans": 0, "ex": f"From {e['name']}."})
    put("t-symbols", "Symbols and Units", "mcq", "Every symbol in every equation: what it means and its unit.", items)
    items = []
    for s, name, v, u, lx in CONSTANTS + ASTRO:
        items.append({"c": None, "q": f"What is the value of the {name.lower()} ({s})? Give it in {u}.", "ans": v, "tol": 0.025, "unit": u, "ans_text": f"${lx}$ {u}", "work": ["From the data sheet."]})
    for st in STARS[1:]:
        items.append({"c": 2, "q": f"About how far away is {st['name']}, in parsecs?", "ans": st["d"], "tol": 0.12, "unit": "pc", "ans_text": f"{st['d']} pc", "work": ["Data Book: bright and nearby stars."]})
        items.append({"c": 11, "q": f"What is the surface temperature of {st['name']}, in kelvin?", "ans": st["T"], "tol": 0.1, "unit": "K", "ans_text": f"{st['T']} K", "work": ["Data Book: bright and nearby stars."]})
    for t, Tk, M, Rr, Lm, MV in MAIN_SEQUENCE:
        items.append({"c": 11, "q": f"Roughly what is the surface temperature of a main-sequence {t} star, in kelvin?", "ans": Tk, "tol": 0.12, "unit": "K", "ans_text": f"{Tk} K", "work": ["Data Book: main-sequence table."]})
        items.append({"c": 11, "q": f"Roughly what is the mass of a main-sequence {t} star, in solar masses?", "ans": M, "tol": 0.15, "unit": "M_☉", "ans_text": f"{M} M☉", "work": ["Data Book: main-sequence table."]})
    for p in PLANETS:
        items.append({"c": 6, "q": f"What is the semi-major axis of {p['name']}'s orbit, in AU?", "ans": p["a"], "tol": 0.06, "unit": "AU", "ans_text": f"{p['a']} AU", "work": ["Data Book: planets."]})
    put("t-constants", "Constants and Data", "numeric", "Values from the data sheets and the Data Book. Within 2.5 % for constants; looser for star and planet data.", items)
    items = []
    skeys = [("T", "hottest surface", "coolest surface", 11), ("L", "highest luminosity", "lowest luminosity", 11), ("R", "largest radius", "smallest radius", 11),
             ("d", "greatest distance from us", "smallest distance from us", 2), ("V", "faintest apparent magnitude", "brightest apparent magnitude", 2)]
    for k, hi, lo, ch in skeys:
        for rep in range(8):
            four = R.sample(STARS[1:], 4)
            for lab, f in ((hi, max), (lo, min)):
                best = f(four, key=lambda x: x[k])
                if sum(1 for x in four if x[k] == best[k]) > 1:
                    continue
                items.append({"c": ch, "q": f"Which of these stars has the {lab}?", "opts": [best["name"]] + [x["name"] for x in four if x is not best], "ans": 0,
                              "ex": "; ".join(f"{x['name']} {sf(x[k], 3) if isinstance(x[k], float) else x[k]}" for x in sorted(four, key=lambda x: x[k], reverse=True))})
    for st in STARS:
        others = R.sample([x["name"] for x in STARS if x is not st], 3)
        items.append({"c": 11, "q": f"Which star fits this description: {st['note']}?", "opts": [st["name"]] + others, "ans": 0, "ex": f"{st['name']}: spectral type {st['sp']}, {st['T']} K."})
        sps = list({x["sp"] for x in STARS if x["sp"] != st["sp"]})
        R.shuffle(sps)
        items.append({"c": 10, "q": f"What is the spectral type of {st['name']}?", "opts": [st["sp"]] + sps[:3], "ans": 0, "ex": f"{st['name']}: {st['T']} K, {st['note']}."})
    for g in GALAXIES:
        others = R.sample([x["name"] for x in GALAXIES if x is not g], 3)
        items.append({"c": 22, "q": f"Which object fits this description: {g['note']}?", "opts": [g["name"]] + others, "ans": 0, "ex": f"{g['name']}: {g['type']}."})
        types = list({x["type"] for x in GALAXIES if x["type"] != g["type"]})
        R.shuffle(types)
        items.append({"c": 22, "q": f"What kind of object is {g['name']}?", "opts": [g["type"]] + types[:3], "ans": 0, "ex": (g["note"] if g["note"].startswith("z ") else g["note"][0].upper() + g["note"][1:]) + "."})
    for ln, wl, org in LINES:
        others = R.sample([x for x in LINES if x[0] != ln], 3)
        items.append({"c": 10, "q": f"Which line is at **{wl}**?", "opts": [ln] + [o[0] for o in others], "ans": 0, "ex": f"{ln}: {org}."})
        items.append({"c": 10, "q": f"What produces the **{ln}** line?", "opts": [org] + [o[2] for o in others], "ans": 0, "ex": f"{ln} at {wl}."})
    for bd in BANDS:
        others = R.sample([x for x in BANDS if x[0] != bd[0]], 3)
        items.append({"c": 9, "q": f"Which band covers wavelengths **{bd[1]}**?", "opts": [bd[0]] + [o[0] for o in others], "ans": 0, "ex": f"{bd[0]}: {bd[2]}; typical sources: {bd[4]}."})
    for p in PLANETS:
        kinds = ["terrestrial", "gas giant", "ice giant"]
        items.append({"c": 6, "q": f"What kind of planet is {p['name']}?", "opts": [p["kind"]] + [k for k in kinds if k != p["kind"]] + ["dwarf planet"], "ans": 0, "ex": f"{p['name']}: density {p['rho']} kg m⁻³."})
    put("t-bodies", "Object Facts", "mcq", "Stars, galaxies, spectral lines, wavebands and planets from the Data Book.", items)
    items = []
    for n in allc:
        for line in chapters[n]["source"].split("\n"):
            for m in re.finditer(r"\*\*([^*]{3,40})\*\*", line):
                sent = re.sub(r"^[-*>\s]+", "", line).strip()
                if len(sent) < 50 or len(sent) > 320 or "$" in m.group(1):
                    continue
                q = sent.replace(m.group(0), "_____", 1).replace("**", "")
                items.append({"c": n, "q": q, "a": m.group(1), "alts": [], "ex": sent.replace("**", "")})
    seen = set()
    items = [x for x in items if not (x["q"] in seen or seen.add(x["q"]))]
    put("t-cloze", "Fill the Gap", "cloze", "A sentence from the notes with the key word missing. Type it: spelling slips are forgiven.", items)
    put("t-tf", "True or False", "tf", "Quick-fire statements from every chapter, each with the reason.",
        [{"c": n, "s": t["s"], "t": t["t"], "ex": t["ex"]} for n in allc for t in chapters[n]["tf"]])
    mcqs = [{"c": n, "q": m["q"], "opts": m["opts"], "ans": m["ans"], "ex": m["ex"]} for n in allc for m in chapters[n]["mcq"]]
    put("t-speed", "Speed Round", "speed", "60 seconds. Answer as many multiple-choice questions as you can.", [dict(x) for x in mcqs])
    # ---- Understanding
    put("t-why", "Explain Why", "type", "Write the explanation. It is auto-marked against the model answer's key points; you can change the mark.",
        [{"c": n, "q": w["q"], "a": w["a"], "pts": [x.strip() for x in re.split(r"(?<=[.])\s+", w["a"]) if len(x.strip()) > 10], "rows": 5} for n in allc for w in chapters[n]["why"]])
    put("t-concept", "Concept Check", "mcq", "Multiple choice on the ideas in every chapter, with the reason for the right answer.", [dict(x) for x in mcqs])
    put("t-oddone", "Odd One Out", "mcq", "Which one doesn't belong? Read the reason after you choose.",
        [{"c": n, "q": "Which is the odd one out?", "opts": [o["odd"]] + [x for x in o["items"] if x != o["odd"]], "ans": 0, "ex": o["why"]} for n in allc for o in chapters[n]["oddone"]])
    put("t-classify", "Sort It", "classify", "Put each item into its group, then check. Eight items per round.",
        [{"c": n, "name": cl["name"], "cats": cl["cats"], "items": cl["items"]} for n in allc for cl in chapters[n]["classify"]])
    put("t-order", "Put It in Order", "order", "Click the steps in the right order.",
        [{"c": n, "name": o["name"], "steps": o["steps"]} for n in allc for o in chapters[n]["order"]])
    items = []
    for n in allc:
        cs = chapters[n]["cause"]
        for i, (a, b) in enumerate(cs):
            others = [y for j, (x, y) in enumerate(cs) if j != i]
            R.shuffle(others)
            if len(others) >= 3:
                items.append({"c": n, "q": f"What does this lead to? **{a}**", "opts": [b] + others[:3], "ans": 0, "ex": f"{a} → {b}."})
    put("t-cause", "Cause and Effect", "mcq", "Match each cause to what it leads to. The wrong options are real effects from the same chapter.", items)
    put("t-mistake", "Spot the Mistake", "type", "Each statement is wrong. Write what is wrong and the correct version.",
        [{"c": n, "q": f"What is wrong with this statement? *\"{w}\"*", "a": r, "pts": [r], "rows": 3} for n in allc for w, r in chapters[n]["mistakes"]])
    items = []
    comp = [("surface temperature", "T", "K", 11), ("luminosity", "L", "L☉", 11), ("radius", "R", "R☉", 11), ("distance", "d", "pc", 2)]
    stars = STARS[1:]
    for lab, k, u, ch in comp:
        for a in stars:
            for b in stars:
                if a["name"] < b["name"] and a[k] != b[k] and R.random() < 0.5:
                    hi = a if a[k] > b[k] else b
                    items.append({"c": ch, "q": f"Which has the higher {lab}: **{a['name']}** or **{b['name']}**?", "opts": [hi["name"], (b if hi is a else a)["name"]], "ans": 0,
                                  "ex": f"{a['name']} {sf(a[k]) if isinstance(a[k], float) else a[k]} {u}; {b['name']} {sf(b[k]) if isinstance(b[k], float) else b[k]} {u}."})
    for a in stars:
        for b in stars:
            if a["name"] < b["name"] and a["V"] != b["V"] and R.random() < 0.4:
                hi = a if a["V"] < b["V"] else b
                items.append({"c": 2, "q": f"Which looks brighter in our sky: **{a['name']}** or **{b['name']}**?", "opts": [hi["name"], (b if hi is a else a)["name"]], "ans": 0,
                              "ex": f"{a['name']} V = {a['V']}; {b['name']} V = {b['V']}. Smaller magnitude means brighter."})
    gal = [g for g in GALAXIES if g["d"] > 0]
    for a in gal:
        for b in gal:
            if a["name"] < b["name"] and a["d"] != b["d"]:
                hi = a if a["d"] > b["d"] else b
                items.append({"c": 22, "q": f"Which is farther away: **{a['name']}** or **{b['name']}**?", "opts": [hi["name"], (b if hi is a else a)["name"]], "ans": 0,
                              "ex": f"{a['name']} {a['d']} Mpc; {b['name']} {b['d']} Mpc."})
    for i, x in enumerate(MAIN_SEQUENCE):
        for y in MAIN_SEQUENCE[i + 1:]:
            if R.random() < 0.35:
                items.append({"c": 11, "q": f"On the main sequence, which is more massive: a **{x[0]}** star or a **{y[0]}** star?", "opts": [x[0], y[0]], "ans": 0,
                              "ex": f"{x[0]}: {x[2]} M☉, {x[1]} K; {y[0]}: {y[2]} M☉, {y[1]} K. Hotter main-sequence stars are more massive."})
    put("t-higher", "Higher or Lower", "mcq", "Compare two stars, galaxies or main-sequence types from the Data Book.", items)
    put("t-derive", "Build the Derivation", "order", "Click the steps of each derivation in order. Start and result are shown.",
        [{"c": n, "name": d["name"], "steps": d["steps"], "start": d["start"], "goal": d["goal"]} for n in allc for d in chapters[n]["derivs"]])
    items = []
    for n in allc:
        C = chapters[n]
        items.append({"c": n, "q": C["teach"] or f"Explain chapter {n} to a friend.", "a": C["meta"].get("oneline", ""), "pts": [p for x in C["spec"] for p in x["pts"]][:6], "rows": 8})
        for h, body in re.findall(r"^## (.+?)\n(.*?)(?=^## |\Z)", C["simple"], flags=re.S | re.M):
            bl = [re.sub(r"\[\[[^|\]]*\|([^\]]+)\]\]", r"\1", re.sub(r"^- ", "", x)).replace("[[", "").replace("]]", "") for x in body.split("\n") if x.startswith("- ")]
            if len(bl) >= 2 and not re.search(r"mistake|related|links", h, re.I):
                items.append({"c": n, "q": f"Explain in your own words: **{re.sub(r' *\(\d+\.\d+\)', '', h)}** (chapter {n})", "a": " ".join(bl), "pts": bl[:5], "rows": 6})
    put("t-teach", "Teach It Back", "type", "Explain a topic as if teaching a friend. It is auto-marked against the key points from the Simple Notes.", items)
    # ---- Calculation
    gen_items = {}
    for n in allc:
        for k in range(36):
            q = numeric.make(n, k, "tr")
            gen_items.setdefault(q["tr"], []).append(q)
            gen_items.setdefault("t-numeric", []).append(q)
    def numi(qs):
        return [{"c": q["ch"], "q": q["q"], "ans": q["ans"], "tol": q["tol"], "unit": q["unit"], "ans_text": q["ans_text"], "work": q["work"], "tag": q["topic"]} for q in qs]
    for k, title, about in [("t-numeric", "Numeric Drill", "Every kind of calculation in the course with fresh numbers. Within 3 % scores full marks; within 9 % scores half."),
                            ("t-kepler", "Orbits and Masses", "Kepler's third law, binary stars, exoplanets, mass functions and Sgr A*."),
                            ("t-gravity", "Gravity and Black Holes", "Escape speeds, tides, Schwarzschild radii, gravitational waves and the Eddington limit."),
                            ("t-tides", "Galaxies and Cosmology", "Rotation curves, the Hubble law, lensing, critical density and the early Universe."),
                            ("t-radiation", "Light and Spectra", "Photons, blackbodies, telescopes, spectral lines and Doppler shifts."),
                            ("t-interior", "Inside Stars", "Timescales, fusion, pressure, degeneracy, lifetimes and pulsars."),
                            ("t-plasma", "High-Energy Processes", "Radiation from charges, synchrotron, Compton scattering, accretion and cosmic rays."),
                            ("t-units", "Units and Distances", "AU, parsecs, light years, magnitudes and the distance modulus.")]:
        qs = gen_items.get(k, [])
        if k == "t-units":
            for n in allc:
                for j in range(12):
                    q = numeric.make(1 + j % 2, j // 2, f"u{n}")
                    if q["tr"] == "t-units":
                        qs.append(q)
        put(k, title, "numeric", about, numi(qs))
    put("t-rearrange", "Rearrange It", "mcq", "Make the variable in bold the subject of the equation.",
        [{"c": None, "q": f"Rearrange $${e}$$ to make $${v}$$ the subject.", "opts": [f"$${a}$$"] + [f"$${x}$$" for x in w], "ans": 0, "ex": ""} for e, v, a, w in REARRANGE])
    items = []
    for qty, dep, ex, ch in SCALING:
        for k in (2, 3, 4, 0.5):
            f = k ** ex
            wrong = sorted({k ** e2 for e2 in (ex * 2, -ex, ex / 2, 1, ex + 1) if abs(k ** e2 - f) > 1e-6}, key=lambda v: abs(v - f))[:3]
            if len(wrong) < 3:
                continue
            ks = _frac(k)
            items.append({"c": ch, "q": f"If {dep} is multiplied by {ks} (everything else fixed), what happens to {qty}?", "opts": [f"× {_frac(f)}"] + [f"× {_frac(w)}" for w in wrong], "ans": 0,
                          "ex": f"{qty[0].upper() + qty[1:]} ∝ ({dep})^{sf(ex, 2)}, so the factor is {ks}^{sf(ex, 2)} = {_frac(f)}."})
    put("t-scaling", "Scaling Laws", "mcq", "Proportional reasoning: if one thing changes, what happens to another?", items)
    # ---- Exam practice
    items = []
    for w, d in COMMAND_WORDS:
        others = R.sample([x for x in COMMAND_WORDS if x[0] != w], 3)
        items.append({"c": None, "q": f"What does the command word **{w}** ask you to do?", "opts": [d] + [o[1] for o in others], "ans": 0, "ex": f"{w}: {d}"})
        items.append({"c": None, "q": f"Which command word means: *{d}*", "opts": [w] + [o[0] for o in others], "ans": 0, "ex": f"{w}: {d}"})
    put("t-command", "Command Words", "mcq", "What each exam command word is asking for.", items)
    items = []
    for n in allc:
        for s in chapters[n]["short"]:
            ms = [m.replace("✓", "").strip() for m in s["ms"]]
            of = len(ms)
            for got in sorted({0 if of > 1 else 1, max(0, of - 1), of}):
                keep = sorted(R.sample(range(of), got)) if got else []
                if got == 0:
                    ans = "It is to do with " + re.sub(r"\[\d+\]", "", s["q"]).split(" ", 3)[-1].lower().rstrip(". ") + ", which is just what the question says."
                    why = "No mark point is made: the answer repeats the question without the required facts."
                else:
                    ans = " ".join(ms[i][0].upper() + ms[i][1:] + ("" if ms[i].endswith(".") else ".") for i in keep)
                    miss = [ms[i] for i in range(of) if i not in keep]
                    why = "Each point made earns its mark." + (f" Missing: {'; '.join(miss)}." if miss else " Every point is there.")
                items.append({"c": n, "q": re.sub(r"\s*\[\d+\]\s*$", "", s["q"]), "ans": ans, "ms": s["ms"], "of": of, "got": got, "why": why})
    put("t-examiner", "Mark It Yourself", "mark", "Be the examiner: read the student's answer and the mark scheme, then award the mark.", items)
    return T
