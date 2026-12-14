"""Calculation generators. Each generator makes a fresh, fully worked problem from a random.Random.
They feed the chapter Practice Questions (calculations), the Question Bank, the Numeric Drill and the
calculation trainers, the past papers and the mini papers. Every answer is computed from the numbers shown."""
import math, random
from data import G, c, AU, MSUN, RSUN, LSUN, SIG, KB, MP, ME, QE, MU0, YEAR, DAY, MEARTH, REARTH, MJUP, P, PLANETS, MOONS, STARS

SUP = str.maketrans("-0123456789", "⁻⁰¹²³⁴⁵⁶⁷⁸⁹")


def _exp(x, n):
    if x == 0:
        return "0", 0
    e = int(math.floor(math.log10(abs(x))))
    m = round(x / 10 ** e, n - 1)
    if abs(m) >= 10:
        m /= 10
        e += 1
    return f"{m:.{n-1}f}", e


def sf(x, n=3):
    """Unicode text with n significant figures: 1.23 × 10⁵, or plain for 0.01 ≤ |x| < 10⁴."""
    if x == 0:
        return "0"
    if 1e-2 <= abs(x) < 1e4:
        e = int(math.floor(math.log10(abs(x))))
        d = max(0, n - 1 - e)
        return f"{round(x, n - 1 - e):.{d}f}"
    m, e = _exp(x, n)
    return f"{m} × 10{str(e).translate(SUP)}"


def L(x, n=3):
    """LaTeX version of sf()."""
    if x == 0:
        return "0"
    if 1e-2 <= abs(x) < 1e4:
        return sf(x, n)
    m, e = _exp(x, n)
    return f"{m}\\times10^{{{e}}}"


def nice(r, lo, hi, n=2):
    """A random value between lo and hi rounded to n significant figures (log-uniform for wide ranges)."""
    if hi / lo > 20:
        x = math.exp(r.uniform(math.log(lo), math.log(hi)))
    else:
        x = r.uniform(lo, hi)
    v = float(sf(x, n).replace(" × 10", "e").translate(str.maketrans("⁻⁰¹²³⁴⁵⁶⁷⁸⁹", "-0123456789")))
    return int(v) if v.is_integer() and 1 <= abs(v) < 1e6 else v


def out(q, ans, unit, work, marks=2, topic="", tr="t-numeric", n=3, ans_text=None):
    return dict(q=q, ans=ans, unit=unit, work=work, marks=marks, topic=topic, tr=tr,
                ans_text=ans_text or (f"{sf(ans, n)} {unit}".strip()), tol=0.03)


GENS = {}


def gen(ch, tr):
    def deco(f):
        GENS.setdefault(ch, []).append((f, tr))
        f.tr = tr
        f.ch = ch
        return f
    return deco



H = 6.626e-34
HBAR = 1.055e-34
PC = 3.086e16
LY = 9.461e15
MPC = 3.086e22
EPS0 = 8.854e-12
SIGT = 6.652e-29
ARAD = 7.566e-16
WIEN = 2.898e-3
EV = 1.602e-19
MU = 1.661e-27
TSUN = 5772
KMS_MPC = 1e3 / MPC


def sci(x):
    return L(x)


# ---------------------------------------------------------------- chapter 1: scales, units and forces
@gen(1, "t-units")
def g_au_m(r):
    p = r.choice(PLANETS[2:])
    a = p["a"]
    d = a * AU
    return out(f"{p['name']} orbits at {a} AU. Express this distance in metres.", d, "m",
               [f"$d = {a}\\times1.496\\times10^{{11}}$", f"$d = {L(d)}$ m"], 1, "Unit conversion", "t-units")


@gen(1, "t-units")
def g_light_time(r):
    p = r.choice(PLANETS)
    t = p["a"] * AU / c / 60
    return out(f"How long does sunlight take to reach {p['name']} at {p['a']} AU? Give your answer in minutes.", t, "min",
               ["$t = d/c$", f"$t = {p['a']}\\times1.496\\times10^{{11}}/3.00\\times10^{{8}} = {L(t*60)}$ s", f"$t = {L(t)}$ min"], 2, "Light-travel time", "t-units")


@gen(1, "t-units")
def g_pc_ly(r):
    d = nice(r, 1.3, 900, 2)
    ly = d * PC / LY
    return out(f"A star is {d} pc away. How far is this in light years, and how long ago did the light we see leave it? Give the distance in light years.", ly, "ly",
               ["$1\\text{ pc} = 3.09\\times10^{16}$ m, $1\\text{ ly} = 9.46\\times10^{15}$ m", f"$d = {d}\\times3.09\\times10^{{16}}/9.46\\times10^{{15}}$", f"$d = {L(ly)}$ ly (the light left {L(ly)} years ago)"], 2, "Parsecs and light years", "t-units")


@gen(1, "t-numeric")
def g_grav_force(r):
    pair = r.choice([("the Sun", MSUN, "the Earth", MEARTH, AU, "1 AU"), ("the Earth", MEARTH, "the Moon", 7.35e22, 3.84e8, "3.84 × 10⁸ m"),
                     ("the Sun", MSUN, "Jupiter", MJUP, 5.20 * AU, "5.20 AU")])
    F = G * pair[1] * pair[3] / pair[4] ** 2
    return out(f"Calculate the gravitational force between {pair[0]} (mass {sf(pair[1])} kg) and {pair[2]} (mass {sf(pair[3])} kg), separated by {pair[5]}.", F, "N",
               ["$F = GMm/r^2$", f"$F = 6.67\\times10^{{-11}}\\times{L(pair[1])}\\times{L(pair[3])}/({L(pair[4])})^2$", f"$F = {L(F)}$ N"], 2, "Newton's law of gravitation")


@gen(1, "t-numeric")
def g_force_ratio(r):
    pair = r.choice([("a proton and an electron", MP * ME), ("two protons", MP * MP), ("two electrons", ME * ME)])
    ratio = QE ** 2 / (4 * math.pi * EPS0 * G * pair[1])
    return out(f"Calculate the ratio of the electric force to the gravitational force between {pair[0]}. Explain why the separation does not matter.", ratio, "",
               ["Both forces fall as $1/r^2$, so $r$ cancels", "$F_e/F_g = e^2/(4\\pi\\varepsilon_0Gm_1m_2)$",
                f"$= (1.60\\times10^{{-19}})^2/(4\\pi\\times8.85\\times10^{{-12}}\\times6.67\\times10^{{-11}}\\times{L(pair[1])})$", f"$F_e/F_g = {L(ratio)}$"], 3, "Comparing the forces")


@gen(1, "t-numeric")
def g_poisson(r):
    N = r.choice([25, 100, 400, 900, 2500, 10000, 40000, 160000])
    f = 100 / math.sqrt(N)
    return out(f"A detector counts {N:,} photons from a faint galaxy. What is the fractional (percentage) uncertainty in the count?", f, "%",
               ["Counting (Poisson) uncertainty: $\\sigma = \\sqrt N$", f"$\\sigma = \\sqrt{{{N}}} = {L(math.sqrt(N))}$", f"$\\sigma/N = 1/\\sqrt N = {L(f)}$ %"], 2, "Counting uncertainty")


@gen(1, "t-numeric")
def g_mean_unc(r):
    s = nice(r, 0.5, 5, 2)
    n = r.choice([4, 9, 16, 25, 36, 100])
    u = s / math.sqrt(n)
    return out(f"Individual parallax measurements of a star scatter with a standard deviation of {s} milliarcseconds. What is the uncertainty in the mean of {n} measurements?", u, "mas",
               ["Uncertainty in a mean: $\\sigma_\\text{mean} = \\sigma/\\sqrt n$", f"$\\sigma_\\text{{mean}} = {s}/\\sqrt{{{n}}}$", f"$\\sigma_\\text{{mean}} = {L(u)}$ mas"], 2, "Uncertainty in a mean")


@gen(1, "t-units")
def g_scale_model(r):
    D = nice(r, 5, 50, 2)
    d = D / (2 * RSUN) * AU / 100
    return out(f"In a scale model the Sun is a ball {D} cm across. How far away, in metres, should the Earth be placed? (Sun's radius $6.96\\times10^{{8}}$ m, 1 AU $= 1.496\\times10^{{11}}$ m)", d, "m",
               ["Scale factor $= D_\\text{model}/D_\\odot$", f"scale $= {D/100}/(2\\times6.96\\times10^{{8}}) = {L(D/100/(2*RSUN))}$", f"$d = {L(D/100/(2*RSUN))}\\times1.496\\times10^{{11}} = {L(d)}$ m"], 2, "Scale models", "t-units")


@gen(1, "t-numeric")
def g_uncertainty_p(r):
    dx = r.choice([1e-10, 5e-11, 1e-12, 2e-14, 1e-15])
    v = HBAR / (2 * ME * dx)
    return out(f"An electron is confined to a region of size $\\Delta x = {L(dx)}$ m. Use $\\Delta x\\Delta p \\geq \\hbar/2$ to estimate its minimum speed (non-relativistically).", v, "m s⁻¹",
               ["$\\Delta p \\geq \\hbar/2\\Delta x$", f"$\\Delta p = 1.05\\times10^{{-34}}/(2\\times{L(dx)}) = {L(HBAR/(2*dx))}$ kg m s⁻¹", f"$v = \\Delta p/m_e = {L(v)}$ m s⁻¹"], 3, "Uncertainty principle")


# ---------------------------------------------------------------- chapter 2: positions, distances and brightness
@gen(2, "t-units")
def g_small_angle(r):
    obj = r.choice([("the Moon", 3474e3, 3.844e8), ("the Sun", 2 * RSUN, AU), ("Jupiter at opposition", 2 * 69911e3, 4.2 * AU), ("the Andromeda galaxy's disc", 6e4 * LY, 0.78 * MPC)])
    th = obj[1] / obj[2]
    am = th * 206265 / 60
    return out(f"What angle, in arcminutes, does {obj[0]} subtend? (diameter {sf(obj[1])} m, distance {sf(obj[2])} m)", am, "arcmin",
               ["Small-angle formula: $\\theta = D/d$ (radians)", f"$\\theta = {L(obj[1])}/{L(obj[2])} = {L(th)}$ rad", f"$\\theta = {L(th)}\\times206\\,265/60 = {L(am)}$ arcmin"], 2, "Small-angle formula", "t-units")


@gen(2, "t-units")
def g_parallax(r):
    p = nice(r, 0.005, 0.8, 2)
    d = 1 / p
    ly = d * 3.26
    return out(f"A star has a parallax of {p} arcseconds. Find its distance in light years.", ly, "ly",
               [f"$d = 1/p = 1/{p} = {L(d)}$ pc", f"$d = {L(d)}\\times3.26 = {L(ly)}$ ly"], 2, "Parallax", "t-units")


@gen(2, "t-units")
def g_mag_ratio(r):
    dm = nice(r, 0.5, 15, 2)
    ratio = 10 ** (0.4 * dm)
    return out(f"Two stars differ by {dm} magnitudes. What is the ratio of their fluxes?", ratio, "",
               ["$F_1/F_2 = 10^{0.4(m_2 - m_1)}$", f"$F_1/F_2 = 10^{{0.4\\times{dm}}}$", f"$F_1/F_2 = {L(ratio)}$"], 2, "Magnitudes", "t-units")


@gen(2, "t-units")
def g_dist_mod(r):
    M = r.choice([-5.0, -3.5, -1.2, 0.6, 1.9, 4.8, 8.9])
    m = round(M + r.uniform(3, 18), 1)
    d = 10 ** ((m - M + 5) / 5)
    return out(f"A star of absolute magnitude {M} has apparent magnitude {m}. Ignoring extinction, how far away is it?", d, "pc",
               ["$m - M = 5\\log_{10}(d/10\\text{ pc})$", f"$\\log_{{10}}(d/10) = ({m} - ({M}))/5 = {L((m-M)/5)}$", f"$d = 10\\times10^{{{L((m-M)/5)}}} = {L(d)}$ pc"], 2, "Distance modulus", "t-units")


@gen(2, "t-units")
def g_abs_mag(r):
    d = nice(r, 2, 5000, 2)
    m = round(r.uniform(-1, 14), 1)
    M = m - 5 * math.log10(d / 10)
    return out(f"A star at {d} pc has apparent magnitude {m}. What is its absolute magnitude?", M, "",
               ["$M = m - 5\\log_{10}(d/10\\text{ pc})$", f"$M = {m} - 5\\log_{{10}}({d}/10)$", f"$M = {M:.2f}$"], 2, "Absolute magnitude", "t-units", ans_text=f"{M:.2f}")


@gen(2, "t-units")
def g_radar(r):
    tgt = r.choice([("Venus at closest approach", 0.277 * AU), ("the Moon", 3.844e8), ("Mars at closest approach", 0.38 * AU)])
    t = 2 * tgt[1] / c
    return out(f"A radar pulse is bounced off {tgt[0]}, at a distance of {sf(tgt[1])} m. How long after sending does the echo return?", t, "s",
               ["The pulse travels there and back: $t = 2d/c$", f"$t = 2\\times{L(tgt[1])}/3.00\\times10^{{8}}$", f"$t = {L(t)}$ s"], 2, "Radar ranging", "t-units")


@gen(2, "t-numeric")
def g_transverse(r):
    mu = nice(r, 0.05, 3, 2)
    d = nice(r, 2, 60, 2)
    vr = round(r.uniform(-60, 60))
    vt = 4.74 * mu * d
    v = math.hypot(vt, vr)
    return out(f"A star at {d} pc has proper motion {mu}″ per year and radial velocity {vr} km s⁻¹. Find its space velocity.", v, "km s⁻¹",
               ["$v_t = 4.74\\mu d$", f"$v_t = 4.74\\times{mu}\\times{d} = {L(vt)}$ km s⁻¹", f"$v = \\sqrt{{v_t^2 + v_r^2}} = {L(v)}$ km s⁻¹"], 3, "Space velocity")


@gen(2, "t-units")
def g_extinction_d(r):
    M = r.choice([-4.0, -1.2, 0.6, 2.7, 4.8])
    A = round(r.uniform(0.5, 4), 1)
    d = nice(r, 50, 4000, 2)
    m = round(M + 5 * math.log10(d / 10) + A, 1)
    d0 = 10 ** ((m - M + 5) / 5)
    dt = 10 ** ((m - M - A + 5) / 5)
    return out(f"A star with $M = {M}$ is seen at $m = {m}$ behind {A} magnitudes of dust extinction. Find its true distance.", dt, "pc",
               ["$m - M = 5\\log_{10}(d/10) + A$", f"$5\\log_{{10}}(d/10) = {m} - ({M}) - {A} = {L(m-M-A)}$", f"$d = {L(dt)}$ pc (ignoring dust would give {L(d0)} pc)"], 3, "Extinction", "t-units")


@gen(2, "t-numeric")
def g_doppler_nr(r):
    line = r.choice([("Hα", 656.3), ("Hβ", 486.1), ("The Ca II K line", 393.4)])
    v = nice(r, 10, 900, 2) * r.choice([1, -1])
    dl = line[1] * v / 3e5
    return out(f"{line[0]} (rest wavelength {line[1]} nm) is observed at {line[1] + dl:.3f} nm in a star's spectrum. Find the star's radial velocity (positive = receding).", v, "km s⁻¹",
               ["$v_r = c\\Delta\\lambda/\\lambda_0$", f"$\\Delta\\lambda = {dl:.3f}$ nm", f"$v_r = 3.00\\times10^{{5}}\\times{dl:.3f}/{line[1]} = {L(v)}$ km s⁻¹"], 2, "Doppler shift")


# ---------------------------------------------------------------- chapter 3: gravity, orbits and Kepler's laws
@gen(3, "t-kepler")
def g_k3_period(r):
    a = nice(r, 0.05, 40, 2)
    M = r.choice([0.5, 1.0, 1.5, 2.0])
    P = math.sqrt(a ** 3 / M)
    return out(f"A planet orbits a star of {M} solar masses with semi-major axis {a} AU. Find its orbital period in years.", P, "yr",
               ["Kepler's third law in solar units: $P^2 = a^3/M$", f"$P^2 = {a}^3/{M} = {L(a**3/M)}$", f"$P = {L(P)}$ yr"], 2, "Kepler's third law", "t-kepler")


