---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/datasheet"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Astrophysics Data Sheet"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Physics Data Sheet|Physics Data]] **Astro Data** [[Data Book|Data Book]] [[All Equations|Equations]] [[All Definitions|Definitions]]

# Astrophysics Data Sheet

> [!lede]
> Astronomical units and constants, and every astrophysics formula in the course, with the chapter that teaches it.

> [!about]- How this page works
> Values are rounded for exam use. Physical constants: CODATA 2018 recommended values (NIST). Planetary data: NASA planetary fact sheets (public domain). Cosmological parameters: Planck 2018, rounded. Star and galaxy values are approximate and arranged for this site. Formulae are the ones this course uses; each links to the chapter where it is taught.

## Astronomical constants and data
| Quantity | Symbol | Value | Unit |
|---|---|---|---|
| Astronomical unit | $AU$ | $1.496\times10^{11}$ | m |
| Parsec | $pc$ | $3.09\times10^{16}$ | m |
| Light year | $ly$ | $9.46\times10^{15}$ | m |
| Year (Julian) | $yr$ | $3.16\times10^{7}$ | s |
| Day | $day$ | $8.64\times10^{4}$ | s |
| Solar mass | $M_☉$ | $1.99\times10^{30}$ | kg |
| Solar radius | $R_☉$ | $6.96\times10^{8}$ | m |
| Solar luminosity | $L_☉$ | $3.83\times10^{26}$ | W |
| Solar effective temperature | $T_☉$ | $5772$ | K |
| Solar constant (flux at 1 AU) | $S₀$ | $1361$ | W m⁻² |
| Earth mass | $M_⊕$ | $5.97\times10^{24}$ | kg |
| Earth mean radius | $R_⊕$ | $6.37\times10^{6}$ | m |
| Jupiter mass | $M_J$ | $1.90\times10^{27}$ | kg |
| Jupiter equatorial radius | $R_J$ | $7.15\times10^{7}$ | m |
| Moon mass | $M_Moon$ | $7.35\times10^{22}$ | kg |
| Moon mean radius | $R_Moon$ | $1.74\times10^{6}$ | m |
| Earth–Moon mean distance | $a_Moon$ | $3.84\times10^{8}$ | m |
| Earth's equatorial surface field | $B_⊕$ | $3.1\times10^{-5}$ | T |
| Megaparsec | $Mpc$ | $3.09\times10^{22}$ | m |
| Absolute bolometric magnitude of the Sun | $M_bol,☉$ | $4.74$ |  |
| Absolute visual magnitude of the Sun | $M_V,☉$ | $4.83$ |  |
| Hubble constant (value used in calculations) | $H₀$ | $70$ | km s⁻¹ Mpc⁻¹ |
| CMB temperature today | $T₀$ | $2.725$ | K |

Stars, galaxies, cosmological parameters, spectral lines and planets: see the [[Data Book]].

## Formulae
### Distances and brightness (chapters 1–2)
| Quantity | Formula | Chapter |
|---|---|---|
| Parallax distance | $d\ (\text{pc}) = \frac{1}{p\ (\text{arcsec})}$ | [[02 Equations\|2]] |
| Magnitudes | $m_1 - m_2 = -2.5\log_{10}\frac{F_1}{F_2}$ | [[02 Equations\|2]] |
| Distance modulus | $m - M = 5\log_{10}\frac{d}{10\ \text{pc}} + A$ | [[02 Equations\|2]] |
| Small-angle formula | $\theta = \frac{D}{d}$ | [[02 Equations\|2]] |
| Proper motion | $v_t = 4.74\,\mu d\ \text{km s}^{-1}$ | [[02 Equations\|2]] |

### Gravity and orbits (chapters 3–4, 7)
| Quantity | Formula | Chapter |
|---|---|---|
| Kepler's third law | $P^2 = \frac{4\pi^2}{G(M+m)}a^3$ | [[03 Equations\|3]] |
| Solar units | $P_\text{yr}^2 = \frac{a_\text{AU}^3}{M/M_\odot}$ | [[03 Equations\|3]] |
| Vis-viva | $v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)$ | [[03 Equations\|3]] |
| Tidal acceleration | $a_t \approx \frac{2GMR}{d^3}$ | [[04 Equations\|4]] |
| Schwarzschild radius | $R_S = \frac{2GM}{c^2}$ | [[04 Equations\|4]] |
| Radial-velocity amplitude | $K = \left(\frac{2\pi G}{P}\right)^{1/3}\frac{m_p\sin i}{M_\star^{2/3}}$ | [[07 Equations\|7]] |
| Transit depth | $\delta = (R_p/R_\star)^2$ | [[07 Equations\|7]] |

