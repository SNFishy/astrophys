"""Physical constants (CODATA 2018, rounded), Solar System data (NASA planetary fact sheets, public domain) and
astrophysical reference data (stars, galaxies, cosmological parameters, spectral lines) arranged for this site.
Used by the data sheets, the Data Book, the numeric generators, Object Facts and Higher or Lower."""

# symbol, name, value, unit, latex value
CONSTANTS = [
    ("G", "Gravitational constant", 6.674e-11, "N m² kg⁻²", r"6.67\times10^{-11}"),
    ("c", "Speed of light in vacuum", 2.998e8, "m s⁻¹", r"3.00\times10^{8}"),
    ("h", "Planck constant", 6.626e-34, "J s", r"6.63\times10^{-34}"),
    ("k_B", "Boltzmann constant", 1.381e-23, "J K⁻¹", r"1.38\times10^{-23}"),
    ("σ", "Stefan–Boltzmann constant", 5.670e-8, "W m⁻² K⁻⁴", r"5.67\times10^{-8}"),
    ("b", "Wien displacement constant", 2.898e-3, "m K", r"2.90\times10^{-3}"),
    ("e", "Elementary charge", 1.602e-19, "C", r"1.60\times10^{-19}"),
    ("m_e", "Electron mass", 9.109e-31, "kg", r"9.11\times10^{-31}"),
    ("m_p", "Proton mass", 1.673e-27, "kg", r"1.67\times10^{-27}"),
    ("u", "Atomic mass unit", 1.661e-27, "kg", r"1.66\times10^{-27}"),
    ("N_A", "Avogadro constant", 6.022e23, "mol⁻¹", r"6.02\times10^{23}"),
    ("R", "Molar gas constant", 8.314, "J mol⁻¹ K⁻¹", r"8.31"),
    ("ε₀", "Permittivity of free space", 8.854e-12, "F m⁻¹", r"8.85\times10^{-12}"),
    ("μ₀", "Permeability of free space", 1.257e-6, "H m⁻¹", r"4\pi\times10^{-7}"),
    ("g", "Acceleration of free fall at Earth's surface", 9.81, "m s⁻²", r"9.81"),
    ("ħ", "Reduced Planck constant", 1.055e-34, "J s", r"1.05\times10^{-34}"),
    ("a", "Radiation constant", 7.566e-16, "J m⁻³ K⁻⁴", r"7.57\times10^{-16}"),
    ("σ_T", "Thomson cross-section", 6.652e-29, "m²", r"6.65\times10^{-29}"),
    ("r_e", "Classical electron radius", 2.818e-15, "m", r"2.82\times10^{-15}"),
    ("R_∞", "Rydberg constant", 1.097e7, "m⁻¹", r"1.097\times10^{7}"),
    ("eV", "Electronvolt", 1.602e-19, "J", r"1.60\times10^{-19}"),
]

ASTRO = [
    ("AU", "Astronomical unit", 1.496e11, "m", r"1.496\times10^{11}"),
    ("pc", "Parsec", 3.086e16, "m", r"3.09\times10^{16}"),
    ("ly", "Light year", 9.461e15, "m", r"9.46\times10^{15}"),
    ("yr", "Year (Julian)", 3.156e7, "s", r"3.16\times10^{7}"),
    ("day", "Day", 86400, "s", r"8.64\times10^{4}"),
    ("M_☉", "Solar mass", 1.989e30, "kg", r"1.99\times10^{30}"),
    ("R_☉", "Solar radius", 6.957e8, "m", r"6.96\times10^{8}"),
    ("L_☉", "Solar luminosity", 3.828e26, "W", r"3.83\times10^{26}"),
    ("T_☉", "Solar effective temperature", 5772, "K", r"5772"),
    ("S₀", "Solar constant (flux at 1 AU)", 1361, "W m⁻²", r"1361"),
    ("M_⊕", "Earth mass", 5.972e24, "kg", r"5.97\times10^{24}"),
    ("R_⊕", "Earth mean radius", 6.371e6, "m", r"6.37\times10^{6}"),
    ("M_J", "Jupiter mass", 1.898e27, "kg", r"1.90\times10^{27}"),
    ("R_J", "Jupiter equatorial radius", 7.149e7, "m", r"7.15\times10^{7}"),
    ("M_Moon", "Moon mass", 7.346e22, "kg", r"7.35\times10^{22}"),
    ("R_Moon", "Moon mean radius", 1.737e6, "m", r"1.74\times10^{6}"),
    ("a_Moon", "Earth–Moon mean distance", 3.844e8, "m", r"3.84\times10^{8}"),
    ("B_⊕", "Earth's equatorial surface field", 3.1e-5, "T", r"3.1\times10^{-5}"),
    ("Mpc", "Megaparsec", 3.086e22, "m", r"3.09\times10^{22}"),
    ("M_bol,☉", "Absolute bolometric magnitude of the Sun", 4.74, "", r"4.74"),
    ("M_V,☉", "Absolute visual magnitude of the Sun", 4.83, "", r"4.83"),
    ("H₀", "Hubble constant (value used in calculations)", 70, "km s⁻¹ Mpc⁻¹", r"70"),
    ("T₀", "CMB temperature today", 2.725, "K", r"2.725"),
]