@gen(3, "t-kepler")
def g_k3_mass(r):
    m = r.choice([m for m in MOONS if m["P"] > 0])
    M = 4 * math.pi ** 2 * (m["a"] * 1e3) ** 3 / (G * (m["P"] * DAY) ** 2)
    return out(f"{m['name']} orbits {m['host']} with semi-major axis {m['a']:,} km and period {m['P']} days. Find the mass of {m['host']}.", M, "kg",
               ["$M = 4\\pi^2a^3/GP^2$", f"$a = {L(m['a']*1e3)}$ m, $P = {L(m['P']*DAY)}$ s", f"$M = 4\\pi^2({L(m['a']*1e3)})^3/(6.67\\times10^{{-11}}\\times({L(m['P']*DAY)})^2)$", f"$M = {L(M)}$ kg"], 3, "Weighing with Kepler", "t-kepler")


@gen(3, "t-gravity")
def g_circ_speed(r):
    b = r.choice([("the Earth", MEARTH, 6.371e6 + nice(r, 3e5, 3e7, 2)), ("the Sun", MSUN, nice(r, 0.3, 30, 2) * AU)])
    v = math.sqrt(G * b[1] / b[2])
    return out(f"Find the speed of a circular orbit around {b[0]} (mass {sf(b[1])} kg) at a radius of {sf(b[2])} m.", v / 1e3, "km s⁻¹",
               ["$v = \\sqrt{GM/r}$", f"$v = \\sqrt{{6.67\\times10^{{-11}}\\times{L(b[1])}/{L(b[2])}}}$", f"$v = {L(v)}$ m s⁻¹ $= {L(v/1e3)}$ km s⁻¹"], 2, "Circular orbits", "t-gravity")


@gen(3, "t-gravity")
def g_escape(r):
    p = r.choice(PLANETS + [dict(name="the Moon", M=7.35e22, R=1737), dict(name="the Sun", M=MSUN, R=RSUN / 1e3)])
    v = math.sqrt(2 * G * p["M"] / (p["R"] * 1e3))
    return out(f"Calculate the escape speed from the surface of {p['name']} (mass {sf(p['M'])} kg, radius {sf(p['R'])} km).", v / 1e3, "km s⁻¹",
               ["$v_\\text{esc} = \\sqrt{2GM/R}$", f"$v = \\sqrt{{2\\times6.67\\times10^{{-11}}\\times{L(p['M'])}/{L(p['R']*1e3)}}}$", f"$v = {L(v/1e3)}$ km s⁻¹"], 2, "Escape speed", "t-gravity")


@gen(3, "t-gravity")
def g_vis_viva(r):
    a = nice(r, 1.5, 20, 2)
    e = nice(r, 0.2, 0.8, 2)
    rp = a * (1 - e)
    v = math.sqrt(G * MSUN * (2 / (rp * AU) - 1 / (a * AU)))
    return out(f"A comet orbits the Sun with $a = {a}$ AU and $e = {e}$. Find its speed at perihelion.", v / 1e3, "km s⁻¹",
               [f"$r_p = a(1-e) = {L(rp)}$ AU", "Vis-viva: $v^2 = GM(2/r - 1/a)$", f"$v^2 = 1.33\\times10^{{20}}(2/{L(rp*AU)} - 1/{L(a*AU)})$", f"$v = {L(v/1e3)}$ km s⁻¹"], 3, "Vis-viva", "t-gravity")


@gen(3, "t-kepler")
def g_peri_aph(r):
    a = nice(r, 1, 40, 2)
    e = nice(r, 0.05, 0.9, 2)
    ratio = (1 + e) / (1 - e)
    return out(f"An orbit has eccentricity {e}. By what factor is the speed at perihelion greater than the speed at aphelion?", ratio, "",
               ["Angular momentum: $v_pr_p = v_ar_a$", "$v_p/v_a = r_a/r_p = (1+e)/(1-e)$", f"$v_p/v_a = {1+e:.2f}/{1-e:.2f} = {L(ratio)}$"], 2, "Kepler's second law", "t-kepler")


@gen(3, "t-gravity")
def g_energy(r):
    m = nice(r, 100, 5000, 2)
    h = nice(r, 300, 36000, 2)
    a = 6.371e6 + h * 1e3
    E = -G * MEARTH * m / (2 * a)
    return out(f"A {m} kg satellite is in a circular orbit {h} km above the Earth's surface. Find its total orbital energy.", E, "J",
               ["$E = -GMm/2a$", f"$a = 6.37\\times10^{{6}} + {L(h*1e3)} = {L(a)}$ m", f"$E = -6.67\\times10^{{-11}}\\times5.97\\times10^{{24}}\\times{m}/(2\\times{L(a)})$", f"$E = {L(E)}$ J"], 3, "Orbital energy", "t-gravity")


@gen(3, "t-kepler")
def g_barycentre(r):
    m1 = nice(r, 1, 10, 2)
    m2 = nice(r, 0.2, m1, 2)
    a = nice(r, 2, 60, 2)
    r1 = a * m2 / (m1 + m2)
    return out(f"Two stars of {m1} and {m2} solar masses are {a} AU apart. How far is the heavier star from the centre of mass?", r1, "AU",
               ["$m_1r_1 = m_2r_2$, $r_1 + r_2 = a$", "$r_1 = am_2/(m_1 + m_2)$", f"$r_1 = {a}\\times{m2}/{L(m1+m2)} = {L(r1)}$ AU"], 2, "Centre of mass", "t-kepler")


# ---------------------------------------------------------------- chapter 4: tides, black holes and gravitational waves
@gen(4, "t-gravity")
def g_tidal_acc(r):
    s = r.choice([("the Moon", 7.35e22, 3.844e8), ("the Sun", MSUN, AU)])
    a = 2 * G * s[1] * 6.371e6 / s[2] ** 3
    return out(f"Calculate the tidal acceleration across the Earth (radius 6371 km) due to {s[0]} (mass {sf(s[1])} kg, distance {sf(s[2])} m).", a, "m s⁻²",
               ["$\\Delta a = 2GMR/d^3$", f"$\\Delta a = 2\\times6.67\\times10^{{-11}}\\times{L(s[1])}\\times6.37\\times10^{{6}}/({L(s[2])})^3$", f"$\\Delta a = {L(a)}$ m s⁻²"], 2, "Tidal force", "t-gravity")


@gen(4, "t-gravity")
def g_roche(r):
    host = r.choice([P["Saturn"], P["Jupiter"], P["Earth"], P["Neptune"]])
    rho_s = r.choice([500, 900, 1500, 2500, 3300])
    d = 2.44 * host["R"] * (host["rho"] / rho_s) ** (1 / 3)
    return out(f"Find the fluid Roche limit for a moon of density {rho_s} kg m⁻³ orbiting {host['name']} (radius {host['R']:,} km, density {host['rho']} kg m⁻³).", d, "km",
               ["$d = 2.44R(\\rho_P/\\rho_s)^{1/3}$", f"$d = 2.44\\times{host['R']}\\times({host['rho']}/{rho_s})^{{1/3}}$", f"$d = {L(d)}$ km"], 2, "Roche limit", "t-gravity")


@gen(4, "t-gravity")
def g_schwarz(r):
    M = r.choice([nice(r, 3, 60, 2), nice(r, 1e6, 1e10, 2)])
    Rs = 2 * G * M * MSUN / c ** 2
    return out(f"Find the Schwarzschild radius of a {sf(M, 2)} solar-mass black hole.", Rs / 1e3, "km",
               ["$R_S = 2GM/c^2$", f"$R_S = 2\\times6.67\\times10^{{-11}}\\times{L(M*MSUN)}/(3.00\\times10^{{8}})^2$", f"$R_S = {L(Rs)}$ m $= {L(Rs/1e3)}$ km"], 2, "Schwarzschild radius", "t-gravity")


@gen(4, "t-gravity")
def g_tide_ratio(r):
    ratio = (MSUN / 7.35e22) * (3.844e8 / AU) ** 3
    return out("Using the masses and distances of the Sun and Moon, find the ratio of the solar tide to the lunar tide on Earth.", ratio, "",
               ["Tidal acceleration $\\propto M/d^3$", "$\\text{ratio} = (M_\\odot/M_\\text{Moon})(d_\\text{Moon}/d_\\odot)^3$",
                "$= (1.99\\times10^{30}/7.35\\times10^{22})(3.84\\times10^{8}/1.50\\times10^{11})^3$", f"$= {L(ratio)}$"], 3, "Solar and lunar tides", "t-gravity")


@gen(4, "t-gravity")
def g_gw_energy(r):
    M = nice(r, 10, 50, 2)
    E = M * MSUN * c ** 2 / 8
    return out(f"Two black holes of {M} solar masses each merge. Estimate the energy radiated in gravitational waves using $\\Delta E \\sim Mc^2/8$.", E, "J",
               ["$\\Delta E \\sim \\tfrac18Mc^2$", f"$M = {M}\\times1.99\\times10^{{30}} = {L(M*MSUN)}$ kg", f"$\\Delta E = {L(M*MSUN)}\\times(3.00\\times10^{{8}})^2/8 = {L(E)}$ J"], 2, "Gravitational-wave energy", "t-gravity")


@gen(4, "t-gravity")
def g_gw_strain(r):
    M = nice(r, 20, 80, 2)
    d = nice(r, 100, 2000, 2)
    h = G * M * MSUN / (c ** 2 * d * MPC)
    return out(f"Estimate the gravitational-wave strain at Earth from a {M} $M_\\odot$ merger {d} Mpc away, using $h \\sim GM/c^2d$.", h, "",
               ["$h \\sim GM/c^2d$", f"$GM/c^2 = {L(G*M*MSUN/c**2)}$ m", f"$d = {d}\\times3.09\\times10^{{22}} = {L(d*MPC)}$ m", f"$h \\sim {L(h)}$"], 3, "Gravitational-wave strain", "t-gravity")


@gen(4, "t-kepler")
def g_k3_solar(r):
    a = nice(r, 0.001, 0.1, 2)
    M = nice(r, 5, 40, 2)
    P = math.sqrt(a ** 3 / M) * 365.25 * 24
    return out(f"Two black holes with total mass {M} $M_\\odot$ orbit with separation {a} AU. Find the orbital period in hours.", P, "h",
               ["$P^2 = a^3/M$ (years, AU, $M_\\odot$)", f"$P = \\sqrt{{{a}^3/{M}}} = {L(P/(365.25*24))}$ yr", f"$P = {L(P)}$ h"], 2, "Kepler's third law", "t-kepler")


# ---------------------------------------------------------------- chapter 5: light, photons and thermal radiation
@gen(5, "t-radiation")
def g_photon_E(r):
    lam = nice(r, 0.1, 2000, 2)
    E = H * c / (lam * 1e-9) / EV
    return out(f"Find the energy, in electronvolts, of a photon of wavelength {lam} nm.", E, "eV",
               ["$E = hc/\\lambda$", f"$E = 6.63\\times10^{{-34}}\\times3.00\\times10^{{8}}/{L(lam*1e-9)} = {L(E*EV)}$ J", f"$E = {L(E)}$ eV"], 2, "Photon energy", "t-radiation")


@gen(5, "t-radiation")
def g_wien(r):
    T = nice(r, 30, 3e7, 2)
    lam = WIEN / T
    return out(f"At what wavelength does a blackbody at {sf(T)} K emit most strongly?", lam, "m",
               ["$\\lambda_\\text{max} = b/T$", f"$\\lambda = 2.90\\times10^{{-3}}/{L(T)}$", f"$\\lambda = {L(lam)}$ m"], 1, "Wien's law", "t-radiation")


@gen(5, "t-radiation")
def g_stefan(r):
    R = nice(r, 0.1, 100, 2)
    T = nice(r, 3000, 30000, 2)
    Lw = 4 * math.pi * (R * RSUN) ** 2 * SIG * T ** 4
    return out(f"A star has radius {R} $R_\\odot$ and surface temperature {sf(T)} K. Find its luminosity in watts.", Lw, "W",
               ["$L = 4\\pi R^2\\sigma T^4$", f"$R = {L(R*RSUN)}$ m", f"$L = 4\\pi({L(R*RSUN)})^2\\times5.67\\times10^{{-8}}\\times{L(T)}^4$", f"$L = {L(Lw)}$ W"], 3, "Stefan–Boltzmann law", "t-radiation")


@gen(5, "t-numeric")
def g_rad_pressure(r):
    T = nice(r, 1e6, 3e7, 2)
    Pr = ARAD * T ** 4 / 3
    return out(f"Find the radiation pressure inside a star where the temperature is {sf(T)} K.", Pr, "Pa",
               ["$P_\\text{rad} = \\tfrac13aT^4$", f"$P = 7.57\\times10^{{-16}}\\times({L(T)})^4/3$", f"$P = {L(Pr)}$ Pa"], 2, "Radiation pressure")


@gen(5, "t-radiation")
def g_h_trans(r):
    n1 = r.choice([1, 2, 3])
    n2 = n1 + r.choice([1, 2, 3])
    E = 13.6 * (1 / n1 ** 2 - 1 / n2 ** 2)
    lam = 1240 / E
    return out(f"Find the wavelength of the photon emitted when a hydrogen atom drops from $n = {n2}$ to $n = {n1}$.", lam, "nm",
               ["$E_n = -13.6/n^2$ eV", f"$\\Delta E = 13.6(1/{n1}^2 - 1/{n2}^2) = {L(E)}$ eV", f"$\\lambda = hc/\\Delta E = 1240/{L(E)}$ nm $= {L(lam)}$ nm"], 3, "Hydrogen levels", "t-radiation")


@gen(5, "t-numeric")
def g_random_walk(r):
    R = r.choice([1e-2, 1, 100, 1e4])
    l = r.choice([1e-4, 1e-3, 1e-2])
    N = (R / l) ** 2
    return out(f"A photon random-walks with mean free path {sf(l)} m. About how many steps does it need to travel {sf(R)} m from where it started?", N, "",
               ["$d = \\sqrt N\\ell$, so $N = (d/\\ell)^2$", f"$N = ({L(R)}/{L(l)})^2$", f"$N = {L(N)}$"], 2, "Random walk")


@gen(5, "t-numeric")
def g_optical_depth(r):
    tau = nice(r, 0.1, 5, 2)
    f = math.exp(-tau) * 100
    return out(f"Light passes through a cloud of optical depth τ = {tau}. What percentage is transmitted?", f, "%",
               ["$I = I_0e^{-\\tau}$", f"$I/I_0 = e^{{-{tau}}}$", f"$= {L(f)}$ %"], 1, "Optical depth")


@gen(5, "t-numeric")
def g_mean_ke(r):
    T = nice(r, 10, 1e8, 2)
    E = 1.5 * KB * T / EV
    return out(f"Find the mean kinetic energy, in eV, of a particle in a gas at {sf(T)} K.", E, "eV",
               ["$\\langle E\\rangle = \\tfrac32kT$", f"$= 1.5\\times1.38\\times10^{{-23}}\\times{L(T)} = {L(E*EV)}$ J", f"$= {L(E)}$ eV"], 2, "Thermal energy")


# ---------------------------------------------------------------- chapter 6: planets of the Solar System
@gen(6, "t-radiation")
def g_teq(r):
    p = r.choice(PLANETS)
    T = TSUN * (1 - p["A"]) ** 0.25 * math.sqrt(RSUN / (2 * p["a"] * AU))
    return out(f"Find the equilibrium temperature of {p['name']} (distance {p['a']} AU, Bond albedo {p['A']}), assuming heat is spread over the whole surface.", T, "K",
               ["$T = T_\\odot(1-A)^{1/4}\\sqrt{R_\\odot/2a}$", f"$T = 5772\\times(1-{p['A']})^{{1/4}}\\sqrt{{6.96\\times10^{{8}}/(2\\times{L(p['a']*AU)})}}$", f"$T = {L(T)}$ K"], 3, "Equilibrium temperature", "t-radiation")


