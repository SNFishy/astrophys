"""Object-of-the-day data (_Data/planets.json: stars, galaxies and planets) for the Home card, the 3D tour and the Study Ambience page."""
from data import PLANETS, STARS, GALAXIES

LOOK = {
    "Mercury": ("#9c9690", ["#8a847e", "#a39d96", "#7d7872"], True, None,
                "The smallest planet and the closest to the Sun. Its huge iron core fills most of its radius, and its 3:2 spin–orbit resonance gives it a solar day two Mercury years long."),
    "Venus": ("#e8c98a", ["#e9cf96", "#d9b878", "#efd9a6", "#d4b06c"], False, None,
              "Earth's near-twin in size, wrapped in a 92 bar CO₂ atmosphere. A runaway greenhouse keeps its surface hotter than Mercury's, and it spins slowly backwards."),
    "Earth": ("#3b82f6", ["#2f6fd6", "#3f8ae6", "#e8eef5", "#3f8ae6", "#2f6fd6"], False, None,
              "The densest planet and the only one with plate tectonics and liquid surface water. Its fast-spinning liquid outer core drives a strong dipole magnetic field."),
    "Mars": ("#c1440e", ["#b5502a", "#c8643a", "#a9481f", "#d07a52"], True, None,
             "A small, cold desert world with the largest volcanoes in the Solar System. It lost most of its early atmosphere once its global magnetic field shut down."),
    "Jupiter": ("#d8a878", ["#e8d3b0", "#c58f62", "#efe2c8", "#b77a4d", "#e5cfa8", "#c99a6e"], True, None,
                "A gas giant more than twice as massive as all the other planets combined. Metallic hydrogen inside generates the strongest planetary magnetic field."),
    "Saturn": ("#e3c98f", ["#ead7a4", "#d9bd80", "#efe0b6", "#cfae6e", "#e6cf98"], False, "226,205,160",
               "The least dense planet, and the one with the brightest rings: billions of water-ice particles spread out into a disk only tens of metres thick."),
    "Uranus": ("#9ad5e0", ["#a6dde6", "#93d0db", "#a0d9e3"], False, "160,200,210",
               "An ice giant tipped on its side, with an obliquity of 98°. Its magnetic field is strongly tilted and offset from the planet's centre."),
    "Neptune": ("#3f66d8", ["#4a72e0", "#3a5fcf", "#5580e6", "#3a5fcf"], True, None,
                "The outermost planet, an ice giant with the fastest winds measured in the Solar System and a large retrograde moon, Triton, that it probably captured."),
}


def _f(x, d=0):
    s = f"{x:,.{d}f}"
    return s


def planets_json():
    out = []
    for p in PLANETS:
        col, bands, spots, ring, blurb = LOOK[p["name"]]
        facts = [
            ["Orbit", f"{p['a']} AU"],
            ["Radius", f"{_f(p['R'])} km"],
            ["Density", f"{_f(p['rho'])} kg m⁻³"],
            ["Gravity", f"{p['g']} m s⁻²"],
            ["Escape speed", f"{p['vesc']} km s⁻¹"],
            ["Moons", str(p["moons"])],
        ]
        out.append({"key": p["name"].lower(), "name": p["name"], "kind": "Planet",
                    "type": p["kind"], "blurb": blurb, "facts": facts, "color": col,
                    "bands": bands, "spots": spots, "ring": ring, "tilt": min(p["obl"], 30) if p["obl"] < 90 else p["obl"] - 180 + 0, "style": "planet", "open": "tour"})
    return out


def _tc(T):
    pts = [(2500, (255, 138, 61)), (3500, (255, 180, 107)), (5000, (255, 228, 181)), (5800, (255, 244, 232)), (7500, (248, 247, 255)), (10000, (202, 216, 255)), (20000, (155, 176, 255)), (40000, (138, 162, 255))]
    T = max(2500, min(40000, T))
    for (t0, c0), (t1, c1) in zip(pts, pts[1:]):
        if T <= t1:
            f = (T - t0) / (t1 - t0)
            return "#%02x%02x%02x" % tuple(round(a + (b - a) * f) for a, b in zip(c0, c1))
    return "#8aa2ff"


def objects_json():
    """Stars, galaxies and planets interleaved, for the object-of-the-day card."""
    stars = []
    for st in STARS:
        d = "8.3 light minutes" if st["name"] == "Sun" else f"{st['d']} pc ({st['d'] * 3.26:.3g} ly)"
        stars.append({"key": st["name"].lower(), "name": st["name"], "kind": "Star", "type": st["sp"], "style": "star", "open": "hrd", "color": _tc(st["T"]),
                      "blurb": st["note"][0].upper() + st["note"][1:] + ".",
                      "facts": [["Type", st["sp"]], ["Distance", d], ["Temperature", f"{st['T']:,} K"], ["Luminosity", f"{st['L']:g} L☉"], ["Radius", f"{st['R']:g} R☉"], ["V magnitude", f"{st['V']}"]]})
    gals = []
    for gx in GALAXIES:
        ell = "lliptical" in gx["type"] or "Quasar" in gx["type"]
        gals.append({"key": gx["name"].lower(), "name": gx["name"], "kind": "Galaxy" if "luster" not in gx["type"] else "Cluster", "type": gx["type"], "style": "galaxy", "ell": ell,
                     "open": "agn" if ("adio" in gx["type"] or "Quasar" in gx["type"]) else "rotcurve" if not ell else "milkyway", "color": "#fde68a" if ell else "#bfdbfe",
                     "blurb": (gx["note"] if gx["note"].startswith("z ") else gx["note"][0].upper() + gx["note"][1:]) + ".",
                     "facts": [["Type", gx["type"]], ["Distance", "we live in it" if gx["d"] == 0 else f"{gx['d']} Mpc"], ["Light travel", "" if gx["d"] == 0 else f"{gx['d'] * 3.26:.3g} million yr"]]})
    pls = planets_json()
    out, lists = [], [stars, gals, pls]
    for i in range(max(map(len, lists))):
        for L in lists:
            if i < len(L):
                out.append(L[i])
    return out