# Planets. a (AU), e, i (deg), P (days), rot (hours, negative = retrograde), M (kg), R (km, mean), rho (kg m^-3),
# g (m s^-2), vesc (km s^-1), A (Bond albedo), obl (deg), T (mean surface/1-bar temperature, K), moons (known, rounded), B (surface equatorial field, μT)
PLANETS = [
    dict(name="Mercury", a=0.387, e=0.206, i=7.0, P=88.0, rot=1407.6, M=3.30e23, R=2440, rho=5427, g=3.7, vesc=4.3, A=0.068, obl=0.03, T=440, moons=0, B=0.3, kind="terrestrial"),
    dict(name="Venus", a=0.723, e=0.007, i=3.4, P=224.7, rot=-5832.5, M=4.87e24, R=6052, rho=5243, g=8.9, vesc=10.4, A=0.77, obl=177.4, T=737, moons=0, B=0.0, kind="terrestrial"),
    dict(name="Earth", a=1.000, e=0.017, i=0.0, P=365.2, rot=23.93, M=5.97e24, R=6371, rho=5514, g=9.8, vesc=11.2, A=0.306, obl=23.4, T=288, moons=1, B=31, kind="terrestrial"),
    dict(name="Mars", a=1.524, e=0.093, i=1.85, P=687.0, rot=24.62, M=6.42e23, R=3390, rho=3934, g=3.7, vesc=5.0, A=0.25, obl=25.2, T=210, moons=2, B=0.0, kind="terrestrial"),
    dict(name="Jupiter", a=5.203, e=0.048, i=1.3, P=4331, rot=9.93, M=1.898e27, R=69911, rho=1326, g=24.8, vesc=59.5, A=0.343, obl=3.1, T=165, moons=95, B=428, kind="gas giant"),
    dict(name="Saturn", a=9.537, e=0.054, i=2.5, P=10747, rot=10.66, M=5.68e26, R=58232, rho=687, g=10.4, vesc=35.5, A=0.342, obl=26.7, T=134, moons=146, B=21, kind="gas giant"),
    dict(name="Uranus", a=19.19, e=0.047, i=0.8, P=30589, rot=-17.24, M=8.68e25, R=25362, rho=1270, g=8.9, vesc=21.3, A=0.30, obl=97.8, T=76, moons=28, B=23, kind="ice giant"),
    dict(name="Neptune", a=30.07, e=0.009, i=1.8, P=59800, rot=16.11, M=1.02e26, R=24622, rho=1638, g=11.2, vesc=23.5, A=0.29, obl=28.3, T=72, moons=16, B=14, kind="ice giant"),
]