### Light and telescopes (chapters 5, 8–10)
| Quantity | Formula | Chapter |
|---|---|---|
| Stefan–Boltzmann | $L = 4\pi R^2\sigma T^4$ | [[05 Equations\|5]] |
| Wien's law | $\lambda_\text{max} = \frac{b}{T}$ | [[05 Equations\|5]] |
| Planck function | $B_\lambda = \frac{2hc^2}{\lambda^5}\frac{1}{e^{hc/\lambda kT}-1}$ | [[05 Equations\|5]] |
| Equilibrium temperature | $T_\text{eq} = T_\star\sqrt{\frac{R_\star}{2d}}(1-A)^{1/4}$ | [[06 Equations\|6]] |
| Diffraction limit | $\theta = 1.22\frac{\lambda}{D}$ | [[08 Equations\|8]] |
| Rydberg formula | $\frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$ | [[10 Equations\|10]] |
| Saha equation (form) | $\frac{n_{i+1}n_e}{n_i} \propto T^{3/2}e^{-\chi/kT}$ | [[10 Equations\|10]] |

### Stars (chapters 11–16)
| Quantity | Formula | Chapter |
|---|---|---|
| Mass–luminosity | $L \propto M^{3.5}$ | [[11 Equations\|11]] |
| Main-sequence lifetime | $t \approx 10\ \text{Gyr}\left(\frac{M}{M_\odot}\right)^{-2.5}$ | [[15 Equations\|15]] |
| Kelvin–Helmholtz time | $t_{KH} = \frac{GM^2}{RL}$ | [[12 Equations\|12]] |
| Hydrostatic equilibrium | $\frac{dP}{dr} = -\frac{Gm(r)\rho}{r^2}$ | [[13 Equations\|13]] |
| Free-fall time | $t_\text{ff} = \sqrt{\frac{3\pi}{32G\rho}}$ | [[13 Equations\|13]] |
| White-dwarf mass–radius | $R \propto M^{-1/3}$ | [[14 Equations\|14]] |
| Chandrasekhar mass | $M_{Ch} \approx 1.4\,M_\odot$ | [[14 Equations\|14]] |
| Pulsar spin-down age | $\tau_c = \frac{P}{2\dot P}$ | [[16 Equations\|16]] |

### High-energy astrophysics (chapters 17–20)
| Quantity | Formula | Chapter |
|---|---|---|
| Larmor formula | $P = \frac{q^2a^2}{6\pi\varepsilon_0c^3}$ | [[17 Equations\|17]] |
| Synchrotron power | $P = \tfrac43\sigma_Tc\gamma^2\beta^2u_B$ | [[18 Equations\|18]] |
| Inverse Compton | $\langle\varepsilon\rangle \approx \tfrac43\gamma^2\varepsilon_0$ | [[18 Equations\|18]] |
| Spectral index | $\alpha = \frac{p-1}{2}$ | [[18 Equations\|18]] |
| Accretion luminosity | $L = \frac{GM\dot M}{R} = \eta\dot Mc^2$ | [[19 Equations\|19]] |
| Eddington luminosity | $L_{Edd} = \frac{4\pi GMm_pc}{\sigma_T}$ | [[19 Equations\|19]] |
| Alfvén speed | $v_A = \frac{B}{\sqrt{\mu_0\rho}}$ | [[20 Equations\|20]] |
| Hillas criterion | $E_\text{max} \approx ZeBRc$ | [[20 Equations\|20]] |

### Galaxies and cosmology (chapters 21–24)
| Quantity | Formula | Chapter |
|---|---|---|
| Circular speed | $v^2 = \frac{GM(r)}{r}$ | [[21 Equations\|21]] |
| Virial mass | $M \approx \frac{\sigma^2R}{G}$ | [[22 Equations\|22]] |
| Einstein radius | $\theta_E = \sqrt{\frac{4GM}{c^2}\frac{D_{LS}}{D_LD_S}}$ | [[22 Equations\|22]] |
| Superluminal speed | $\beta_\text{app} = \frac{\beta\sin\theta}{1-\beta\cos\theta}$ | [[23 Equations\|23]] |
| Hubble's law | $v = H_0d$ | [[22 Equations\|22]] |
| Redshift and scale factor | $1 + z = \frac{1}{a}$ | [[24 Equations\|24]] |
| Critical density | $\rho_c = \frac{3H^2}{8\pi G}$ | [[24 Equations\|24]] |
| Friedmann equation | $H^2 = \frac{8\pi G\rho}{3} - \frac{kc^2}{a^2} + \frac{\Lambda c^2}{3}$ | [[24 Equations\|24]] |

## Useful numbers
| | |
|---|---|
| $GM_\odot$ | $1.327\times10^{20}$ m³ s⁻² |
| 1 pc | 206 265 AU = 3.26 ly |
| 1 Mpc | $3.09\times10^{22}$ m |
| Light-travel time for 1 AU | 499 s |
| Hubble time $1/H_0$ ($H_0 = 70$) | 14.0 Gyr |
| Eddington luminosity per solar mass | $1.26\times10^{31}$ W |
| Sun's mass-to-energy rate | $4.3\times10^9$ kg s⁻¹ |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