@gen(6, "t-numeric")
def g_scale_height(r):
    p = r.choice([("Earth", 288, 28.97, 9.81), ("Mars", 210, 43.3, 3.71), ("Venus", 737, 43.4, 8.87), ("Titan", 94, 28, 1.35), ("Jupiter", 165, 2.22, 24.8)])
    Hs = KB * p[1] / (p[2] * MU * p[3])
    return out(f"Find the atmospheric scale height of {p[0]} (T = {p[1]} K, mean molecular mass {p[2]} u, g = {p[3]} m s⁻²).", Hs / 1e3, "km",
               ["$H = kT/\\mu m_ug$", f"$H = 1.38\\times10^{{-23}}\\times{p[1]}/({p[2]}\\times1.66\\times10^{{-27}}\\times{p[3]})$", f"$H = {L(Hs)}$ m $= {L(Hs/1e3)}$ km"], 2, "Scale height")


@gen(6, "t-numeric")
def g_thermal_speed(r):
    gas = r.choice([("H₂", 2), ("He", 4), ("H₂O", 18), ("N₂", 28), ("CO₂", 44)])
    T = r.choice([100, 300, 700, 1000])
    v = math.sqrt(2 * KB * T / (gas[1] * MU))
    return out(f"Find the thermal speed $\\sqrt{{2kT/m}}$ of {gas[0]} molecules (mass {gas[1]} u) at {T} K.", v / 1e3, "km s⁻¹",
               ["$v_\\text{th} = \\sqrt{2kT/m}$", f"$m = {gas[1]}\\times1.66\\times10^{{-27}}$ kg", f"$v = {L(v)}$ m s⁻¹ $= {L(v/1e3)}$ km s⁻¹"], 2, "Thermal speed")


@gen(6, "t-numeric")
def g_density(r):
    p = r.choice(PLANETS)
    rho = p["M"] / (4 / 3 * math.pi * (p["R"] * 1e3) ** 3)
    return out(f"Find the mean density of {p['name']} (mass {sf(p['M'])} kg, radius {p['R']:,} km).", rho, "kg m⁻³",
               ["$\\bar\\rho = 3M/4\\pi R^3$", f"$\\bar\\rho = 3\\times{L(p['M'])}/(4\\pi({L(p['R']*1e3)})^3)$", f"$\\bar\\rho = {L(rho)}$ kg m⁻³"], 2, "Mean density")


@gen(6, "t-radiation")
def g_greenhouse(r):
    Te = nice(r, 180, 300, 3)
    Ts = 2 ** 0.25 * Te
    return out(f"A planet has equilibrium temperature {Te} K. Use the single-layer greenhouse model to estimate its surface temperature.", Ts, "K",
               ["Single-layer model: $T_s = 2^{1/4}T_\\text{eq}$", f"$T_s = 1.19\\times{Te}$", f"$T_s = {L(Ts)}$ K"], 2, "Greenhouse effect", "t-radiation")


@gen(6, "t-numeric")
def g_retain(r):
    p = r.choice([("Earth", MEARTH, 6.371e6, 300), ("Mars", 6.42e23, 3.39e6, 250), ("the Moon", 7.35e22, 1.737e6, 380), ("Titan", 1.35e23, 2.575e6, 94), ("Mercury", 3.30e23, 2.44e6, 600)])
    m = 100 * KB * p[3] * p[2] / (G * p[1] * MP)
    return out(f"Use $v_\\text{{esc}} > 10v_\\text{{th}}$ to find the minimum molecular mass (in units of the proton mass) that {p[0]} (M = {sf(p[1])} kg, R = {sf(p[2])} m, T = {p[3]} K) can keep for billions of years.", m, "m_p",
               ["$m/m_p > 100kTR/GMm_p$", f"$= 100\\times1.38\\times10^{{-23}}\\times{p[3]}\\times{L(p[2])}/(6.67\\times10^{{-11}}\\times{L(p[1])}\\times1.67\\times10^{{-27}})$", f"$m > {L(m)}\\,m_p$"], 3, "Atmospheric escape")


# ---------------------------------------------------------------- chapter 7: planets around other stars
@gen(7, "t-kepler")
def g_rv_amp(r):
    mp = r.choice([(1.0, "Jupiter", MJUP), (0.3, "Jupiter", MJUP), (1.0, "Earth", MEARTH), (10, "Earth", MEARTH)])
    P = nice(r, 3, 4000, 2)
    Ms = r.choice([0.5, 0.8, 1.0, 1.2])
    K = (2 * math.pi * G / (P * DAY)) ** (1 / 3) * mp[0] * mp[2] / (Ms * MSUN) ** (2 / 3)
    return out(f"A planet of {mp[0]} {mp[1]} masses orbits a {Ms} $M_\\odot$ star every {P} days (edge-on, circular). Find the star's radial-velocity amplitude.", K, "m s⁻¹",
               ["$K = (2\\pi G/P)^{1/3}m_p/m_\\star^{2/3}$", f"$P = {L(P*DAY)}$ s, $m_p = {L(mp[0]*mp[2])}$ kg, $m_\\star = {L(Ms*MSUN)}$ kg",
                f"$K = (2\\pi\\times6.67\\times10^{{-11}}/{L(P*DAY)})^{{1/3}}\\times{L(mp[0]*mp[2])}/({L(Ms*MSUN)})^{{2/3}}$", f"$K = {L(K)}$ m s⁻¹"], 3, "Radial velocity", "t-kepler")


@gen(7, "t-kepler")
def g_min_mass(r):
    K = nice(r, 5, 200, 2)
    P = nice(r, 3, 1000, 2)
    Ms = r.choice([0.8, 1.0, 1.2])
    m = K * (P * DAY / (2 * math.pi * G)) ** (1 / 3) * (Ms * MSUN) ** (2 / 3)
    return out(f"A {Ms} $M_\\odot$ star wobbles with $K = {K}$ m s⁻¹ and period {P} days. Find the planet's minimum mass $m_p\\sin I$ in Jupiter masses.", m / MJUP, "M_J",
               ["$m_p\\sin I = K(P/2\\pi G)^{1/3}m_\\star^{2/3}$", f"$= {K}\\times({L(P*DAY)}/(2\\pi\\times6.67\\times10^{{-11}}))^{{1/3}}\\times({L(Ms*MSUN)})^{{2/3}}$", f"$= {L(m)}$ kg $= {L(m/MJUP)}\\,M_J$"], 3, "Minimum mass", "t-kepler")


@gen(7, "t-kepler")
def g_transit_depth(r):
    pl = r.choice([("a Jupiter-sized", 71492), ("a Neptune-sized", 24622), ("an Earth-sized", 6371)])
    Rs = r.choice([0.2, 0.5, 1.0, 1.5])
    d = (pl[1] * 1e3 / (Rs * RSUN)) ** 2
    return out(f"What fractional dip in brightness does {pl[0]} planet (radius {pl[1]:,} km) cause when it transits a star of {Rs} $R_\\odot$?", d, "",
               ["$\\delta = (R_p/R_\\star)^2$", f"$R_p/R_\\star = {L(pl[1]*1e3)}/{L(Rs*RSUN)} = {L(math.sqrt(d))}$", f"$\\delta = {L(d)}$ ({L(d*100)} %)"], 2, "Transit depth", "t-kepler")


@gen(7, "t-kepler")
def g_transit_prob(r):
    a = nice(r, 0.02, 2, 2)
    Rs = r.choice([0.3, 1.0, 1.5])
    p = Rs * RSUN / (a * AU) * 100
    return out(f"A planet orbits a {Rs} $R_\\odot$ star at {a} AU. What is the probability, in percent, that its orbit is aligned so that it transits?", p, "%",
               ["$P_\\text{transit} \\approx R_\\star/a$", f"$= {L(Rs*RSUN)}/{L(a*AU)}$", f"$= {L(p/100)} = {L(p)}$ %"], 2, "Transit probability", "t-kepler")


@gen(7, "t-radiation")
def g_hz(r):
    Ls = nice(r, 0.001, 50, 2)
    a = math.sqrt(Ls)
    return out(f"Estimate the distance of the habitable zone around a star of luminosity {Ls} $L_\\odot$.", a, "AU",
               ["Same flux as Earth: $a_\\text{HZ} = 1\\text{ AU}\\sqrt{L/L_\\odot}$", f"$a = \\sqrt{{{Ls}}}$", f"$a = {L(a)}$ AU"], 2, "Habitable zone", "t-radiation")


@gen(7, "t-kepler")
def g_astrometric(r):
    a = nice(r, 1, 10, 2)
    d = nice(r, 3, 30, 2)
    q = MJUP / MSUN
    th = q * a / d * 1e6
    return out(f"A Jupiter-mass planet orbits a Sun-like star at {a} AU. The star is {d} pc away. Find the angular size of the star's wobble in microarcseconds.", th, "μas",
               ["$a_\\star = a(m_p/m_\\star)$", f"$a_\\star = {a}\\times{L(q)} = {L(a*q)}$ AU", f"$\\theta = a_\\star/d = {L(a*q)}/{d}$ arcsec $= {L(th)}$ μas"], 3, "Astrometry", "t-kepler")


@gen(7, "t-kepler")
def g_transit_dur(r):
    P = nice(r, 2, 400, 2)
    a = (P / 365.25) ** (2 / 3)
    T = P * 24 / math.pi * (RSUN / (a * AU))
    return out(f"A planet orbits a Sun-like star every {P} days. Estimate its maximum transit duration in hours, using $T \\approx (P/\\pi)(R_\\star/a)$.", T, "h",
               [f"$a = P^{{2/3}} = {L(a)}$ AU (P in years)", f"$R_\\star/a = 6.96\\times10^{{8}}/{L(a*AU)} = {L(RSUN/(a*AU))}$", f"$T = ({P}\\times24/\\pi)\\times{L(RSUN/(a*AU))} = {L(T)}$ h"], 3, "Transit duration", "t-kepler")


# ---------------------------------------------------------------- chapter 8: optical telescopes and detectors
@gen(8, "t-radiation")
def g_light_gather(r):
    D1 = r.choice([0.1, 0.2, 2.4, 8.2, 10, 39])
    D2 = r.choice([x for x in [0.007, 0.1, 0.2, 2.4, 8.2, 10, 39] if x < D1])
    f = (D1 / D2) ** 2
    return out(f"How many times more light does a {D1} m telescope collect than one of {D2} m aperture?", f, "",
               ["Light $\\propto$ area $\\propto D^2$", f"$(D_1/D_2)^2 = ({D1}/{D2})^2$", f"$= {L(f)}$"], 1, "Light-gathering power", "t-radiation")


@gen(8, "t-radiation")
def g_rayleigh(r):
    D = r.choice([0.1, 0.3, 2.4, 6.5, 10, 39])
    lam = r.choice([400, 550, 700, 2200])
    th = 1.22 * lam * 1e-9 / D * 206265
    return out(f"Find the diffraction-limited angular resolution of a {D} m telescope at {lam} nm, in arcseconds.", th, "arcsec",
               ["$\\theta = 1.22\\lambda/D$", f"$\\theta = 1.22\\times{L(lam*1e-9)}/{D} = {L(th/206265)}$ rad", f"$\\theta = {L(th)}$″"], 2, "Rayleigh criterion", "t-radiation")


@gen(8, "t-units")
def g_lim_mag(r):
    D1 = r.choice([0.1, 0.2, 1, 4, 10])
    dm = 5 * math.log10(D1 / 0.007)
    return out(f"The dark-adapted eye has a 7 mm pupil and can see stars to magnitude 6. Estimate the limiting magnitude through a {D1} m telescope.", 6 + dm, "",
               ["$\\Delta m = 5\\log_{10}(D_o/D_p)$", f"$\\Delta m = 5\\log_{{10}}({D1}/0.007) = {dm:.1f}$", f"Limit $\\approx 6 + {dm:.1f} = {6+dm:.1f}$"], 2, "Limiting magnitude", "t-units", ans_text=f"{6+dm:.1f}")


@gen(8, "t-numeric")
def g_snr(r):
    snr = r.choice([10, 20, 50, 100, 200])
    t1 = nice(r, 10, 120, 2)
    s1 = nice(r, 3, snr / 2, 2)
    t2 = t1 * (snr / s1) ** 2
    return out(f"A {t1} s exposure of a faint star gives a signal-to-noise ratio of {s1}. If the noise is photon noise, how long an exposure is needed for S/N = {snr}?", t2, "s",
               ["$S/N = \\sqrt N \\propto \\sqrt t$", f"$t_2 = t_1(S_2/S_1)^2 = {t1}\\times({snr}/{s1})^2$", f"$t_2 = {L(t2)}$ s"], 2, "Signal-to-noise")


@gen(8, "t-radiation")
def g_photon_rate(r):
    F = nice(r, 1e-14, 1e-9, 2)
    D = r.choice([0.2, 1, 2.4, 8])
    lam = 550e-9
    N = F * math.pi * (D / 2) ** 2 * lam / (H * c)
    return out(f"Light of wavelength 550 nm from a star reaches Earth with flux {sf(F)} W m⁻². How many photons per second enter a {D} m telescope?", N, "s⁻¹",
               ["$E = hc/\\lambda = 3.61\\times10^{-19}$ J", f"Power collected $= F\\pi(D/2)^2 = {L(F*math.pi*(D/2)**2)}$ W", f"$N = {L(F*math.pi*(D/2)**2)}/3.61\\times10^{{-19}} = {L(N)}$ s⁻¹"], 3, "Photon counting", "t-radiation")


@gen(8, "t-units")
def g_plate_scale(r):
    f = r.choice([2000, 5000, 10000, 20000, 57600])
    pix = r.choice([9, 13.5, 15, 24])
    s = 206265 / f * pix / 1000
    return out(f"A telescope has focal length {f} mm. What angle on the sky does one {pix} μm pixel cover?", s, "arcsec",
               ["Plate scale $= 206\\,265''/f$", f"$= 206\\,265/{f} = {L(206265/f)}$″ per mm", f"pixel $= {pix/1000}$ mm $\\Rightarrow {L(s)}$″"], 2, "Plate scale", "t-units")


@gen(8, "t-radiation")
def g_resolving(r):
    R = r.choice([2000, 10000, 50000, 100000])
    dv = 3e5 / R
    return out(f"A spectrograph has resolving power $R = {R:,}$. What is the smallest velocity difference it can resolve?", dv, "km s⁻¹",
               ["$\\Delta v \\approx c/R$", f"$\\Delta v = 3.00\\times10^{{5}}/{R}$", f"$\\Delta v = {L(dv)}$ km s⁻¹"], 1, "Resolving power", "t-radiation")


# ---------------------------------------------------------------- chapter 9: telescopes across the spectrum
@gen(9, "t-radiation")
def g_xray_E(r):
    lam = nice(r, 0.01, 10, 2)
    E = 1.24 / lam
    return out(f"Find the photon energy, in keV, of X-rays of wavelength {lam} nm.", E, "keV",
               ["$E = hc/\\lambda$; $hc = 1.24$ keV nm", f"$E = 1.24/{lam}$", f"$E = {L(E)}$ keV"], 1, "X-ray photon energy", "t-radiation")


@gen(9, "t-radiation")
def g_dish_res(r):
    D = r.choice([25, 64, 76, 100, 305, 500])
    lam = r.choice([0.21, 0.06, 0.013, 0.003])
    th = 1.22 * lam / D * 206265 / 60
    return out(f"Find the angular resolution of a {D} m radio dish observing at a wavelength of {lam} m, in arcminutes.", th, "arcmin",
               ["$\\theta = 1.22\\lambda/D$", f"$\\theta = 1.22\\times{lam}/{D} = {L(1.22*lam/D)}$ rad", f"$\\theta = {L(th)}$′"], 2, "Radio resolution", "t-radiation")


@gen(9, "t-radiation")
def g_interf(r):
    B = r.choice([(36e3, "36 km"), (1e7, "10 000 km"), (16e3, "16 km"), (130, "130 m")])
    lam = r.choice([0.21, 1.3e-3, 2.2e-6, 0.06])
    th = lam / B[0] * 206265
    return out(f"An interferometer has a longest baseline of {B[1]}. Estimate its resolution at λ = {sf(lam)} m, in arcseconds.", th, "arcsec",
               ["$\\theta \\sim \\lambda/B$", f"$\\theta = {L(lam)}/{L(B[0])} = {L(lam/B[0])}$ rad", f"$\\theta = {L(th)}$″"], 2, "Interferometry", "t-radiation")


