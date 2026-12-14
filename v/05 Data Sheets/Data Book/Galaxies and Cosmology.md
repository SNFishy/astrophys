---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/databook"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], ["Data Book", "Data Book"], [null, "Galaxies and Cosmology"]]})
```

> [!subnav]
> [[Data Book|Overview]] [[Constants and Units|Constants]] [[Stars and the Main Sequence|Stars]] [[Planetary Data|Planets]] **Galaxies** [[Spectrum and Lines|Spectrum]]

# Galaxies and Cosmology

> [!lede]
> Nearby galaxies and clusters, cosmological parameters and a timeline of the Universe.

> [!about]- How this page works
> Values are rounded and approximate, collected for revision. Constants: CODATA 2018 (NIST). Planets: NASA planetary fact sheets. Cosmology: Planck 2018, rounded. Star and galaxy values are typical published figures, arranged for this site.

## Galaxies and clusters
| Object | Type | d (Mpc) | Notes |
|---|---|---|---|
| Milky Way | SBbc (barred spiral) | — | about 10¹¹ stars, total mass about 10¹² M☉, Sun 8 kpc from the centre |
| Large Magellanic Cloud | Irregular (SBm) | 0.05 | satellite of the Milky Way; site of SN 1987A |
| Small Magellanic Cloud | Irregular | 0.062 | satellite of the Milky Way |
| Andromeda (M31) | Sb spiral | 0.78 | nearest large spiral, approaching at 110 km s⁻¹ |
| Triangulum (M33) | Sc spiral | 0.86 | third-largest Local Group galaxy |
| M81 | Sab spiral | 3.6 | bright spiral interacting with M82 |
| Centaurus A | Peculiar elliptical, radio galaxy | 3.8 | nearest large radio galaxy, crossed by a dust lane |
| M87 | Giant elliptical (E0) | 16.8 | 6.5 × 10⁹ M☉ black hole imaged by the Event Horizon Telescope; jet |
| Virgo Cluster | Cluster | 16.5 | about 1300 galaxies; nearest rich cluster |
| Coma Cluster | Rich cluster | 100 | velocity dispersion about 1000 km s⁻¹, mass about 10¹⁵ M☉ |
| Cygnus A | FR II radio galaxy | 240 | z = 0.056, lobes 140 kpc apart |
| 3C 273 | Quasar | 750 | first quasar identified, z = 0.158 |

## Cosmological parameters
| Quantity | Symbol | Value |
|---|---|---|
| Hubble constant (CMB) | H₀ | 67.4 km s⁻¹ Mpc⁻¹ |
| Hubble constant (local distance ladder) | H₀ | 73 km s⁻¹ Mpc⁻¹ |
| Value used in this course's calculations | H₀ | 70 km s⁻¹ Mpc⁻¹ |
| Hubble time 1/H₀ (H₀ = 70) | t_H | 14.0 Gyr |
| Age of the Universe | t₀ | 13.8 Gyr |
| Critical density (H₀ = 70) | ρ_c | 9.2 × 10⁻²⁷ kg m⁻³ |
| Total matter density parameter | Ω_m | 0.31 |
| Baryon (ordinary matter) density parameter | Ω_b | 0.049 |
| Dark matter density parameter | Ω_dm | 0.26 |
| Dark energy density parameter | Ω_Λ | 0.69 |
| Radiation density parameter | Ω_r | 9 × 10⁻⁵ |
| Curvature | Ω_k | 0.000 ± 0.002 (flat) |
| CMB temperature | T₀ | 2.725 K |
| CMB photon number density | n_γ | 4.1 × 10⁸ m⁻³ |
| Baryon-to-photon ratio | η | 6.1 × 10⁻¹⁰ |
| CMB dipole |  | 3.36 mK (our motion, 370 km s⁻¹) |
| Redshift of last scattering | z_rec | 1090 |
| Redshift of matter–radiation equality | z_eq | 3400 |
| Redshift of reionisation (midpoint) | z_re | 7.7 |
| Primordial helium mass fraction | Y_p | 0.245 |
| Primordial deuterium abundance | D/H | 2.5 × 10⁻⁵ |

## A short history of the Universe
| Time after the Big Bang | Temperature | Event |
|---|---|---|
| 10⁻³⁶–10⁻³² s | ~10²⁸ K | inflation (proposed) |
| 10⁻⁶ s | ~10¹³ K | quarks combine into protons and neutrons |
| 1 s | 10¹⁰ K | neutrinos decouple; n/p ratio freezes out near 1/6 |
| 3 min | 10⁹ K | nucleosynthesis: helium-4 (Y ≈ 0.25), deuterium, lithium |
| 50 000 yr | ~10⁴ K | matter–radiation equality |
| 380 000 yr | 3000 K | recombination; CMB released (z ≈ 1090) |
| ~0.2–1 Gyr | ~60–20 K (CMB) | first stars and galaxies; reionisation |
| ~9 Gyr | 3.9 K | Sun forms |
| 13.8 Gyr | 2.725 K | today |

## See them in 3D
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {"mode": "cosmo", "lab": true})
```

> [!pagefoot]
> [[Data Book|← Back to the Data Book]] [[Look Up|Look Up]] [[00 Home|⌂ Home]]