# Moons and dwarf planets. host, a (km from host or AU for dwarf planets), P (days), R (km), rho (kg m^-3), note
MOONS = [
    dict(name="Moon", host="Earth", a=384400, P=27.32, R=1737, rho=3344, M=7.35e22, note="tidally locked; formed by a giant impact"),
    dict(name="Phobos", host="Mars", a=9376, P=0.319, R=11.3, rho=1876, M=1.07e16, note="inside synchronous orbit, spiralling inward"),
    dict(name="Io", host="Jupiter", a=421700, P=1.769, R=1822, rho=3528, M=8.93e22, note="most volcanically active body; tidal heating"),
    dict(name="Europa", host="Jupiter", a=671000, P=3.551, R=1561, rho=3013, M=4.80e22, note="ice shell over a salty ocean"),
    dict(name="Ganymede", host="Jupiter", a=1070400, P=7.155, R=2634, rho=1942, M=1.48e23, note="largest moon; own magnetic field"),
    dict(name="Callisto", host="Jupiter", a=1882700, P=16.69, R=2410, rho=1834, M=1.08e23, note="heavily cratered, partly differentiated"),
    dict(name="Titan", host="Saturn", a=1221870, P=15.95, R=2575, rho=1880, M=1.35e23, note="thick N₂ atmosphere; methane lakes"),
    dict(name="Enceladus", host="Saturn", a=238000, P=1.370, R=252, rho=1609, M=1.08e20, note="south-polar plumes feed the E ring"),
    dict(name="Mimas", host="Saturn", a=185540, P=0.942, R=198, rho=1150, M=3.75e19, note="2:1 resonance makes the Cassini Division"),
    dict(name="Triton", host="Neptune", a=354760, P=-5.877, R=1353, rho=2061, M=2.14e22, note="retrograde orbit: a captured Kuiper belt object"),
    dict(name="Charon", host="Pluto", a=19591, P=6.387, R=606, rho=1702, M=1.59e21, note="mutually tidally locked with Pluto"),
]

DWARFS = [
    dict(name="Ceres", a=2.77, e=0.08, P=1682, R=470, rho=2160, where="asteroid belt"),
    dict(name="Pluto", a=39.5, e=0.25, P=90560, R=1188, rho=1854, where="Kuiper belt, 3:2 resonance with Neptune"),
    dict(name="Haumea", a=43.1, e=0.19, P=103400, R=816, rho=2600, where="Kuiper belt, fast spinner with a ring"),
    dict(name="Makemake", a=45.4, e=0.16, P=111800, R=715, rho=1700, where="Kuiper belt"),
    dict(name="Eris", a=67.9, e=0.44, P=204200, R=1163, rho=2430, where="scattered disk"),
]

C = {s: v for s, n, v, u, l in CONSTANTS + ASTRO}
G, c, AU, MSUN, RSUN, LSUN, SIG = C["G"], C["c"], C["AU"], C["M_☉"], C["R_☉"], C["L_☉"], C["σ"]
KB, MP, ME, QE, MU0 = C["k_B"], C["m_p"], C["m_e"], C["e"], C["μ₀"]
YEAR, DAY, MEARTH, REARTH, MJUP = C["yr"], C["day"], C["M_⊕"], C["R_⊕"], C["M_J"]
P = {p["name"]: p for p in PLANETS}


# Main sequence by spectral type (approximate, rounded): type, T_eff (K), M (M_sun), R (R_sun), L (L_sun), M_V
MAIN_SEQUENCE = [
    ("O5", 42000, 40, 12, 5e5, -5.7), ("B0", 30000, 15, 7.0, 3e4, -4.0), ("B5", 15400, 6.0, 3.9, 800, -1.2), ("A0", 9800, 2.5, 2.4, 40, 0.6),
    ("A5", 8200, 2.0, 1.7, 12, 1.9), ("F0", 7300, 1.6, 1.5, 6.0, 2.7), ("F5", 6600, 1.4, 1.3, 3.0, 3.5), ("G0", 5900, 1.05, 1.1, 1.3, 4.4),
    ("G2 (Sun)", 5772, 1.0, 1.0, 1.0, 4.83), ("G5", 5600, 0.92, 0.92, 0.8, 5.1), ("K0", 5200, 0.8, 0.85, 0.4, 5.9), ("K5", 4400, 0.7, 0.7, 0.15, 7.4),
    ("M0", 3800, 0.5, 0.6, 0.07, 8.9), ("M5", 3100, 0.16, 0.2, 0.003, 12.3), ("M8", 2600, 0.1, 0.12, 0.0005, 17.0),
]