@gen(9, "t-numeric")
def g_surface(r):
    lam = r.choice([(0.21, "21 cm"), (1.3e-3, "1.3 mm"), (500e-9, "500 nm"), (10e-6, "10 μm")])
    d = lam[0] / 10
    return out(f"Roughly how accurate must a mirror surface be to work well at {lam[1]}?", d, "m",
               ["Surface error $\\lesssim \\lambda/10$", f"$\\delta = {L(lam[0])}/10$", f"$\\delta = {L(d)}$ m"], 1, "Surface accuracy")


@gen(9, "t-radiation")
def g_band_T(r):
    T = r.choice([3, 30, 300, 3000, 6000, 30000, 3e6, 1e8])
    lam = WIEN / T
    return out(f"Gas at {sf(T)} K emits as a blackbody. At what wavelength does its emission peak (which band should you observe in)?", lam, "m",
               ["$\\lambda_\\text{max} = 2.90\\times10^{-3}/T$", f"$\\lambda = 2.90\\times10^{{-3}}/{L(T)}$", f"$\\lambda = {L(lam)}$ m"], 2, "Choosing a waveband", "t-radiation")


@gen(9, "t-numeric")
def g_pinhole(r):
    F = nice(r, 0.2, 5, 2)
    lam = r.choice([400e-9, 550e-9, 1e-9])
    D = math.sqrt(lam * F)
    return out(f"Estimate the optimal pinhole diameter for a pinhole camera with screen distance {F} m at a wavelength of {sf(lam)} m.", D * 1e3, "mm",
               ["$D \\sim \\sqrt{\\lambda F}$", f"$D = \\sqrt{{{L(lam)}\\times{F}}}$", f"$D = {L(D)}$ m $= {L(D*1e3)}$ mm"], 2, "Pinhole optics")


# ---------------------------------------------------------------- chapter 10: the message in a spectrum
@gen(10, "t-radiation")
def g_rydberg(r):
    n1 = r.choice([1, 2, 3])
    n2 = n1 + r.choice([1, 2, 3, 4])
    inv = 1.097e7 * (1 / n1 ** 2 - 1 / n2 ** 2)
    return out(f"Use the Rydberg formula to find the wavelength of the hydrogen line from $n = {n2}$ to $n = {n1}$.", 1e9 / inv, "nm",
               ["$1/\\lambda = R_\\infty(1/n_1^2 - 1/n_2^2)$", f"$1/\\lambda = 1.097\\times10^{{7}}(1/{n1**2} - 1/{n2**2}) = {L(inv)}$ m⁻¹", f"$\\lambda = {L(1e9/inv)}$ nm"], 2, "Rydberg formula", "t-radiation")


@gen(10, "t-numeric")
def g_boltz(r):
    T = r.choice([5000, 6000, 8000, 10000, 15000, 20000])
    ratio = 4 * math.exp(-10.2 * EV / (KB * T))
    return out(f"Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at {T} K ($g_n = 2n^2$, $E_2 - E_1 = 10.2$ eV).", ratio, "",
               ["$N_2/N_1 = (g_2/g_1)e^{-\\Delta E/kT}$, $g_2/g_1 = 4$", f"$\\Delta E/kT = 10.2\\times1.60\\times10^{{-19}}/(1.38\\times10^{{-23}}\\times{T}) = {L(10.2*EV/(KB*T))}$", f"$N_2/N_1 = 4e^{{-{L(10.2*EV/(KB*T))}}} = {L(ratio)}$"], 3, "Boltzmann excitation")


@gen(10, "t-radiation")
def g_doppler(r):
    line = r.choice([("Hα", 656.3), ("Hβ", 486.1), ("Na D", 589.0)])
    v = nice(r, 5, 500, 2) * r.choice([1, -1])
    lo = line[1] * (1 + v / 3e5)
    return out(f"The {line[0]} line (rest {line[1]} nm) is observed at {lo:.3f} nm. Find the radial velocity.", v, "km s⁻¹",
               ["$v = c(\\lambda - \\lambda_0)/\\lambda_0$", f"$\\Delta\\lambda = {lo - line[1]:.3f}$ nm", f"$v = 3.00\\times10^{{5}}\\times{lo - line[1]:.3f}/{line[1]} = {L(v)}$ km s⁻¹"], 2, "Doppler shift", "t-radiation")


@gen(10, "t-radiation")
def g_thermal_width(r):
    T = r.choice([5000, 10000, 20000, 1e6])
    atom = r.choice([("hydrogen", 1.0), ("helium", 4.0), ("iron", 56)])
    v = math.sqrt(2 * KB * T / (atom[1] * MU))
    dl = 656.3 * v / c if atom[0] == "hydrogen" else 500 * v / c
    lam0 = 656.3 if atom[0] == "hydrogen" else 500
    return out(f"Estimate the thermal Doppler width $\\Delta\\lambda$ of a {atom[0]} line at {lam0} nm in gas at {sf(T)} K.", dl, "nm",
               ["$\\Delta\\lambda/\\lambda \\approx \\sqrt{2kT/m}/c$", f"$\\sqrt{{2kT/m}} = {L(v)}$ m s⁻¹", f"$\\Delta\\lambda = {lam0}\\times{L(v)}/3.00\\times10^{{8}} = {L(dl)}$ nm"], 3, "Line broadening", "t-radiation")


@gen(10, "t-radiation")
def g_ion_edge(r):
    n = r.choice([1, 2, 3])
    lam = 91.18 * n ** 2
    return out(f"What is the longest wavelength of light that can ionise hydrogen from the $n = {n}$ level?", lam, "nm",
               [f"Ionisation energy from level $n$: $13.6/n^2 = {L(13.6/n**2)}$ eV", "$\\lambda = hc/E = 1240/E$ nm", f"$\\lambda = {L(lam)}$ nm"], 2, "Ionisation edges", "t-radiation")


@gen(10, "t-numeric")
def g_eq_width(r):
    w = nice(r, 0.02, 0.5, 2)
    depth = r.choice([0.2, 0.4, 0.5, 0.8])
    W = w * depth
    return out(f"An absorption line is roughly a rectangle {w} nm wide in which the flux drops by {int(depth*100)} % below the continuum. Find its equivalent width.", W, "nm",
               ["$w = \\int(1 - F_\\lambda/F_c)d\\lambda$", f"$w \\approx {w}\\times{depth}$", f"$w = {L(W)}$ nm"], 1, "Equivalent width")


# ---------------------------------------------------------------- chapter 11: the properties of stars
@gen(11, "t-radiation")
def g_lum_flux(r):
    F = nice(r, 1e-12, 1e-7, 2)
    d = nice(r, 2, 500, 2)
    Lw = 4 * math.pi * (d * PC) ** 2 * F
    return out(f"A star {d} pc away delivers a bolometric flux of {sf(F)} W m⁻². Find its luminosity in solar units.", Lw / LSUN, "L_☉",
               ["$L = 4\\pi d^2F$", f"$d = {L(d*PC)}$ m", f"$L = 4\\pi({L(d*PC)})^2\\times{L(F)} = {L(Lw)}$ W", f"$L = {L(Lw/LSUN)}\\,L_\\odot$"], 3, "Luminosity", "t-radiation")


@gen(11, "t-radiation")
def g_radius_LT(r):
    s = r.choice([x for x in STARS if x["name"] != "Sun"])
    R = math.sqrt(s["L"]) * (TSUN / s["T"]) ** 2
    return out(f"{s['name']} has $L = {sf(s['L'])}\\,L_\\odot$ and $T = {s['T']}$ K. Find its radius in solar radii.", R, "R_☉",
               ["$R/R_\\odot = (L/L_\\odot)^{1/2}(T_\\odot/T)^2$", f"$= \\sqrt{{{sf(s['L'])}}}\\times(5772/{s['T']})^2$", f"$R = {L(R)}\\,R_\\odot$"], 2, "Stellar radii", "t-radiation")


@gen(11, "t-kepler")
def g_binary_mass(r):
    a = nice(r, 2, 100, 2)
    P = nice(r, math.sqrt(a ** 3 / 6), math.sqrt(a ** 3 / 0.8), 2)
    M = a ** 3 / P ** 2
    return out(f"A visual binary has a semi-major axis of {a} AU and a period of {P} years. Find the total mass.", M, "M_☉",
               ["$M_1 + M_2 = a^3/P^2$ (AU, yr)", f"$= {a}^3/{P}^2$", f"$= {L(M)}\\,M_\\odot$"], 2, "Binary masses", "t-kepler")


@gen(11, "t-kepler")
def g_mass_ratio(r):
    v1 = nice(r, 10, 80, 2)
    v2 = nice(r, v1, 3 * v1, 2)
    Mt = nice(r, 2, 20, 2)
    M1 = Mt * v2 / (v1 + v2)
    return out(f"In a binary of total mass {Mt} $M_\\odot$ the stars orbit at {v1} and {v2} km s⁻¹. Find the mass of the slower star.", M1, "M_☉",
               ["$M_1/M_2 = v_2/v_1$", f"$M_1 = M\\,v_2/(v_1 + v_2)$", f"$M_1 = {Mt}\\times{v2}/{L(v1+v2)} = {L(M1)}\\,M_\\odot$"], 2, "Mass ratio", "t-kepler")


@gen(11, "t-interior")
def g_ml(r):
    M = nice(r, 0.3, 20, 2)
    Lx = M ** 3.5
    t = 10 * M ** -2.5
    return out(f"Use $L \\propto M^{{3.5}}$ and $t \\approx 10\\text{{ Gyr}}(M/M_\\odot)^{{-2.5}}$ to estimate the main-sequence lifetime of a {M} $M_\\odot$ star.", t, "Gyr",
               [f"$L = {M}^{{3.5}} = {L(Lx)}\\,L_\\odot$", "$t \\propto M/L \\propto M^{-2.5}$", f"$t = 10\\times{M}^{{-2.5}} = {L(t)}$ Gyr"], 2, "Mass–luminosity", "t-interior")


@gen(11, "t-units")
def g_abs_mag_L(r):
    Ls = nice(r, 0.001, 1e5, 2)
    M = 4.74 - 2.5 * math.log10(Ls)
    return out(f"A star has luminosity {sf(Ls)} $L_\\odot$. Find its absolute bolometric magnitude ($M_{{\\text{{bol}},\\odot}} = 4.74$).", M, "",
               ["$M = M_\\odot - 2.5\\log_{10}(L/L_\\odot)$", f"$M = 4.74 - 2.5\\log_{{10}}({sf(Ls)})$", f"$M = {M:.2f}$"], 2, "Absolute magnitude", "t-units", ans_text=f"{M:.2f}")


@gen(11, "t-kepler")
def g_sb_mass(r):
    P = nice(r, 1, 30, 2)
    v1 = nice(r, 20, 120, 2)
    v2 = nice(r, v1, 2 * v1, 2)
    M = P * DAY * ((v1 + v2) * 1e3) ** 3 / (2 * math.pi * G) / MSUN
    return out(f"An eclipsing (edge-on) double-lined binary has period {P} days and orbital speeds {v1} and {v2} km s⁻¹. Find the total mass.", M, "M_☉",
               ["$a = (v_1 + v_2)P/2\\pi$; $M = 4\\pi^2a^3/GP^2 = P(v_1+v_2)^3/2\\pi G$", f"$(v_1 + v_2) = {L((v1+v2)*1e3)}$ m s⁻¹, $P = {L(P*DAY)}$ s",
                f"$M = {L(P*DAY)}\\times({L((v1+v2)*1e3)})^3/(2\\pi\\times6.67\\times10^{{-11}}) = {L(M*MSUN)}$ kg", f"$M = {L(M)}\\,M_\\odot$"], 4, "Spectroscopic binaries", "t-kepler")


# ---------------------------------------------------------------- chapter 12: why stars shine
@gen(12, "t-interior")
def g_kh(r):
    s = r.choice([("the Sun", 1, 1, 1), ("a 10 $M_\\odot$ star", 10, 6, 1e4), ("a 0.3 $M_\\odot$ star", 0.3, 0.3, 0.01)])
    t = G * (s[1] * MSUN) ** 2 / (s[2] * RSUN * s[3] * LSUN) / YEAR
    return out(f"Estimate the Kelvin–Helmholtz timescale of {s[0]} (M = {s[1]} $M_\\odot$, R = {s[2]} $R_\\odot$, L = {sf(s[3])} $L_\\odot$).", t, "yr",
               ["$t_\\text{KH} \\approx GM^2/RL$", f"$= 6.67\\times10^{{-11}}({L(s[1]*MSUN)})^2/({L(s[2]*RSUN)}\\times{L(s[3]*LSUN)})$", f"$= {L(t*YEAR)}$ s $= {L(t)}$ yr"], 3, "Kelvin–Helmholtz timescale", "t-interior")


@gen(12, "t-interior")
def g_mass_loss(r):
    Ls = nice(r, 0.1, 1e5, 2)
    m = Ls * LSUN / c ** 2
    return out(f"A star of luminosity {sf(Ls)} $L_\\odot$ shines by fusion. How much mass does it convert into energy each second?", m, "kg s⁻¹",
               ["$\\dot M = L/c^2$", f"$L = {L(Ls*LSUN)}$ W", f"$\\dot M = {L(Ls*LSUN)}/(3.00\\times10^{{8}})^2 = {L(m)}$ kg s⁻¹"], 2, "Mass into energy", "t-interior")


@gen(12, "t-interior")
def g_nuc_time(r):
    M = nice(r, 0.5, 10, 2)
    Ls = M ** 3.5
    t = 0.1 * 0.007 * M * MSUN * c ** 2 / (Ls * LSUN) / YEAR
    return out(f"A {M} $M_\\odot$ star has $L = {L(Ls)}\\,L_\\odot$. Estimate its nuclear timescale if 10% of its hydrogen fuses with efficiency 0.007.", t, "yr",
               ["$t_\\text{nuc} = f\\epsilon Mc^2/L$", f"$= 0.1\\times0.007\\times{L(M*MSUN)}\\times9.0\\times10^{{16}}/{L(Ls*LSUN)}$", f"$= {L(t*YEAR)}$ s $= {L(t)}$ yr"], 3, "Nuclear timescale", "t-interior")


@gen(12, "t-interior")
def g_coulomb(r):
    pair = r.choice([("two protons", 1, 1), ("a proton and a carbon nucleus", 1, 6), ("two helium nuclei", 2, 2), ("a proton and a nitrogen nucleus", 1, 7)])
    rr = r.choice([1.5, 2, 3, 4])
    E = 1.44 * pair[1] * pair[2] / rr
    return out(f"Find the height of the Coulomb barrier, in MeV, between {pair[0]} at a separation of {rr} fm.", E, "MeV",
               ["$E_C = \\eta Z_1Z_2e^2/r$ with $\\eta e^2 = 1.44$ MeV fm", f"$E_C = 1.44\\times{pair[1]}\\times{pair[2]}/{rr}$", f"$E_C = {L(E)}$ MeV"], 2, "Coulomb barrier", "t-interior")


@gen(12, "t-interior")
def g_pp_energy(r):
    dm = 4 * 1.007825 - 4.002603
    E = dm * 931.5
    frac = dm / (4 * 1.007825)
    return out("Four hydrogen atoms (1.007825 u each) fuse into one helium-4 atom (4.002603 u). Find the energy released, in MeV (1 u = 931.5 MeV/c²).", E, "MeV",
               [f"$\\Delta m = 4\\times1.007825 - 4.002603 = {dm:.6f}$ u", f"$E = {dm:.6f}\\times931.5$", f"$E = {L(E)}$ MeV (a fraction {L(frac)} of the mass)"], 2, "Fusion energy", "t-interior")


@gen(12, "t-interior")
def g_debroglie(r):
    E = nice(r, 1, 20, 2)
    lam = H / math.sqrt(2 * MP * E * 1e3 * EV)
    return out(f"Find the de Broglie wavelength of a proton with kinetic energy {E} keV, in femtometres.", lam * 1e15, "fm",
               ["$\\lambda = h/\\sqrt{2mE}$", f"$E = {L(E*1e3*EV)}$ J", f"$\\lambda = 6.63\\times10^{{-34}}/\\sqrt{{2\\times1.67\\times10^{{-27}}\\times{L(E*1e3*EV)}}} = {L(lam)}$ m", f"$= {L(lam*1e15)}$ fm"], 3, "Quantum tunnelling")


