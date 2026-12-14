---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/datasheet"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Physics Data Sheet"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] **Physics Data** [[Astrophysics Data Sheet|Astro Data]] [[Data Book|Data Book]] [[All Equations|Equations]] [[All Definitions|Definitions]]

# Physics Data Sheet

> [!lede]
> Constants, prefixes, unit conversions and the general physics formulae you can use in every paper.

> [!about]- How this page works
> Values are rounded for exam use. Physical constants: CODATA 2018 recommended values (NIST). Planetary data: NASA planetary fact sheets (public domain). Cosmological parameters: Planck 2018, rounded. Star and galaxy values are approximate and arranged for this site. Formulae are the ones this course uses; each links to the chapter where it is taught.

## Fundamental constants
| Quantity | Symbol | Value | Unit |
|---|---|---|---|
| Gravitational constant | $G$ | $6.67\times10^{-11}$ | N m² kg⁻² |
| Speed of light in vacuum | $c$ | $3.00\times10^{8}$ | m s⁻¹ |
| Planck constant | $h$ | $6.63\times10^{-34}$ | J s |
| Boltzmann constant | $k_B$ | $1.38\times10^{-23}$ | J K⁻¹ |
| Stefan–Boltzmann constant | $σ$ | $5.67\times10^{-8}$ | W m⁻² K⁻⁴ |
| Wien displacement constant | $b$ | $2.90\times10^{-3}$ | m K |
| Elementary charge | $e$ | $1.60\times10^{-19}$ | C |
| Electron mass | $m_e$ | $9.11\times10^{-31}$ | kg |
| Proton mass | $m_p$ | $1.67\times10^{-27}$ | kg |
| Atomic mass unit | $u$ | $1.66\times10^{-27}$ | kg |
| Avogadro constant | $N_A$ | $6.02\times10^{23}$ | mol⁻¹ |
| Molar gas constant | $R$ | $8.31$ | J mol⁻¹ K⁻¹ |
| Permittivity of free space | $ε₀$ | $8.85\times10^{-12}$ | F m⁻¹ |
| Permeability of free space | $μ₀$ | $4\pi\times10^{-7}$ | H m⁻¹ |
| Acceleration of free fall at Earth's surface | $g$ | $9.81$ | m s⁻² |
| Reduced Planck constant | $ħ$ | $1.05\times10^{-34}$ | J s |
| Radiation constant | $a$ | $7.57\times10^{-16}$ | J m⁻³ K⁻⁴ |
| Thomson cross-section | $σ_T$ | $6.65\times10^{-29}$ | m² |
| Classical electron radius | $r_e$ | $2.82\times10^{-15}$ | m |
| Rydberg constant | $R_∞$ | $1.097\times10^{7}$ | m⁻¹ |
| Electronvolt | $eV$ | $1.60\times10^{-19}$ | J |

## Prefixes
| Prefix | Symbol | Factor |
|---|---|---|
| tera | T | $10^{12}$ |
| giga | G | $10^{9}$ |
| mega | M | $10^{6}$ |
| kilo | k | $10^{3}$ |
| centi | c | $10^{-2}$ |
| milli | m | $10^{-3}$ |
| micro | μ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |

## Formulae
### Mechanics
| Quantity | Formula |
|---|---|
| Newton's second law | $F = ma$ |
| Momentum | $p = mv$ |
| Kinetic energy | $E_k = \tfrac12 mv^2$ |
| Centripetal acceleration | $a = \frac{v^2}{r} = \omega^2 r$ |
| Angular speed | $\omega = \frac{2\pi}{T}$ |
| Angular momentum | $L = I\omega = mvr$ |
| Moment of inertia, uniform sphere | $I = \tfrac25 MR^2$ |
| Pressure in a fluid | $P = \rho g h$ |

### Gravitation
| Quantity | Formula |
|---|---|
| Newton's law of gravitation | $F = \frac{GMm}{r^2}$ |
| Gravitational field strength | $g = \frac{GM}{r^2}$ |
| Gravitational potential energy | $E_p = -\frac{GMm}{r}$ |
| Escape speed | $v_\text{esc} = \sqrt{\frac{2GM}{R}}$ |
| Circular orbital speed | $v = \sqrt{\frac{GM}{r}}$ |

### Thermal physics and radiation
| Quantity | Formula |
|---|---|
| Ideal gas | $pV = NkT = nRT$ |
| Mean kinetic energy of a particle | $\tfrac32 kT$ |
| Stefan–Boltzmann law | $L = 4\pi R^2\sigma T^4$ |
| Wien's displacement law | $\lambda_\text{max} T = b$ |
| Inverse-square law | $F = \frac{L}{4\pi d^2}$ |
| Photon energy | $E = hf = \frac{hc}{\lambda}$ |
| Conduction | $q = k\frac{\mathrm{d}T}{\mathrm{d}z}$ |

### Electricity and magnetism
| Quantity | Formula |
|---|---|
| Coulomb's law | $F = \frac{q_1q_2}{4\pi\varepsilon_0 r^2}$ |
| Force on a moving charge | $F = qvB\sin\theta$ |
| Magnetic energy density | $u_B = \frac{B^2}{2\mu_0}$ |
| Radiation energy density | $u = aT^4$ |
| Gyroradius | $r_g = \frac{p_\perp}{qB}$ |
| Gyrofrequency | $\nu_g = \frac{qB}{2\pi m}$ |

### Waves and relativity
| Quantity | Formula |
|---|---|
| Wave speed | $v = f\lambda$ |
| Doppler shift (v ≪ c) | $\frac{\Delta\lambda}{\lambda} = \frac{v_r}{c}$ |
| Lorentz factor | $\gamma = \frac{1}{\sqrt{1-v^2/c^2}}$ |
| Relativistic energy | $E = \gamma mc^2$ |
| Energy and momentum | $E^2 = p^2c^2 + m^2c^4$ |

### Quantum and nuclear
| Quantity | Formula |
|---|---|
| de Broglie wavelength | $\lambda = \frac{h}{p}$ |
| Uncertainty principle | $\Delta x\,\Delta p \geq \frac{\hbar}{2}$ |
| Hydrogen energy levels | $E_n = -\frac{13.6\ \text{eV}}{n^2}$ |
| Boltzmann factor | $\frac{n_2}{n_1} = \frac{g_2}{g_1}e^{-\Delta E/kT}$ |
| Mass–energy | $E = \Delta m\,c^2$ |
| Radioactive decay | $N = N_0 e^{-\lambda t}$ |

### Maths
| Quantity | Formula |
|---|---|
| Volume of a sphere | $V = \tfrac43\pi r^3$ |
| Surface area of a sphere | $A = 4\pi r^2$ |
| Area of an ellipse | $A = \pi ab$ |
| Ellipse | $b = a\sqrt{1-e^2}$ |
| Small angles (radians) | $\sin\theta \approx \tan\theta \approx \theta$ |
| Logarithms | $\log(ab) = \log a + \log b$ |
| Binomial approximation | $(1+x)^n \approx 1 + nx \text{ for } x \ll 1$ |

## Unit conversions
| | |
|---|---|
| 1 eV | $1.60\times10^{-19}$ J |
| 1 bar | $10^5$ Pa |
| 1 atm | $1.01\times10^5$ Pa |
| 0 °C | 273.15 K |
| 1 rad | 57.3° |
| 1″ (arcsecond) | $4.85\times10^{-6}$ rad |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