# Bright and nearby stars (approximate): name, spectral type, distance (pc), V, L (L_sun), T_eff (K), R (R_sun), note
STARS = [
    dict(name="Sun", sp="G2V", d=4.848e-6, V=-26.74, L=1.0, T=5772, R=1.0, note="our star, 4.6 Gyr old"),
    dict(name="Proxima Centauri", sp="M5.5V", d=1.30, V=11.1, L=0.0017, T=3000, R=0.15, note="nearest star; has an Earth-mass planet in its habitable zone"),
    dict(name="Alpha Centauri A", sp="G2V", d=1.34, V=0.01, L=1.5, T=5790, R=1.22, note="nearest Sun-like star"),
    dict(name="Barnard's Star", sp="M4V", d=1.83, V=9.5, L=0.0035, T=3200, R=0.19, note="largest proper motion, 10.4 arcsec per year"),
    dict(name="Sirius A", sp="A1V", d=2.64, V=-1.46, L=25, T=9940, R=1.71, note="brightest star in the night sky"),
    dict(name="Sirius B", sp="DA (white dwarf)", d=2.64, V=8.4, L=0.056, T=25000, R=0.0084, note="white dwarf of about one solar mass, Earth-sized"),
    dict(name="Procyon A", sp="F5IV", d=3.51, V=0.34, L=7.0, T=6530, R=2.05, note="has a white-dwarf companion"),
    dict(name="Altair", sp="A7V", d=5.1, V=0.76, L=10.6, T=7700, R=1.8, note="rotates in under 9 hours, flattened"),
    dict(name="Vega", sp="A0V", d=7.7, V=0.03, L=40, T=9600, R=2.4, note="zero point of the magnitude scale"),
    dict(name="Arcturus", sp="K1.5III", d=11.3, V=-0.05, L=170, T=4290, R=25, note="red giant, brightest star in the northern sky"),
    dict(name="Aldebaran", sp="K5III", d=20, V=0.86, L=440, T=3900, R=44, note="red giant in Taurus"),
    dict(name="Spica", sp="B1V", d=77, V=0.97, L=2e4, T=25000, R=7.5, note="hot massive binary"),
    dict(name="Polaris", sp="F7Ib", d=133, V=1.98, L=1300, T=6000, R=37, note="nearest Cepheid variable, period 4 days"),
    dict(name="Betelgeuse", sp="M1Ia", d=170, V=0.5, L=1e5, T=3600, R=800, note="red supergiant, future core-collapse supernova"),
    dict(name="Antares", sp="M1.5Iab", d=170, V=1.06, L=7.5e4, T=3570, R=680, note="red supergiant in Scorpius"),
    dict(name="Rigel", sp="B8Ia", d=260, V=0.13, L=1.2e5, T=12000, R=79, note="blue supergiant in Orion"),
]

# Galaxies and clusters (approximate): name, type, distance (Mpc), note
GALAXIES = [
    dict(name="Milky Way", type="SBbc (barred spiral)", d=0.0, note="about 10¹¹ stars, total mass about 10¹² M☉, Sun 8 kpc from the centre"),
    dict(name="Large Magellanic Cloud", type="Irregular (SBm)", d=0.050, note="satellite of the Milky Way; site of SN 1987A"),
    dict(name="Small Magellanic Cloud", type="Irregular", d=0.062, note="satellite of the Milky Way"),
    dict(name="Andromeda (M31)", type="Sb spiral", d=0.78, note="nearest large spiral, approaching at 110 km s⁻¹"),
    dict(name="Triangulum (M33)", type="Sc spiral", d=0.86, note="third-largest Local Group galaxy"),
    dict(name="M81", type="Sab spiral", d=3.6, note="bright spiral interacting with M82"),
    dict(name="Centaurus A", type="Peculiar elliptical, radio galaxy", d=3.8, note="nearest large radio galaxy, crossed by a dust lane"),
    dict(name="M87", type="Giant elliptical (E0)", d=16.8, note="6.5 × 10⁹ M☉ black hole imaged by the Event Horizon Telescope; jet"),
    dict(name="Virgo Cluster", type="Cluster", d=16.5, note="about 1300 galaxies; nearest rich cluster"),
    dict(name="Coma Cluster", type="Rich cluster", d=100, note="velocity dispersion about 1000 km s⁻¹, mass about 10¹⁵ M☉"),
    dict(name="Cygnus A", type="FR II radio galaxy", d=240, note="z = 0.056, lobes 140 kpc apart"),
    dict(name="3C 273", type="Quasar", d=750, note="first quasar identified, z = 0.158"),
]