@gen(12, "t-interior")
def g_total_output(r):
    t = nice(r, 1, 10, 2)
    E = LSUN * t * 1e9 * YEAR
    return out(f"How much energy has the Sun radiated in {t} billion years at its present luminosity?", E, "J",
               ["$E = Lt$", f"$t = {t}\\times10^{{9}}\\times3.16\\times10^{{7}} = {L(t*1e9*YEAR)}$ s", f"$E = 3.83\\times10^{{26}}\\times{L(t*1e9*YEAR)} = {L(E)}$ J"], 2, "Solar energy budget", "t-interior")


# ---------------------------------------------------------------- chapter 13: simple models of stars
@gen(13, "t-interior")
def g_freefall(r):
    rho = r.choice([1410, 1e-3, 1e-17, 1e9, 1e5])
    t = math.sqrt(3 * math.pi / (32 * G * rho))
    return out(f"Find the free-fall time of a cloud or star of mean density {sf(rho)} kg m⁻³.", t, "s",
               ["$t_\\text{ff} = \\sqrt{3\\pi/32G\\rho}$", f"$= \\sqrt{{3\\pi/(32\\times6.67\\times10^{{-11}}\\times{L(rho)})}}$", f"$= {L(t)}$ s"], 2, "Free-fall time", "t-interior")


@gen(13, "t-interior")
def g_central_P(r):
    M = nice(r, 0.3, 10, 2)
    R = nice(r, 0.3, 5, 2)
    rho = M * MSUN / (4 / 3 * math.pi * (R * RSUN) ** 3)
    Pc = 2 * G * M * MSUN * rho / (R * RSUN)
    return out(f"Estimate the central pressure of a star of {M} $M_\\odot$ and {R} $R_\\odot$ using $P_c \\approx 2GM\\bar\\rho/R$.", Pc, "Pa",
               [f"$\\bar\\rho = 3M/4\\pi R^3 = {L(rho)}$ kg m⁻³", "$P_c \\approx 2GM\\bar\\rho/R$", f"$P_c = 2\\times6.67\\times10^{{-11}}\\times{L(M*MSUN)}\\times{L(rho)}/{L(R*RSUN)} = {L(Pc)}$ Pa"], 3, "Central pressure", "t-interior")


@gen(13, "t-interior")
def g_central_T(r):
    M = nice(r, 0.2, 20, 2)
    R = M ** 0.8
    T = G * M * MSUN * 0.6 * MP / (KB * R * RSUN)
    return out(f"Estimate the central temperature of a main-sequence star of {M} $M_\\odot$ and radius {L(R)} $R_\\odot$, using $T_c \\approx GM\\mu m_H/kR$ with $\\mu = 0.6$.", T, "K",
               ["$T_c \\approx GM\\mu m_H/kR$", f"$= 6.67\\times10^{{-11}}\\times{L(M*MSUN)}\\times0.6\\times1.67\\times10^{{-27}}/(1.38\\times10^{{-23}}\\times{L(R*RSUN)})$", f"$T_c = {L(T)}$ K"], 3, "Central temperature", "t-interior")


@gen(13, "t-interior")
def g_diffusion(r):
    l = r.choice([1e-4, 1e-3, 1e-2])
    R = r.choice([1, 0.5, 2])
    t = (R * RSUN) ** 2 / (l * c) / YEAR
    return out(f"Photons in a star of radius {R} $R_\\odot$ have a mean free path of {sf(l)} m. Estimate the photon diffusion time in years.", t, "yr",
               ["$t \\approx R^2/\\ell c$", f"$= ({L(R*RSUN)})^2/({L(l)}\\times3.00\\times10^{{8}})$", f"$= {L(t*YEAR)}$ s $= {L(t)}$ yr"], 2, "Photon diffusion", "t-interior")


@gen(13, "t-interior")
def g_virial_T(r):
    M = nice(r, 0.5, 5, 2)
    R = nice(r, 0.5, 5, 2)
    E = 3 * G * (M * MSUN) ** 2 / (5 * R * RSUN)
    return out(f"Find the gravitational potential energy $3GM^2/5R$ of a uniform star of {M} $M_\\odot$ and {R} $R_\\odot$, and hence its thermal energy from the virial theorem. Give the thermal energy.", E / 2, "J",
               ["$|E_g| = 3GM^2/5R$", f"$|E_g| = 3\\times6.67\\times10^{{-11}}\\times({L(M*MSUN)})^2/(5\\times{L(R*RSUN)}) = {L(E)}$ J", f"Virial: $E_\\text{{th}} = |E_g|/2 = {L(E/2)}$ J"], 3, "Virial theorem", "t-interior")


@gen(13, "t-interior")
def g_ml_scaling(r):
    M = r.choice([2, 3, 5, 0.5])
    f = M ** 3
    return out(f"The diffusion model gives $L \\propto M^3$. By what factor is the luminosity of a {M} $M_\\odot$ star larger than the Sun's?", f, "",
               ["$L \\propto M^3$", f"$L/L_\\odot = {M}^3$", f"$= {L(f)}$"], 1, "Mass–luminosity")


# ---------------------------------------------------------------- chapter 14: white dwarfs and degeneracy
@gen(14, "t-interior")
def g_wd_density(r):
    M = nice(r, 0.5, 1.3, 2)
    R = nice(r, 3000, 12000, 2)
    rho = M * MSUN / (4 / 3 * math.pi * (R * 1e3) ** 3)
    return out(f"Find the mean density of a white dwarf of {M} $M_\\odot$ and radius {R:,} km.", rho, "kg m⁻³",
               ["$\\bar\\rho = 3M/4\\pi R^3$", f"$= 3\\times{L(M*MSUN)}/(4\\pi({L(R*1e3)})^3)$", f"$= {L(rho)}$ kg m⁻³"], 2, "White dwarf density", "t-interior")


@gen(14, "t-gravity")
def g_grav_redshift(r):
    M = nice(r, 0.5, 1.2, 2)
    R = nice(r, 4000, 10000, 2)
    z = G * M * MSUN / (R * 1e3 * c ** 2)
    return out(f"Find the gravitational redshift $\\Delta\\lambda/\\lambda$ of light from a white dwarf of {M} $M_\\odot$ and radius {R:,} km, and the equivalent Doppler velocity. Give the velocity.", z * 3e5, "km s⁻¹",
               ["$\\Delta\\lambda/\\lambda \\approx GM/Rc^2$", f"$= 6.67\\times10^{{-11}}\\times{L(M*MSUN)}/({L(R*1e3)}\\times9.0\\times10^{{16}}) = {L(z)}$", f"$v = cz = {L(z*3e5)}$ km s⁻¹"], 2, "Gravitational redshift", "t-gravity")


@gen(14, "t-radiation")
def g_wd_radius(r):
    Ls = nice(r, 0.001, 0.1, 2)
    T = nice(r, 8000, 40000, 2)
    R = math.sqrt(Ls * LSUN / (4 * math.pi * SIG * T ** 4))
    return out(f"A white dwarf has $L = {Ls}\\,L_\\odot$ and $T = {sf(T)}$ K. Find its radius in km.", R / 1e3, "km",
               ["$R = \\sqrt{L/4\\pi\\sigma T^4}$", f"$= \\sqrt{{{L(Ls*LSUN)}/(4\\pi\\times5.67\\times10^{{-8}}\\times{L(T)}^4)}}$", f"$R = {L(R)}$ m $= {L(R/1e3)}$ km"], 3, "White dwarf radius", "t-radiation")


@gen(14, "t-interior")
def g_mr_scaling(r):
    M1 = r.choice([0.6, 0.8])
    M2 = r.choice([1.0, 1.2, 0.4])
    R1 = r.choice([8700, 7000])
    R2 = R1 * (M2 / M1) ** (-1 / 3)
    return out(f"A {M1} $M_\\odot$ white dwarf has radius {R1} km. Use $R \\propto M^{{-1/3}}$ to estimate the radius of a {M2} $M_\\odot$ white dwarf.", R2, "km",
               ["$R \\propto M^{-1/3}$", f"$R_2 = R_1(M_2/M_1)^{{-1/3}} = {R1}\\times({M2}/{M1})^{{-1/3}}$", f"$R_2 = {L(R2)}$ km"], 2, "Mass–radius relation", "t-interior")


@gen(14, "t-interior")
def g_ne(r):
    rho = r.choice([1e8, 1e9, 3e9, 1e10])
    n = rho / (2 * MP)
    return out(f"Find the electron number density in carbon–oxygen white-dwarf matter of density {sf(rho)} kg m⁻³ ($\\mu_e = 2$).", n, "m⁻³",
               ["$n_e = \\rho/\\mu_em_p$", f"$= {L(rho)}/(2\\times1.67\\times10^{{-27}})$", f"$n_e = {L(n)}$ m⁻³"], 1, "Electron density", "t-interior")


@gen(14, "t-interior")
def g_deg_p(r):
    n = r.choice([1e33, 1e35, 3e35, 1e36])
    p = HBAR * n ** (1 / 3)
    Pd = HBAR ** 2 * n ** (5 / 3) / ME
    return out(f"Estimate the degeneracy pressure $P \\sim \\hbar^2n^{{5/3}}/m_e$ of electrons at $n = {L(n)}$ m⁻³.", Pd, "Pa",
               ["$P \\sim \\hbar^2n^{5/3}/m_e$", f"$n^{{5/3}} = {L(n**(5/3))}$", f"$P = (1.05\\times10^{{-34}})^2\\times{L(n**(5/3))}/9.11\\times10^{{-31}} = {L(Pd)}$ Pa"], 2, "Degeneracy pressure", "t-interior")


# ---------------------------------------------------------------- chapter 15: when stars grow old
@gen(15, "t-interior")
def g_ms_life(r):
    M = nice(r, 0.5, 30, 2)
    t = 10 * M ** -2.5
    return out(f"Estimate the main-sequence lifetime of a {M} $M_\\odot$ star using $t \\approx 10\\text{{ Gyr}}(M/M_\\odot)^{{-2.5}}$.", t, "Gyr",
               ["$t = 10\\text{ Gyr}\\times M^{-2.5}$", f"$= 10\\times{M}^{{-2.5}}$", f"$= {L(t)}$ Gyr"], 1, "Main-sequence lifetime", "t-interior")


@gen(15, "t-interior")
def g_turnoff(r):
    t = nice(r, 0.01, 13, 2)
    M = (t / 10) ** (-1 / 2.5)
    return out(f"A star cluster is {t} Gyr old. What is the mass of the stars now leaving the main sequence?", M, "M_☉",
               ["$t = 10\\text{ Gyr}\\times M^{-2.5}$", f"$M = (t/10)^{{-1/2.5}} = ({t}/10)^{{-0.4}}$", f"$M = {L(M)}\\,M_\\odot$"], 2, "Cluster ages", "t-interior")


@gen(15, "t-interior")
def g_jeans(r):
    T = r.choice([10, 20, 50, 100])
    n = r.choice([1e8, 1e9, 1e10, 1e11])
    rho = n * 2 * MP
    M = (KB * T / (G * 2 * MP)) ** 1.5 * rho ** -0.5
    return out(f"Estimate the Jeans mass $M_J \\sim (kT/G\\mu m_H)^{{3/2}}\\rho^{{-1/2}}$ for H₂ gas ($\\mu = 2$) at {T} K with $n = {L(n)}$ m⁻³.", M / MSUN, "M_☉",
               [f"$\\rho = n\\mu m_H = {L(rho)}$ kg m⁻³", f"$kT/G\\mu m_H = {L(KB*T/(G*2*MP))}$", f"$M_J = {L(M)}$ kg $= {L(M/MSUN)}\\,M_\\odot$"], 3, "Jeans mass", "t-interior")


@gen(15, "t-radiation")
def g_giant_radius(r):
    s = r.choice([x for x in STARS if x["R"] > 20])
    R = math.sqrt(s["L"]) * (TSUN / s["T"]) ** 2
    return out(f"{s['name']} has $L = {sf(s['L'])}\\,L_\\odot$ and $T = {s['T']}$ K. Find its radius in AU.", R * RSUN / AU, "AU",
               ["$R/R_\\odot = (L/L_\\odot)^{1/2}(T_\\odot/T)^2$", f"$R = {L(R)}\\,R_\\odot$", f"$R = {L(R*RSUN)}$ m $= {L(R*RSUN/AU)}$ AU"], 3, "Giant stars", "t-radiation")


@gen(15, "t-numeric")
def g_pgas_prad(r):
    T = nice(r, 1e7, 1e8, 2)
    rho = r.choice([1e3, 1e4, 1e5])
    Pg = rho * KB * T / (0.6 * MP)
    Pr = ARAD * T ** 4 / 3
    return out(f"In a stellar core at $T = {L(T)}$ K and $\\rho = {L(rho)}$ kg m⁻³ ($\\mu = 0.6$), find the ratio of radiation pressure to gas pressure.", Pr / Pg, "",
               [f"$P_\\text{{gas}} = \\rho kT/\\mu m_H = {L(Pg)}$ Pa", f"$P_\\text{{rad}} = aT^4/3 = {L(Pr)}$ Pa", f"ratio $= {L(Pr/Pg)}$"], 3, "Gas and radiation pressure")


@gen(15, "t-interior")
def g_he_core(r):
    M = nice(r, 0.8, 3, 2)
    f = 0.1
    E = f * 0.007 * M * MSUN * c ** 2
    return out(f"About 10% of a {M} $M_\\odot$ star's hydrogen turns into helium on the main sequence. How much energy does this release?", E, "J",
               ["$E = f\\epsilon Mc^2$", f"$= 0.1\\times0.007\\times{L(M*MSUN)}\\times(3.00\\times10^{{8}})^2$", f"$E = {L(E)}$ J"], 2, "Main-sequence energy budget", "t-interior")


# ---------------------------------------------------------------- chapter 16: supernovae, neutron stars and pulsars
@gen(16, "t-gravity")
def g_ns_spin(r):
    P0 = r.choice([1, 10, 30])
    R0 = r.choice([5000, 10000, 20000])
    P = P0 * DAY * (10 / R0) ** 2
    return out(f"A stellar core of radius {R0:,} km rotating once every {P0} days collapses to a 10 km neutron star. Find the new spin period, conserving angular momentum.", P * 1e3, "ms",
               ["$P_f = P_i(R_f/R_i)^2$", f"$P_i = {L(P0*DAY)}$ s", f"$P_f = {L(P0*DAY)}\\times(10/{R0})^2 = {L(P)}$ s $= {L(P*1e3)}$ ms"], 2, "Spin-up by collapse", "t-gravity")


@gen(16, "t-gravity")
def g_field_amp(r):
    B0 = r.choice([1e-4, 1e-3, 1e-2])
    R0 = r.choice([7e5, 1e6, 1e4])
    B = B0 * (R0 / 10) ** 2
    return out(f"A star with a {sf(B0)} T field and radius {R0:,} km collapses to a 10 km neutron star, conserving magnetic flux. Find the new field.", B, "T",
               ["$B_f = B_i(R_i/R_f)^2$", f"$= {L(B0)}\\times({L(R0)}/10)^2$", f"$B_f = {L(B)}$ T"], 2, "Field amplification", "t-gravity")


@gen(16, "t-gravity")
def g_binding(r):
    M = nice(r, 1.2, 2.0, 2)
    R = nice(r, 10, 14, 2)
    E = G * (M * MSUN) ** 2 / (R * 1e3)
    return out(f"Estimate the gravitational binding energy $GM^2/R$ released when a {M} $M_\\odot$ neutron star of radius {R} km forms.", E, "J",
               ["$E \\sim GM^2/R$", f"$= 6.67\\times10^{{-11}}({L(M*MSUN)})^2/{L(R*1e3)}$", f"$E = {L(E)}$ J"], 2, "Binding energy", "t-gravity")


@gen(16, "t-numeric")
def g_rot_ke(r):
    P = nice(r, 0.0016, 1, 2)
    I = 0.4 * 1.4 * MSUN * 1e4 ** 2
    E = 2 * math.pi ** 2 * I / P ** 2
    return out(f"Find the rotational kinetic energy of a 1.4 $M_\\odot$, 10 km neutron star spinning with period {P} s ($I = \\tfrac25MR^2$).", E, "J",
               [f"$I = 0.4\\times{L(1.4*MSUN)}\\times(10^{{4}})^2 = {L(I)}$ kg m²", "$E = 2\\pi^2I/P^2$", f"$E = 2\\pi^2\\times{L(I)}/{P}^2 = {L(E)}$ J"], 3, "Rotational energy")


@gen(16, "t-numeric")
def g_spindown(r):
    P = nice(r, 0.03, 2, 2)
    Pd = nice(r, 1e-16, 5e-13, 2)
    I = 1e38
    E = 4 * math.pi ** 2 * I * Pd / P ** 3
    return out(f"A pulsar has $P = {P}$ s and $\\dot P = {L(Pd)}$. Find its spin-down power, taking $I = 10^{{38}}$ kg m².", E, "W",
               ["$\\dot E = 4\\pi^2I\\dot P/P^3$", f"$= 4\\pi^2\\times10^{{38}}\\times{L(Pd)}/{P}^3$", f"$\\dot E = {L(E)}$ W"], 2, "Spin-down power")


@gen(16, "t-numeric")
def g_char_age(r):
    P = nice(r, 0.03, 3, 2)
    Pd = nice(r, 1e-16, 5e-13, 2)
    t = P / (2 * Pd) / YEAR
    return out(f"Find the characteristic age of a pulsar with $P = {P}$ s and $\\dot P = {L(Pd)}$.", t, "yr",
               ["$\\tau = P/2\\dot P$", f"$= {P}/(2\\times{L(Pd)}) = {L(P/(2*Pd))}$ s", f"$\\tau = {L(t)}$ yr"], 2, "Characteristic age")


@gen(16, "t-numeric")
def g_pulsar_B(r):
    P = nice(r, 0.03, 3, 2)
    Pd = nice(r, 1e-16, 5e-13, 2)
    B = 3.2e15 * math.sqrt(P * Pd)
    return out(f"Estimate the surface magnetic field of a pulsar with $P = {P}$ s and $\\dot P = {L(Pd)}$.", B, "T",
               ["$B \\approx 3.2\\times10^{15}\\sqrt{P\\dot P}$ T", f"$= 3.2\\times10^{{15}}\\sqrt{{{P}\\times{L(Pd)}}}$", f"$B = {L(B)}$ T"], 2, "Pulsar magnetic field")


@gen(16, "t-numeric")
def g_dm(r):
    DM = nice(r, 5, 500, 2)
    nu = r.choice([0.4, 1.0, 1.4])
    nu2 = r.choice([x for x in [0.4, 1.0, 1.4, 3.0] if x > nu])
    dt = 4.15e-3 * DM * (nu ** -2 - nu2 ** -2)
    return out(f"A pulsar has dispersion measure {DM} pc cm⁻³. By how much is its pulse at {nu} GHz delayed relative to {nu2} GHz?", dt, "s",
               ["$\\Delta t = 4.15\\text{ ms}\\times\\text{DM}\\times(\\nu_1^{-2} - \\nu_2^{-2})$", f"$= 4.15\\times10^{{-3}}\\times{DM}\\times({nu}^{{-2}} - {nu2}^{{-2}})$", f"$\\Delta t = {L(dt)}$ s"], 2, "Dispersion")


# ---------------------------------------------------------------- chapter 17: radiation from accelerated charges
@gen(17, "t-plasma")
def g_larmor(r):
    a = nice(r, 1e15, 1e22, 2)
    P = QE ** 2 * a ** 2 / (6 * math.pi * EPS0 * c ** 3)
    return out(f"An electron is accelerated at {sf(a)} m s⁻². Find the power it radiates (Larmor formula).", P, "W",
               ["$P = q^2a^2/6\\pi\\varepsilon_0c^3$", f"$= (1.60\\times10^{{-19}})^2({L(a)})^2/(6\\pi\\times8.85\\times10^{{-12}}\\times(3.00\\times10^{{8}})^3)$", f"$P = {L(P)}$ W"], 2, "Larmor formula", "t-plasma")


@gen(17, "t-plasma")
def g_brems(r):
    n = nice(r, 1e2, 1e5, 2)
    T = nice(r, 1e7, 1e8, 2)
    eps = 1.4e-40 * T ** 0.5 * n * n * 1.2
    return out(f"Find the thermal bremsstrahlung power per unit volume of hydrogen plasma with $n_e = n_i = {L(n)}$ m⁻³ at $T = {L(T)}$ K ($\\bar g = 1.2$).", eps, "W m⁻³",
               ["$\\varepsilon = 1.4\\times10^{-40}Z^2T^{1/2}n_en_i\\bar g$", f"$= 1.4\\times10^{{-40}}\\times({L(T)})^{{1/2}}\\times({L(n)})^2\\times1.2$", f"$\\varepsilon = {L(eps)}$ W m⁻³"], 2, "Thermal bremsstrahlung", "t-plasma")


@gen(17, "t-plasma")
def g_cooling(r):
    n = nice(r, 1e2, 1e5, 2)
    T = nice(r, 1e7, 1e8, 2)
    eps = 1.4e-40 * T ** 0.5 * n * n * 1.2
    u = 3 * n * KB * T
    t = u / eps / YEAR
    return out(f"Find the bremsstrahlung cooling time of hydrogen plasma with $n_e = n_i = {L(n)}$ m⁻³ at $T = {L(T)}$ K ($\\bar g = 1.2$).", t, "yr",
               [f"$u = \\tfrac32(n_e + n_i)kT = {L(u)}$ J m⁻³", f"$\\varepsilon = 1.4\\times10^{{-40}}T^{{1/2}}n^2\\bar g = {L(eps)}$ W m⁻³", f"$t = u/\\varepsilon = {L(u/eps)}$ s $= {L(t)}$ yr"], 3, "Cooling time", "t-plasma")


@gen(17, "t-plasma")
def g_kev_T(r):
    E = nice(r, 0.5, 15, 2)
    T = E * 1e3 * EV / KB
    return out(f"The X-ray spectrum of a galaxy cluster cuts off at $kT = {E}$ keV. What is the gas temperature?", T, "K",
               ["$T = E/k$", f"$= {E}\\times10^{{3}}\\times1.60\\times10^{{-19}}/1.38\\times10^{{-23}}$", f"$T = {L(T)}$ K"], 1, "Temperature from X-rays", "t-plasma")


@gen(17, "t-plasma")
def g_impulse(r):
    b = nice(r, 1e-11, 1e-9, 2)
    v = nice(r, 1e6, 1e8, 2)
    z = r.choice([1, 2, 26])
    dp = z * QE ** 2 / (2 * math.pi * EPS0 * b * v)
    return out(f"A nucleus of charge {z}e passes an electron at collision parameter {sf(b)} m with speed {sf(v)} m s⁻¹. Find the momentum given to the electron.", dp, "kg m s⁻¹",
               ["$\\Delta p = ze^2/2\\pi\\varepsilon_0bv$", f"$= {z}\\times(1.60\\times10^{{-19}})^2/(2\\pi\\times8.85\\times10^{{-12}}\\times{L(b)}\\times{L(v)})$", f"$\\Delta p = {L(dp)}$ kg m s⁻¹"], 2, "Ionisation losses", "t-plasma")


@gen(17, "t-plasma")
def g_ion_ratio(r):
    p1 = r.choice([("an alpha particle", 2), ("a carbon nucleus", 6), ("an iron nucleus", 26)])
    f = p1[1] ** 2
    return out(f"By what factor is the ionisation loss rate of {p1[0]} greater than that of a proton at the same speed?", f, "",
               ["$-dE/dx \\propto z^2/v^2$; same $v$", f"ratio $= z^2 = {p1[1]}^2$", f"$= {f}$"], 1, "Ionisation losses", "t-plasma")


# ---------------------------------------------------------------- chapter 18: synchrotron radiation and Compton scattering
@gen(18, "t-plasma")
def g_gyrofreq(r):
    B = r.choice([1e-9, 1e-4, 1, 1e8])
    nu = QE * B / (2 * math.pi * ME)
    return out(f"Find the gyrofrequency of a non-relativistic electron in a {sf(B)} T field.", nu, "Hz",
               ["$\\nu_g = eB/2\\pi m_e$", f"$= 1.60\\times10^{{-19}}\\times{L(B)}/(2\\pi\\times9.11\\times10^{{-31}})$", f"$\\nu_g = {L(nu)}$ Hz"], 1, "Gyrofrequency", "t-plasma")


@gen(18, "t-plasma")
def g_sync_loss(r):
    B = nice(r, 1e-10, 1e-7, 2)
    g = nice(r, 1e3, 1e6, 2)
    P = 1.06e-14 * B ** 2 * g ** 2
    return out(f"Find the synchrotron power of an electron with Lorentz factor {sf(g)} in a field of {sf(B)} T (pitch-angle averaged).", P, "W",
               ["$-dE/dt = 1.06\\times10^{-14}B^2\\gamma^2$ W", f"$= 1.06\\times10^{{-14}}\\times({L(B)})^2\\times({L(g)})^2$", f"$= {L(P)}$ W"], 1, "Synchrotron power", "t-plasma")


@gen(18, "t-plasma")
def g_sync_life(r):
    B = nice(r, 1e-10, 1e-7, 2)
    g = nice(r, 1e3, 1e6, 2)
    t = 7.7 / (B ** 2 * g) / YEAR
    return out(f"Estimate the synchrotron lifetime of an electron with $\\gamma = {L(g)}$ in a {sf(B)} T field.", t, "yr",
               ["$\\tau = \\gamma m_ec^2/(1.06\\times10^{-14}B^2\\gamma^2) \\approx 7.7/(B^2\\gamma)$ s", f"$\\tau = 7.7/(({L(B)})^2\\times{L(g)}) = {L(7.7/(B**2*g))}$ s", f"$\\tau = {L(t)}$ yr"], 2, "Synchrotron lifetime", "t-plasma")


@gen(18, "t-plasma")
def g_crit_gamma(r):
    nu = r.choice([1.4e9, 5e9, 1e10, 5e14, 2.4e17])
    B = nice(r, 1e-10, 1e-7, 2)
    g = math.sqrt(nu / (4.2e10 * B))
    return out(f"What Lorentz factor must electrons have to radiate synchrotron emission at {sf(nu)} Hz in a {sf(B)} T field?", g, "",
               ["$\\nu_c = 4.2\\times10^{10}\\gamma^2B$", f"$\\gamma^2 = {L(nu)}/(4.2\\times10^{{10}}\\times{L(B)}) = {L(g**2)}$", f"$\\gamma = {L(g)}$"], 2, "Critical frequency", "t-plasma")


@gen(18, "t-plasma")
def g_alpha_p(r):
    alpha = r.choice([0.5, 0.6, 0.7, 0.75, 0.8, 1.0])
    p = 2 * alpha + 1
    return out(f"A radio source has spectral index α = {alpha} ($S_\\nu \\propto \\nu^{{-\\alpha}}$). What is the power-law index $p$ of its electron energy spectrum?", p, "",
               ["$\\alpha = (p-1)/2$", f"$p = 2\\alpha + 1 = 2\\times{alpha} + 1$", f"$p = {p:.1f}$"], 1, "Spectral index", "t-plasma", ans_text=f"{p:.1f}")


@gen(18, "t-plasma")
def g_ic_boost(r):
    g = r.choice([100, 500, 1000, 3000, 1e4])
    e0 = r.choice([(6.3e-4, "CMB"), (1.0, "starlight"), (1e-5, "radio")])
    e1 = 4 / 3 * g ** 2 * e0[0]
    return out(f"Electrons with $\\gamma = {sf(g)}$ inverse-Compton scatter {e0[1]} photons of energy {sf(e0[0])} eV. Find the mean energy of the scattered photons.", e1, "eV",
               ["$\\langle\\varepsilon_1\\rangle = \\tfrac43\\gamma^2\\varepsilon_0$", f"$= \\tfrac43\\times({sf(g)})^2\\times{L(e0[0])}$", f"$= {L(e1)}$ eV"], 2, "Inverse Compton", "t-plasma")


@gen(18, "t-plasma")
def g_compton(r):
    th = r.choice([30, 60, 90, 120, 180])
    dl = 2.43e-12 * (1 - math.cos(math.radians(th)))
    return out(f"An X-ray photon is Compton-scattered by a free electron through {th}°. Find the increase in its wavelength.", dl, "m",
               ["$\\Delta\\lambda = (h/m_ec)(1 - \\cos\\theta)$", f"$= 2.43\\times10^{{-12}}(1 - \\cos{th}^\\circ)$", f"$\\Delta\\lambda = {L(dl)}$ m"], 2, "Compton scattering", "t-plasma")


@gen(18, "t-plasma")
def g_ic_ratio(r):
    B = nice(r, 1e-11, 1e-8, 2)
    um = B ** 2 / (2 * MU0)
    ur = 4.2e-14
    return out(f"Electrons sit in a {sf(B)} T field and the CMB ($u_\\text{{rad}} = 4.2\\times10^{{-14}}$ J m⁻³). Find the ratio of inverse Compton to synchrotron losses.", ur / um, "",
               ["$P_\\text{IC}/P_\\text{sync} = u_\\text{rad}/u_\\text{mag}$", f"$u_\\text{{mag}} = B^2/2\\mu_0 = {L(um)}$ J m⁻³", f"ratio $= 4.2\\times10^{{-14}}/{L(um)} = {L(ur/um)}$"], 2, "Inverse Compton vs synchrotron", "t-plasma")


@gen(18, "t-plasma")
def g_faraday(r):
    RM = nice(r, 5, 500, 2)
    lam = r.choice([0.06, 0.21, 0.5, 1.0])
    chi = RM * lam ** 2 * 180 / math.pi
    return out(f"A radio source has rotation measure {RM} rad m⁻². By how many degrees is its plane of polarisation rotated at λ = {lam} m?", chi, "°",
               ["$\\Delta\\chi = \\text{RM}\\,\\lambda^2$", f"$= {RM}\\times{lam}^2 = {L(RM*lam**2)}$ rad", f"$= {L(chi)}$°"], 2, "Faraday rotation", "t-plasma")


# ---------------------------------------------------------------- chapter 19: accretion power and X-ray binaries
@gen(19, "t-gravity")
def g_eddington(r):
    M = r.choice([1.4, 10, 1e6, 1e8, 1e9])
    LE = 1.26e31 * M
    return out(f"Find the Eddington luminosity of a {sf(M)} $M_\\odot$ object.", LE, "W",
               ["$L_E = 4\\pi GMm_pc/\\sigma_T = 1.26\\times10^{31}(M/M_\\odot)$ W", f"$L_E = 1.26\\times10^{{31}}\\times{L(M)}$", f"$L_E = {L(LE)}$ W"], 1, "Eddington luminosity", "t-gravity")


@gen(19, "t-gravity")
def g_acc_lum(r):
    acc = r.choice([("neutron star", 1.4, 10e3), ("white dwarf", 0.8, 7e6)])
    md = nice(r, 1e12, 1e15, 2)
    eta = G * acc[1] * MSUN / (acc[2] * c ** 2)
    Lw = eta * md * c ** 2
    return out(f"Gas accretes onto a {acc[0]} ({acc[1]} $M_\\odot$, radius {sf(acc[2]/1e3)} km) at {sf(md)} kg s⁻¹. Find the efficiency and the luminosity. Give the luminosity.", Lw, "W",
               ["$\\eta = GM/Rc^2$", f"$\\eta = 6.67\\times10^{{-11}}\\times{L(acc[1]*MSUN)}/({L(acc[2])}\\times9.0\\times10^{{16}}) = {L(eta)}$", f"$L = \\eta\\dot mc^2 = {L(Lw)}$ W"], 3, "Accretion luminosity", "t-gravity")


@gen(19, "t-gravity")
def g_edd_rate(r):
    M = r.choice([1.4, 10, 1e8])
    eta = r.choice([0.1, 0.06])
    md = 1.26e31 * M / (eta * c ** 2)
    return out(f"Find the Eddington accretion rate for a {sf(M)} $M_\\odot$ object with efficiency η = {eta}.", md, "kg s⁻¹",
               ["$\\dot m_E = L_E/\\eta c^2$", f"$L_E = {L(1.26e31*M)}$ W", f"$\\dot m_E = {L(1.26e31*M)}/({eta}\\times9.0\\times10^{{16}}) = {L(md)}$ kg s⁻¹"], 2, "Eddington accretion rate", "t-gravity")