# Cosmological parameters (Planck 2018, rounded)
COSMO = [
    ("Hubble constant (CMB)", "H₀", "67.4 km s⁻¹ Mpc⁻¹"), ("Hubble constant (local distance ladder)", "H₀", "73 km s⁻¹ Mpc⁻¹"),
    ("Value used in this course's calculations", "H₀", "70 km s⁻¹ Mpc⁻¹"), ("Hubble time 1/H₀ (H₀ = 70)", "t_H", "14.0 Gyr"),
    ("Age of the Universe", "t₀", "13.8 Gyr"), ("Critical density (H₀ = 70)", "ρ_c", "9.2 × 10⁻²⁷ kg m⁻³"),
    ("Total matter density parameter", "Ω_m", "0.31"), ("Baryon (ordinary matter) density parameter", "Ω_b", "0.049"),
    ("Dark matter density parameter", "Ω_dm", "0.26"), ("Dark energy density parameter", "Ω_Λ", "0.69"),
    ("Radiation density parameter", "Ω_r", "9 × 10⁻⁵"), ("Curvature", "Ω_k", "0.000 ± 0.002 (flat)"),
    ("CMB temperature", "T₀", "2.725 K"), ("CMB photon number density", "n_γ", "4.1 × 10⁸ m⁻³"),
    ("Baryon-to-photon ratio", "η", "6.1 × 10⁻¹⁰"), ("CMB dipole", "", "3.36 mK (our motion, 370 km s⁻¹)"),
    ("Redshift of last scattering", "z_rec", "1090"), ("Redshift of matter–radiation equality", "z_eq", "3400"),
    ("Redshift of reionisation (midpoint)", "z_re", "7.7"), ("Primordial helium mass fraction", "Y_p", "0.245"),
    ("Primordial deuterium abundance", "D/H", "2.5 × 10⁻⁵"),
]

# Electromagnetic bands: band, wavelength range, photon energy, blackbody temperature peaking there, example sources
BANDS = [
    ("Radio", "> 1 mm", "< 1.2 meV", "< 3 K", "Synchrotron from radio galaxies and pulsars, 21 cm hydrogen"),
    ("Microwave / sub-mm", "0.1–1 mm", "1–10 meV", "3–30 K", "CMB, cold dust, molecular lines"),
    ("Infrared", "0.7–100 μm", "0.01–1.8 eV", "30–4000 K", "Dust, cool stars, planets, protostars"),
    ("Visible", "400–700 nm", "1.8–3.1 eV", "4000–7000 K", "Sun-like stars, H II regions"),
    ("Ultraviolet", "10–400 nm", "3.1–124 eV", "7000 K–3 × 10⁵ K", "Hot stars, quasar discs, white dwarfs"),
    ("X-ray", "0.01–10 nm", "0.1–100 keV", "3 × 10⁵–3 × 10⁸ K", "Cluster gas, accretion discs, coronae"),
    ("Gamma ray", "< 0.01 nm", "> 100 keV", "> 3 × 10⁸ K (non-thermal)", "Pion decay, blazars, gamma-ray bursts"),
]

# Spectral lines: line, wavelength or energy, origin
LINES = [
    ("Lyman α", "121.6 nm", "H, n = 2 → 1"), ("Lyman limit", "91.2 nm", "ionisation of H from n = 1"), ("Hα", "656.3 nm", "H, n = 3 → 2"),
    ("Hβ", "486.1 nm", "H, n = 4 → 2"), ("Hγ", "434.0 nm", "H, n = 5 → 2"), ("Hδ", "410.2 nm", "H, n = 6 → 2"), ("Balmer limit", "364.6 nm", "ionisation of H from n = 2"),
    ("Paschen α", "1875 nm", "H, n = 4 → 3"), ("Ca II K and H", "393.4 and 396.8 nm", "ionised calcium, strong in cool stars"), ("Na I D", "589.0 and 589.6 nm", "neutral sodium doublet"),
    ("[O III]", "500.7 nm", "forbidden line of doubly ionised oxygen, low-density gas"), ("He II", "468.6 nm", "ionised helium, very hot stars"),
    ("21 cm", "1420.4 MHz", "hydrogen spin flip"), ("CO (1–0)", "115.3 GHz (2.6 mm)", "carbon monoxide, traces H₂"),
    ("Fe Kα", "6.4 keV", "fluorescent iron, near black holes"), ("Fe XXV", "6.7 keV", "helium-like iron in 10⁸ K gas"), ("Annihilation", "511 keV", "e⁺e⁻ → γγ"),
]