@gen(19, "t-radiation")
def g_acc_T(r):
    Lw = nice(r, 1e29, 1e31, 2)
    R = r.choice([10e3, 30e3, 100e3])
    T = (Lw / (4 * math.pi * R ** 2 * SIG)) ** 0.25
    return out(f"An accreting compact object radiates {sf(Lw)} W from a region of radius {sf(R/1e3)} km. Estimate the blackbody temperature.", T, "K",
               ["$T = (L/4\\pi R^2\\sigma)^{1/4}$", f"$= ({L(Lw)}/(4\\pi\\times({L(R)})^2\\times5.67\\times10^{{-8}}))^{{1/4}}$", f"$T = {L(T)}$ K"], 2, "Accretion temperatures", "t-radiation")


@gen(19, "t-kepler")
def g_mass_function(r):
    P = nice(r, 0.2, 10, 2)
    K = nice(r, 50, 250, 2)
    f = P * DAY * (K * 1e3) ** 3 / (2 * math.pi * G) / MSUN
    return out(f"The companion star in an X-ray binary has orbital period {P} days and radial-velocity amplitude {K} km s⁻¹. Find the mass function.", f, "M_☉",
               ["$f(M) = PK^3/2\\pi G$", f"$= {L(P*DAY)}\\times({L(K*1e3)})^3/(2\\pi\\times6.67\\times10^{{-11}})$", f"$f = {L(f*MSUN)}$ kg $= {L(f)}\\,M_\\odot$ (black hole if above 3)"], 3, "Mass function", "t-kepler")


@gen(19, "t-gravity")
def g_isco(r):
    M = r.choice([5, 10, 20, 4e6, 1e9])
    R = 6 * G * M * MSUN / c ** 2
    return out(f"Find the radius of the innermost stable circular orbit around a non-rotating black hole of {sf(M)} $M_\\odot$.", R / 1e3, "km",
               ["$r_\\text{ISCO} = 6GM/c^2$", f"$= 6\\times6.67\\times10^{{-11}}\\times{L(M*MSUN)}/9.0\\times10^{{16}}$", f"$= {L(R)}$ m $= {L(R/1e3)}$ km"], 2, "ISCO", "t-gravity")


@gen(19, "t-kepler")
def g_roche_lobe(r):
    q = r.choice([0.1, 0.2, 0.3, 0.5, 0.7])
    a = nice(r, 1, 30, 2)
    rl = 0.46 * (q / (1 + q)) ** (1 / 3) * a
    return out(f"In a binary with separation {a} $R_\\odot$, the donor has mass ratio $q = M_2/M_1 = {q}$. Estimate its Roche-lobe radius.", rl, "R_☉",
               ["$r_L/a \\approx 0.46[q/(1+q)]^{1/3}$", f"$= 0.46\\times({q}/{1+q})^{{1/3}} = {L(rl/a)}$", f"$r_L = {L(rl)}\\,R_\\odot$"], 2, "Roche lobes", "t-kepler")


# ---------------------------------------------------------------- chapter 20: cosmic rays, plasmas and particle acceleration
@gen(20, "t-plasma")
def g_gyroradius(r):
    E = r.choice([1e12, 1e15, 1e18, 1e20])
    B = nice(r, 1e-10, 1e-9, 2)
    rg = E / (c * B) / PC
    return out(f"Find the gyroradius of a {sf(E)} eV proton in a {sf(B)} T field, in parsecs.", rg, "pc",
               ["$r_g = E/ecB$ (ultra-relativistic)", f"$E/e = {L(E)}$ V", f"$r_g = {L(E)}/(3.00\\times10^{{8}}\\times{L(B)}) = {L(rg*PC)}$ m $= {L(rg)}$ pc"], 2, "Gyroradius", "t-plasma")


@gen(20, "t-plasma")
def g_debye(r):
    T = r.choice([1e4, 1e6, 1e7, 1e8])
    n = r.choice([1e5, 1e3, 1e10, 1e30])
    lam = 69 * math.sqrt(T / n)
    return out(f"Find the Debye length in a plasma at {sf(T)} K with electron density {sf(n)} m⁻³.", lam, "m",
               ["$\\lambda_D = 69(T/n_e)^{1/2}$ m", f"$= 69\\times({L(T)}/{L(n)})^{{1/2}}$", f"$\\lambda_D = {L(lam)}$ m"], 1, "Debye length", "t-plasma")


@gen(20, "t-plasma")
def g_plasma_freq(r):
    n = r.choice([3e4, 1e6, 1e10, 1e12])
    nu = 8.98 * math.sqrt(n)
    return out(f"Find the plasma frequency for an electron density of {sf(n)} m⁻³.", nu, "Hz",
               ["$\\nu_p = 8.98\\sqrt{n_e}$ Hz", f"$= 8.98\\sqrt{{{L(n)}}}$", f"$\\nu_p = {L(nu)}$ Hz"], 1, "Plasma frequency", "t-plasma")


@gen(20, "t-plasma")
def g_alfven(r):
    B = nice(r, 1e-10, 1e-8, 2)
    n = r.choice([1e5, 1e6, 1e7])
    v = B / math.sqrt(MU0 * n * MP)
    return out(f"Find the Alfvén speed in hydrogen gas of density {sf(n)} protons m⁻³ with a {sf(B)} T field.", v / 1e3, "km s⁻¹",
               ["$v_A = B/\\sqrt{\\mu_0\\rho}$", f"$\\rho = {L(n*MP)}$ kg m⁻³", f"$v_A = {L(B)}/\\sqrt{{1.26\\times10^{{-6}}\\times{L(n*MP)}}} = {L(v)}$ m s⁻¹ $= {L(v/1e3)}$ km s⁻¹"], 2, "Alfvén speed", "t-plasma")


@gen(20, "t-plasma")
def g_shock_T(r):
    v = nice(r, 300, 10000, 2)
    T = 3 / 16 * 0.6 * MP * (v * 1e3) ** 2 / KB
    return out(f"A supernova blast wave moves at {v} km s⁻¹. Estimate the post-shock temperature ($\\mu = 0.6$).", T, "K",
               ["$kT = \\tfrac{3}{16}\\mu m_pv_s^2$", f"$= \\tfrac{{3}}{{16}}\\times0.6\\times1.67\\times10^{{-27}}\\times({L(v*1e3)})^2/k$", f"$T = {L(T)}$ K"], 2, "Shock heating", "t-plasma")


@gen(20, "t-plasma")
def g_dsa(r):
    rr = r.choice([4, 3.5, 3, 2.5])
    p = (rr + 2) / (rr - 1)
    return out(f"A shock has compression ratio $r = {rr}$. What power-law index $p$ does diffusive shock acceleration give ($N(E) \\propto E^{{-p}}$)?", p, "",
               ["$p = (r+2)/(r-1)$", f"$= ({rr}+2)/({rr}-1)$", f"$p = {L(p)}$"], 1, "Shock acceleration", "t-plasma")


@gen(20, "t-plasma")
def g_hillas(r):
    B = nice(r, 1e-10, 1e-4, 2)
    R = r.choice([(PC, "1 pc"), (1e3 * PC, "1 kpc"), (1e5 * PC, "100 kpc"), (1e7, "10 000 km")])
    E = c * B * R[0]
    return out(f"Use the Hillas criterion to estimate the maximum proton energy an accelerator of size {R[1]} with a {sf(B)} T field can reach, in eV.", E, "eV",
               ["$E_\\text{max} \\approx ZecBR$, so in eV: $E = cBR$", f"$= 3.00\\times10^{{8}}\\times{L(B)}\\times{L(R[0])}$", f"$E_\\text{{max}} = {L(E)}$ eV"], 2, "Hillas criterion", "t-plasma")


@gen(20, "t-plasma")
def g_mag_pressure(r):
    B = nice(r, 1e-10, 1e-8, 2)
    Pb = B ** 2 / (2 * MU0)
    return out(f"Find the magnetic pressure of a {sf(B)} T interstellar field, and express it in eV cm⁻³. Give the value in pascals.", Pb, "Pa",
               ["$P_B = B^2/2\\mu_0$", f"$= ({L(B)})^2/(2\\times1.26\\times10^{{-6}})$", f"$P_B = {L(Pb)}$ Pa $= {L(Pb/EV/1e6)}$ eV cm⁻³"], 2, "Magnetic pressure", "t-plasma")


# ---------------------------------------------------------------- chapter 21: the Milky Way and the interstellar medium
@gen(21, "t-tides")
def g_mw_mass(r):
    R = nice(r, 4, 25, 2)
    v = nice(r, 180, 260, 2)
    M = (v * 1e3) ** 2 * R * 1e3 * PC / G / MSUN
    return out(f"Gas orbits the Galactic centre at {v} km s⁻¹ at a radius of {R} kpc. Find the mass enclosed.", M, "M_☉",
               ["$M = v^2R/G$", f"$R = {L(R*1e3*PC)}$ m", f"$M = ({L(v*1e3)})^2\\times{L(R*1e3*PC)}/6.67\\times10^{{-11}} = {L(M*MSUN)}$ kg", f"$M = {L(M)}\\,M_\\odot$"], 3, "Galactic mass", "t-tides")


@gen(21, "t-tides")
def g_gal_year(r):
    R = nice(r, 5, 15, 2)
    v = nice(r, 200, 240, 2)
    P = 2 * math.pi * R * 1e3 * PC / (v * 1e3) / YEAR / 1e6
    return out(f"A star orbits the Galactic centre at {R} kpc with speed {v} km s⁻¹. How long does one orbit take, in millions of years?", P, "Myr",
               ["$P = 2\\pi R/v$", f"$= 2\\pi\\times{L(R*1e3*PC)}/{L(v*1e3)} = {L(P*1e6*YEAR)}$ s", f"$P = {L(P)}$ Myr"], 2, "Galactic year", "t-tides")


@gen(21, "t-tides")
def g_virial(r):
    s = nice(r, 5, 350, 2)
    R = r.choice([(0.005, "5 pc"), (5, "5 kpc"), (10, "10 kpc"), (0.003, "3 pc")])
    M = (s * 1e3) ** 2 * R[0] * 1e3 * PC / G / MSUN
    return out(f"A bound system has velocity dispersion {s} km s⁻¹ and radius {R[1]}. Estimate its mass with $M \\approx \\sigma_v^2R/G$.", M, "M_☉",
               ["$M \\approx \\sigma_v^2R/G$", f"$= ({L(s*1e3)})^2\\times{L(R[0]*1e3*PC)}/6.67\\times10^{{-11}}$", f"$M = {L(M*MSUN)}$ kg $= {L(M)}\\,M_\\odot$"], 2, "Virial mass", "t-tides")


@gen(21, "t-kepler")
def g_sgra(r):
    a = nice(r, 500, 3000, 2)
    P = round(math.sqrt(a ** 3 / 4.1e6))
    M = a ** 3 / P ** 2
    return out(f"A star orbits Sgr A* with semi-major axis {a} AU and period {P} years. Find the black hole's mass.", M, "M_☉",
               ["$M = a^3/P^2$ (AU, yr, $M_\\odot$)", f"$= {a}^3/{P}^2$", f"$M = {L(M)}\\,M_\\odot$"], 2, "Weighing Sgr A*", "t-kepler")


@gen(21, "t-tides")
def g_stromgren(r):
    Q = r.choice([1e47, 1e48, 1e49, 1e50])
    n = r.choice([1e6, 1e7, 1e8, 1e9])
    R = (3 * Q / (4 * math.pi * n ** 2 * 2.6e-19)) ** (1 / 3)
    return out(f"A hot star emits {sf(Q)} ionising photons per second into hydrogen of density {sf(n)} m⁻³. Find the Strömgren radius in parsecs ($\\alpha_B = 2.6\\times10^{{-19}}$ m³ s⁻¹).", R / PC, "pc",
               ["$R_S = (3Q/4\\pi n^2\\alpha_B)^{1/3}$", f"$= (3\\times{L(Q)}/(4\\pi\\times({L(n)})^2\\times2.6\\times10^{{-19}}))^{{1/3}}$", f"$R_S = {L(R)}$ m $= {L(R/PC)}$ pc"], 3, "Strömgren sphere", "t-tides")


@gen(21, "t-radiation")
def g_21cm(r):
    v = nice(r, 10, 300, 2) * r.choice([1, -1])
    nu = 1420.406 * (1 - v / 3e5)
    return out(f"Neutral hydrogen gas emits the 21 cm line (rest 1420.406 MHz). It is observed at {nu:.3f} MHz. Find the line-of-sight velocity (positive = receding).", v, "km s⁻¹",
               ["$v = c(\\nu_0 - \\nu)/\\nu_0$", f"$\\Delta\\nu = {1420.406 - nu:.3f}$ MHz", f"$v = 3.00\\times10^{{5}}\\times{1420.406 - nu:.3f}/1420.406 = {L(v)}$ km s⁻¹"], 2, "21 cm line", "t-radiation")


@gen(21, "t-units")
def g_reddening(r):
    E = round(r.uniform(0.1, 1.5), 2)
    A = 3.1 * E
    f = 10 ** (0.4 * A)
    return out(f"A star has colour excess $E(B-V) = {E}$. Find the V-band extinction and by what factor the dust dims the star. Give the dimming factor.", f, "",
               ["$A_V = 3.1E(B-V)$", f"$A_V = 3.1\\times{E} = {A:.2f}$ mag", f"factor $= 10^{{0.4A_V}} = {L(f)}$"], 2, "Dust extinction", "t-units")


@gen(21, "t-tides")
def g_ff_cloud(r):
    n = r.choice([1e8, 1e9, 1e10, 1e11])
    rho = n * 2 * MP
    t = math.sqrt(3 * math.pi / (32 * G * rho)) / YEAR
    return out(f"Find the free-fall time of a molecular cloud core of H₂ number density {sf(n)} m⁻³, in years.", t, "yr",
               [f"$\\rho = n\\times2m_H = {L(rho)}$ kg m⁻³", "$t_\\text{ff} = \\sqrt{3\\pi/32G\\rho}$", f"$t_\\text{{ff}} = {L(t*YEAR)}$ s $= {L(t)}$ yr"], 2, "Free-fall time", "t-tides")


# ---------------------------------------------------------------- chapter 22: galaxies, clusters and dark matter
@gen(22, "t-tides")
def g_hubble_d(r):
    z = nice(r, 0.003, 0.1, 2)
    v = z * 3e5
    d = v / 70
    return out(f"A galaxy has redshift $z = {z}$. Find its distance using Hubble's law ($H_0 = 70$ km s⁻¹ Mpc⁻¹).", d, "Mpc",
               ["$v = cz$, $d = v/H_0$", f"$v = 3.00\\times10^{{5}}\\times{z} = {L(v)}$ km s⁻¹", f"$d = {L(v)}/70 = {L(d)}$ Mpc"], 2, "Hubble's law", "t-tides")


@gen(22, "t-tides")
def g_hubble_time(r):
    H0 = r.choice([60, 67, 70, 73, 80])
    t = MPC / 1e3 / H0 / YEAR / 1e9
    return out(f"Find the Hubble time $1/H_0$ for $H_0 = {H0}$ km s⁻¹ Mpc⁻¹, in billions of years.", t, "Gyr",
               ["$t_H = 1/H_0$", f"$H_0 = {H0}/3.09\\times10^{{19}} = {L(H0/(MPC/1e3))}$ s⁻¹", f"$t_H = {L(MPC/1e3/H0)}$ s $= {L(t)}$ Gyr"], 2, "Hubble time", "t-tides")


@gen(22, "t-tides")
def g_flat_rc(r):
    v = nice(r, 100, 300, 2)
    R = nice(r, 20, 100, 2)
    M = (v * 1e3) ** 2 * R * 1e3 * PC / G / MSUN
    return out(f"A spiral galaxy's rotation curve stays flat at {v} km s⁻¹ out to {R} kpc. Find the mass within that radius.", M, "M_☉",
               ["$M(r) = v^2r/G$", f"$= ({L(v*1e3)})^2\\times{L(R*1e3*PC)}/6.67\\times10^{{-11}}$", f"$M = {L(M*MSUN)}$ kg $= {L(M)}\\,M_\\odot$"], 2, "Flat rotation curves", "t-tides")


@gen(22, "t-tides")
def g_cluster(r):
    s = nice(r, 500, 1200, 2)
    R = nice(r, 1, 3, 2)
    M = (s * 1e3) ** 2 * R * MPC / G / MSUN
    return out(f"A cluster of galaxies has velocity dispersion {s} km s⁻¹ and radius {R} Mpc. Estimate its mass.", M, "M_☉",
               ["$M \\approx \\sigma_v^2R/G$", f"$= ({L(s*1e3)})^2\\times{L(R*MPC)}/6.67\\times10^{{-11}}$", f"$M = {L(M)}\\,M_\\odot$"], 2, "Cluster masses", "t-tides")


@gen(22, "t-tides")
def g_einstein(r):
    M = r.choice([1e11, 1e12, 1e14, 1e15])
    DL = r.choice([500, 1000])
    DS = DL * 2
    DLS = DS - DL
    th = math.sqrt(4 * G * M * MSUN / c ** 2 * DLS / (DL * DS * MPC)) * 206265
    return out(f"A lens of {sf(M)} $M_\\odot$ lies {DL} Mpc away, with the source at {DS} Mpc ($D_{{LS}} = {DLS}$ Mpc, ignoring cosmology). Find the Einstein radius in arcseconds.", th, "arcsec",
               ["$\\theta_E = \\sqrt{(4GM/c^2)D_{LS}/D_LD_S}$", f"$4GM/c^2 = {L(4*G*M*MSUN/c**2)}$ m", f"$D_{{LS}}/D_LD_S = {L(DLS/(DL*DS*MPC))}$ m⁻¹", f"$\\theta_E = {L(th/206265)}$ rad $= {L(th)}$″"], 3, "Gravitational lensing", "t-tides")


@gen(22, "t-tides")
def g_tully(r):
    f = r.choice([1.5, 2, 0.5, 1.2])
    Lr = f ** 4
    return out(f"Spiral A rotates {f} times faster than spiral B. Use the Tully–Fisher relation $L \\propto v^4$ to find the ratio of their luminosities.", Lr, "",
               ["$L \\propto v^4$", f"$L_A/L_B = {f}^4$", f"$= {L(Lr)}$"], 1, "Tully–Fisher relation", "t-tides")


@gen(22, "t-gravity")
def g_deflection(r):
    M = r.choice([(MSUN, RSUN, "the Sun at its limb"), (1e12 * MSUN, 30e3 * PC, "a 10¹² $M_\\odot$ galaxy at 30 kpc")])
    a = 4 * G * M[0] / (c ** 2 * M[1]) * 206265
    return out(f"Find the angle by which light is deflected passing {M[2]}.", a, "arcsec",
               ["$\\alpha = 4GM/c^2b$", f"$= 4\\times6.67\\times10^{{-11}}\\times{L(M[0])}/(9.0\\times10^{{16}}\\times{L(M[1])})$", f"$\\alpha = {L(a/206265)}$ rad $= {L(a)}$″"], 2, "Light deflection", "t-gravity")


@gen(22, "t-tides")
def g_ml_ratio(r):
    M = r.choice([1e11, 5e11, 1e14, 1e15])
    Lx = M / r.choice([5, 10, 30, 100, 300])
    return out(f"A system has mass {sf(M)} $M_\\odot$ and luminosity {sf(Lx)} $L_\\odot$. Find its mass-to-light ratio.", M / Lx, "",
               ["$M/L$ in solar units", f"$= {L(M)}/{L(Lx)}$", f"$= {L(M/Lx)}$"], 1, "Mass-to-light ratio", "t-tides")


# ---------------------------------------------------------------- chapter 23: active galaxies and supermassive black holes
@gen(23, "t-tides")
def g_var_size(r):
    dt = r.choice([(3600, "1 hour"), (86400, "1 day"), (7 * 86400, "1 week"), (30 * 86400, "1 month")])
    R = c * dt[0]
    return out(f"A quasar's brightness varies in {dt[1]}. What is the maximum size of the emitting region, in AU?", R / AU, "AU",
               ["$R \\lesssim c\\,\\Delta t$", f"$= 3.00\\times10^{{8}}\\times{L(dt[0])} = {L(R)}$ m", f"$= {L(R/AU)}$ AU"], 2, "Variability", "t-tides")


@gen(23, "t-gravity")
def g_min_bh(r):
    Lq = nice(r, 1e37, 1e41, 2)
    M = Lq / 1.26e31
    return out(f"A quasar has luminosity {sf(Lq)} W. What is the minimum mass of its black hole?", M, "M_☉",
               ["$L \\leq L_E = 1.26\\times10^{31}(M/M_\\odot)$ W", f"$M \\geq {L(Lq)}/1.26\\times10^{{31}}$", f"$M \\geq {L(M)}\\,M_\\odot$"], 2, "Eddington limit", "t-gravity")


@gen(23, "t-gravity")
def g_qso_fuel(r):
    Lq = nice(r, 1e37, 1e41, 2)
    md = Lq / (0.1 * c ** 2)
    my = md * YEAR / MSUN
    return out(f"How much mass per year must a quasar of {sf(Lq)} W accrete, if η = 0.1?", my, "M_☉ yr⁻¹",
               ["$\\dot m = L/\\eta c^2$", f"$= {L(Lq)}/(0.1\\times9.0\\times10^{{16}}) = {L(md)}$ kg s⁻¹", f"$= {L(md)}\\times3.16\\times10^{{7}}/1.99\\times10^{{30}} = {L(my)}\\,M_\\odot$ yr⁻¹"], 3, "Fuelling a quasar", "t-gravity")


@gen(23, "t-tides")
def g_reverb(r):
    tau = nice(r, 3, 100, 2)
    v = nice(r, 1000, 8000, 2)
    M = (v * 1e3) ** 2 * c * tau * DAY / G / MSUN
    return out(f"An AGN's broad lines lag the continuum by {tau} days and have width {v} km s⁻¹. Estimate the black-hole mass ($f = 1$).", M, "M_☉",
               ["$R = c\\tau$; $M = v^2R/G$", f"$R = 3.00\\times10^{{8}}\\times{L(tau*DAY)} = {L(c*tau*DAY)}$ m", f"$M = ({L(v*1e3)})^2\\times{L(c*tau*DAY)}/6.67\\times10^{{-11}} = {L(M*MSUN)}$ kg", f"$M = {L(M)}\\,M_\\odot$"], 3, "Reverberation mapping", "t-tides")


@gen(23, "t-tides")
def g_superluminal(r):
    b = r.choice([0.9, 0.95, 0.98, 0.99, 0.995])
    th = r.choice([5, 10, 15, 20, 30])
    ba = b * math.sin(math.radians(th)) / (1 - b * math.cos(math.radians(th)))
    return out(f"A blob in a jet moves at {b}c at {th}° to our line of sight. Find its apparent transverse speed in units of c.", ba, "c",
               ["$\\beta_\\text{app} = \\beta\\sin\\theta/(1 - \\beta\\cos\\theta)$", f"$= {b}\\sin{th}^\\circ/(1 - {b}\\cos{th}^\\circ)$", f"$\\beta_\\text{{app}} = {L(ba)}$"], 2, "Superluminal motion", "t-tides")


@gen(23, "t-tides")
def g_shadow(r):
    bh = r.choice([("M87*", 6.5e9, 16.8 * MPC), ("Sgr A*", 4.0e6, 8.2e3 * PC), ("a $10^9\\,M_\\odot$ black hole at 100 Mpc", 1e9, 100 * MPC)])
    th = 10.4 * G * bh[1] * MSUN / (c ** 2 * bh[2]) * 206265e6
    return out(f"Estimate the angular diameter of the shadow of {bh[0]} (mass {sf(bh[1])} $M_\\odot$, distance {sf(bh[2])} m), in microarcseconds.", th, "μas",
               ["$\\theta \\approx 10.4GM/c^2D$", f"$GM/c^2 = {L(G*bh[1]*MSUN/c**2)}$ m", f"$\\theta = 10.4\\times{L(G*bh[1]*MSUN/c**2)}/{L(bh[2])} = {L(th/206265e6)}$ rad", f"$= {L(th)}$ μas"], 3, "Black-hole shadows", "t-tides")


@gen(23, "t-tides")
def g_gamma_min(r):
    ba = r.choice([2, 5, 8, 10, 15])
    g = math.sqrt(1 + ba ** 2)
    return out(f"A jet shows apparent superluminal speed {ba}c. What is the minimum Lorentz factor of the flow?", g, "",
               ["Maximum $\\beta_\\text{app} = \\gamma\\beta = \\sqrt{\\gamma^2 - 1}$", f"$\\gamma_\\text{{min}} = \\sqrt{{1 + \\beta_\\text{{app}}^2}} = \\sqrt{{1 + {ba}^2}}$", f"$\\gamma_\\text{{min}} = {L(g)}$"], 2, "Jet Lorentz factors", "t-tides")


@gen(23, "t-tides")
def g_bh_bulge(r):
    Mb = r.choice([1e9, 1e10, 1e11, 5e11])
    M = 0.002 * Mb
    return out(f"Use $M_\\text{{BH}} \\approx 0.002M_\\text{{bulge}}$ to estimate the black-hole mass in a bulge of {sf(Mb)} $M_\\odot$.", M, "M_☉",
               ["$M_\\text{BH} \\approx 0.002M_\\text{bulge}$", f"$= 0.002\\times{L(Mb)}$", f"$= {L(M)}\\,M_\\odot$"], 1, "Black-hole scaling", "t-tides")


# ---------------------------------------------------------------- chapter 24: cosmology and the history of the Universe
@gen(24, "t-tides")
def g_rho_c(r):
    H0 = r.choice([60, 67, 70, 73])
    Hs = H0 * 1e3 / MPC
    rho = 3 * Hs ** 2 / (8 * math.pi * G)
    return out(f"Find the critical density for $H_0 = {H0}$ km s⁻¹ Mpc⁻¹.", rho, "kg m⁻³",
               [f"$H_0 = {H0}\\times10^{{3}}/3.09\\times10^{{22}} = {L(Hs)}$ s⁻¹", "$\\rho_c = 3H_0^2/8\\pi G$", f"$\\rho_c = 3({L(Hs)})^2/(8\\pi\\times6.67\\times10^{{-11}}) = {L(rho)}$ kg m⁻³"], 3, "Critical density", "t-tides")


@gen(24, "t-tides")
def g_scale_factor(r):
    z = r.choice([0.5, 1, 2, 3, 6, 10, 1100])
    a = 1 / (1 + z)
    return out(f"When light left a galaxy at redshift $z = {z}$, what was the scale factor of the Universe?", a, "",
               ["$1 + z = 1/a$", f"$a = 1/(1 + {z})$", f"$a = {L(a)}$"], 1, "Scale factor", "t-tides")


@gen(24, "t-tides")
def g_cmb_T(r):
    z = r.choice([1, 3, 6, 10, 20, 1100, 3400])
    T = 2.725 * (1 + z)
    return out(f"What was the temperature of the cosmic background radiation at redshift {z}?", T, "K",
               ["$T = T_0(1 + z)$", f"$= 2.725\\times{1+z}$", f"$T = {L(T)}$ K"], 1, "CMB temperature", "t-tides")


@gen(24, "t-tides")
def g_md_age(r):
    H0 = r.choice([50, 60, 70, 75])
    t = 2 / 3 * MPC / 1e3 / H0 / YEAR / 1e9
    return out(f"Find the age of a flat, matter-only universe with $H_0 = {H0}$ km s⁻¹ Mpc⁻¹.", t, "Gyr",
               ["$a \\propto t^{2/3}$ gives $t_0 = 2/3H_0$", f"$1/H_0 = {L(MPC/1e3/H0/YEAR/1e9)}$ Gyr", f"$t_0 = {L(t)}$ Gyr"], 2, "Matter-dominated age", "t-tides")


@gen(24, "t-tides")
def g_helium(r):
    q = r.choice([(1, 7), (1, 6), (1, 8), (1, 5)])
    np_ = q[0] / q[1]
    Y = 2 * np_ / (1 + np_)
    return out(f"If the neutron-to-proton ratio is {q[0]}:{q[1]} when nucleosynthesis begins, and all neutrons end up in helium-4, find the helium mass fraction.", Y, "",
               ["$Y = 2(n/p)/(1 + n/p)$", f"$= 2\\times{L(np_)}/(1 + {L(np_)})$", f"$Y = {L(Y)}$"], 2, "Primordial helium", "t-tides")


@gen(24, "t-tides")
def g_rad_T(r):
    t = r.choice([0.01, 1, 100, 180, 1e4])
    T = 1e10 * t ** -0.5
    return out(f"Use $T \\approx 10^{{10}}\\text{{ K}}(t/1\\text{{ s}})^{{-1/2}}$ to find the temperature of the Universe {sf(t)} s after the Big Bang.", T, "K",
               ["$T \\approx 10^{10}t^{-1/2}$ K", f"$= 10^{{10}}\\times{L(t)}^{{-1/2}}$", f"$T = {L(T)}$ K"], 1, "Early-Universe temperature", "t-tides")


@gen(24, "t-tides")
def g_np(r):
    kT = r.choice([0.5, 0.7, 1.0, 2.0])
    np_ = math.exp(-1.29 / kT)
    return out(f"Find the equilibrium neutron-to-proton ratio at $kT = {kT}$ MeV ($\\Delta mc^2 = 1.29$ MeV).", np_, "",
               ["$n/p = e^{-\\Delta mc^2/kT}$", f"$= e^{{-1.29/{kT}}}$", f"$n/p = {L(np_)}$"], 1, "Neutron freeze-out", "t-tides")


@gen(24, "t-tides")
def g_Hz(r):
    z = r.choice([0.5, 1, 2, 3])
    E = math.sqrt(0.31 * (1 + z) ** 3 + 0.69)
    return out(f"For a flat universe with $\\Omega_m = 0.31$ and $\\Omega_\\Lambda = 0.69$, find $H(z)/H_0$ at $z = {z}$.", E, "",
               ["$H^2 = H_0^2(\\Omega_m(1+z)^3 + \\Omega_\\Lambda)$", f"$= H_0^2(0.31\\times{(1+z)**3:.3g} + 0.69)$", f"$H/H_0 = {L(E)}$"], 2, "Expansion history", "t-tides")


@gen(24, "t-tides")
def g_wavelength_z(r):
    line = r.choice([("Lyman α", 121.6), ("Hα", 656.3), ("[O III]", 500.7)])
    z = r.choice([0.5, 1, 2, 3, 6])
    lo = line[1] * (1 + z)
    return out(f"The {line[0]} line (rest {line[1]} nm) from a galaxy at $z = {z}$ is observed at what wavelength?", lo, "nm",
               ["$\\lambda_\\text{obs} = (1 + z)\\lambda_\\text{emit}$", f"$= {1+z}\\times{line[1]}$", f"$= {L(lo)}$ nm"], 1, "Cosmological redshift", "t-tides")


    n = nice(r, 1e3, 4e3, 2)
    V = 2 * math.pi * 5.9 * 71492e3 * math.pi * (1 * 71492e3) ** 2
    return out(f"Io's plasma torus is roughly a ring of radius 5.9 R_J with a circular cross-section of radius 1 R_J (R_J = 71 492 km). If it holds {n:.0f} ions per cm³, how many ions does it contain?", n * 1e6 * V, "",
               ["$V = 2\\pi R\\times\\pi a^2$", f"$V = 2\\pi(5.9\\times7.15\\times10^{{7}})\\times\\pi(7.15\\times10^{{7}})^2 = {L(V)}$ m³", f"$N = nV = {L(n*1e6)}\\times{L(V)} = {L(n*1e6*V)}$"], 3, "Io plasma torus", "t-plasma")


def make(ch, k, seed):
    """k-th generated question for chapter ch (deterministic)."""
    gens = GENS[ch]
    r = random.Random(f"{ch}-{k}-{seed}")
    f, tr = gens[k % len(gens)]
    q = f(r)
    q["ch"] = ch
    q["gen"] = f.__name__
    return q


def batch(ch, n, seed="pq"):
    return [make(ch, k, seed) for k in range(n)]
