---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 21
page: "source"
tags: ["oc/ch21", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 21"]]})
```

> [!tabs]
> **Source** [[21 Simple Notes|Simple]] [[21 Derivations|Derivations]] [[21 Flashcards|Flashcards]] [[21 Practice Questions|Questions]] [[21 Exam Paper|Paper]] [[21 Definitions|Defs]] [[21 Equations|Eqns]] [[20 Source Notes|◀ 20]] [[22 Source Notes|22 ▶]]

# 21 · The Milky Way and the Interstellar Medium

> [!lede]
> The full notes for chapter 21, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 21, strip: true})
```

> [!hero] Chapter 21 · Source Notes
> Written for this site in plain words from Winn lecture 21; Norton section 3.1; Longair chapter 12, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 21, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 21})
```

## Contents
[[#21.1 Structure of the Galaxy|21.1]] · [[#21.2 Stellar populations|21.2]] · [[#21.3 A galaxy as a gas of stars|21.3]] · [[#21.4 The Galactic centre|21.4]] · [[#21.5 The interstellar medium|21.5]] · [[#21.6 The 21 cm line|21.6]] · [[#21.7 Interstellar dust|21.7]] · [[#21.8 H II regions and star formation|21.8]]

## 21.1 Structure of the Galaxy

> [!sec]- Read 21.1
> - Seen from inside, the Milky Way is a band of light around the sky: we live in a flattened **disc**. Looking towards Sagittarius we see the thicker central **bulge**.
> - Components (approximate): **central black hole** Sagittarius A* ($4\times10^6M_\odot$); **bulge**, a few kpc across, about $2\times10^{10}M_\odot$, often bar-shaped; **disc**, about 30 kpc across, about $7\times10^{10}M_\odot$ of stars plus gas, with a **thin disc** (scale height about 300 pc) and **thick disc** (about 1 kpc); **stellar halo** of old stars and about 150 **globular clusters**; and a much larger **dark-matter halo** (Chapter 22).
> - The Sun lies in the disc about 8 kpc from the centre, close to the mid-plane, and orbits at about 220 km s⁻¹, taking about 230 million years per circuit (a **Galactic year**).
> - The mass inside the Sun's orbit is $M = v^2R/G \approx 9\times10^{10}M_\odot$.
> - **Galactic coordinates**: longitude $l$ measured along the plane from the direction of the centre, latitude $b$ from the plane.
> - **Spiral arms** are traced by young stars, H II regions and gas. They are not fixed material structures (which would wind up within a few rotations) but **density waves**: patterns through which stars and gas move, compressing gas and triggering star formation.


## 21.2 Stellar populations

> [!sec]- Read 21.2
> - **Population I**: young, metal-rich stars in the disc and spiral arms, on near-circular orbits (like the Sun, metal fraction about 2%).
> - **Population II**: old, metal-poor stars in the halo, bulge and globular clusters, on elongated, randomly oriented orbits; metal fractions down to $10^{-5}$ of solar.
> - The difference records the Galaxy's history: the halo formed early from gas not yet enriched by supernovae; the disc formed later and continues to make stars at about 1–2 $M_\odot$ per year.
> - Globular clusters, about $10^5$–$10^6$ stars each, have main-sequence turn-offs giving ages of 12–13 billion years, among the oldest objects known.


## 21.3 A galaxy as a gas of stars

> [!sec]- Read 21.3
> - Stars in a galaxy are like particles in a gas, but collisions are extremely rare. The **mean free path** $\ell = 1/n\sigma$ with $n \approx 1$ pc⁻³ and $\sigma = \pi(2R_\odot)^2$ is about $2\times10^{14}$ pc, $10^{10}$ times the size of the Galaxy. A galaxy is a **collisionless** system: each star moves in the smooth combined gravitational field of all the others.
> - Even when Andromeda merges with the Milky Way (in about 4–5 billion years) almost no stars will collide.
> - The **velocity dispersion** $\sigma_v$, the spread of stellar velocities at one place, plays the role of temperature (**dynamical temperature**). It is measured from the Doppler broadening of absorption lines in integrated starlight.
> - Discs are **dynamically cold** (ordered rotation, small dispersion); ellipticals and bulges are **dynamically hot** (random orbits, large dispersion).
> - **Virial theorem**: for a bound system in a steady state, $\langle E_k\rangle = -\tfrac12\langle E_g\rangle$. With $E_k \approx \tfrac12M\sigma_v^2$ and $E_g \approx -GM^2/R$,
>   $M \approx \dfrac{\sigma_v^2R}{G}$
>   (to a factor of order 1). This gives the masses of elliptical galaxies, bulges, star clusters and galaxy clusters.
> - **Relaxation time**: weak gravitational encounters slowly change stellar orbits on a time $t_\text{relax} \approx (N/8\ln N)t_\text{cross}$. For a galaxy ($N \sim 10^{11}$) this is far longer than the age of the Universe, but dense globular clusters relax in about $10^8$–$10^9$ years and evolve towards **core collapse**.


## 21.4 The Galactic centre

> [!sec]- Read 21.4
> - Dust hides the centre at visible wavelengths (about 30 magnitudes of extinction), but infrared and radio pass through.
> - Infrared tracking of stars orbiting **Sagittarius A*** over decades gives Keplerian orbits. The star S2 has a period of 16 years and a semi-major axis of about 1000 AU, so $M = a^3/P^2 \approx 4\times10^6M_\odot$ (AU, years, solar masses). It passes within 120 AU of the centre at about 7000 km s⁻¹.
> - So much mass in so small a region can only be a **supermassive black hole**. The Event Horizon Telescope imaged its shadow in 2022 (2.6 times the Schwarzschild radius in radius, as predicted). The 2020 Nobel Prize recognised this work.
> - Sgr A* is very faint ($\sim10^{-9}L_E$): it is a starved black hole, accreting very little.


## 21.5 The interstellar medium

> [!sec]- Read 21.5
> - About 10% of the disc's ordinary mass is gas and dust between the stars: the **interstellar medium** (ISM), about 70% hydrogen and 28% helium by mass, with 1% of the mass in dust grains.
> - The ISM has several **phases** in rough pressure balance:
>   - **Molecular clouds**: 10–20 K, $n \sim 10^8$–$10^{12}$ m⁻³, H₂ traced by CO emission; sites of star formation. Giant molecular clouds reach $10^6M_\odot$.
>   - **Cold neutral medium**: about 100 K, $n \sim 10^7$ m⁻³, atomic H.
>   - **Warm neutral and ionised medium**: about 8000 K, $n \sim 10^5$ m⁻³.
>   - **H II regions**: about $10^4$ K around hot O and B stars.
>   - **Hot ionised medium**: about $10^6$ K, $n \sim 10^3$ m⁻³, heated by supernovae, seen in soft X-rays and O VI absorption.
> - The ISM is also threaded by a magnetic field of about 0.3–0.6 nT and filled with cosmic rays, both with energy densities of about 1 eV cm⁻³ (Chapter 20).


## 21.6 The 21 cm line

> [!sec]- Read 21.6
> - In the ground state of hydrogen, the electron and proton spins can be parallel or antiparallel. The energy difference is $5.9\times10^{-6}$ eV, giving the **21 cm line** at 1420.4 MHz.
> - The transition is highly forbidden: the spontaneous rate is $2.9\times10^{-15}$ s⁻¹ (once per 11 million years per atom), but there are so many atoms that the line is easily seen. Collisions keep the levels populated.
> - Radio waves pass through dust, so 21 cm maps the whole Galaxy. Doppler shifts give velocities: using the **tangent-point method** (along each line of sight inside the solar circle, the maximum velocity occurs where the line of sight is tangent to an orbit) gives the **rotation curve**, which stays flat at about 220 km s⁻¹ out to beyond 20 kpc, implying dark matter (Chapter 22).


## 21.7 Interstellar dust

> [!sec]- Read 21.7
> - Dust grains (silicates, carbon, sizes about 0.1 μm) absorb and scatter starlight: **extinction**, about 1 magnitude per kpc in the plane in the V band.
> - Extinction is stronger at short wavelengths (roughly $\propto 1/\lambda$ in the optical), so starlight is **reddened**: the **colour excess** $E(B-V) = A_B - A_V$ and $A_V \approx 3.1E(B-V)$.
> - The distance modulus becomes $m - M = 5\log_{10}(d/10\text{ pc}) + A$, so unaccounted extinction makes stars seem farther away.
> - Grains absorb ultraviolet and optical light and re-emit it in the far infrared, at about 20 K. Aligned grains polarise starlight, tracing the magnetic field.
> - Dust surfaces catalyse H₂ formation and shield molecules from ultraviolet, allowing molecular clouds.


## 21.8 H II regions and star formation

> [!sec]- Read 21.8
> - A hot star emitting $Q$ ionising photons per second ionises a **Strömgren sphere** in which ionisations balance recombinations:
>   $\tfrac43\pi R_S^3n^2\alpha_B = Q$, so $R_S = \left(\dfrac{3Q}{4\pi n^2\alpha_B}\right)^{1/3}$,
>   with recombination coefficient $\alpha_B \approx 2.6\times10^{-19}$ m³ s⁻¹ at $10^4$ K. An O star ($Q = 10^{49}$ s⁻¹) in gas of $n = 10^7$ m⁻³ ionises a region about 15 pc across in radius.
> - H II regions glow in hydrogen recombination lines (red H$\alpha$), forbidden lines of O, N, S (possible only at low density) and free–free radio emission (Chapter 17).
> - **Jeans criterion**: a cloud collapses if gravity beats thermal pressure, $GM^2/R > \tfrac32NkT$-type balance. The **Jeans mass**
>   $M_J \approx \left(\dfrac{5kT}{G\mu m_H}\right)^{3/2}\left(\dfrac{3}{4\pi\rho}\right)^{1/2}$
>   is a few to tens of solar masses in cold dense cores (10 K, $10^{10}$ m⁻³). Cold, dense gas collapses most easily.
> - Collapse proceeds on the **free-fall time** $t_\text{ff} = (3\pi/32G\rho)^{1/2}$, about $10^6$ years for dense cores. Fragmentation gives clusters of stars with an **initial mass function** that falls steeply with mass, $dN/dM \propto M^{-2.35}$ above about $1M_\odot$ (Salpeter).
> - Magnetic fields and turbulence slow collapse, so the Galaxy converts gas into stars far more slowly than free-fall would suggest.

## Key Terms

[[21 Definitions#Galactic disc|galactic disc]], [[21 Definitions#Bulge|bulge]], [[21 Definitions#Stellar halo|stellar halo]], [[21 Definitions#Globular cluster|globular cluster]], [[21 Definitions#Galactic year|galactic year]], [[21 Definitions#Galactic coordinates|galactic coordinates]], [[21 Definitions#Density wave|density wave]], [[21 Definitions#Population I|population i]], [[21 Definitions#Population II|population ii]], [[21 Definitions#Metallicity|metallicity]], [[21 Definitions#Mean free path|mean free path]], [[21 Definitions#Collisionless system|collisionless system]], [[21 Definitions#Velocity dispersion|velocity dispersion]], [[21 Definitions#Dynamical temperature|dynamical temperature]], [[21 Definitions#Virial theorem|virial theorem]], [[21 Definitions#Relaxation time|relaxation time]], [[21 Definitions#Sagittarius A*|sagittarius a*]], [[21 Definitions#Interstellar medium|interstellar medium]], [[21 Definitions#Molecular cloud|molecular cloud]], [[21 Definitions#Hot ionised medium|hot ionised medium]], [[21 Definitions#21 cm line|21 cm line]], [[21 Definitions#Hyperfine splitting|hyperfine splitting]], [[21 Definitions#Rotation curve|rotation curve]], [[21 Definitions#Tangent-point method|tangent-point method]], [[21 Definitions#Interstellar dust|interstellar dust]], [[21 Definitions#Extinction|extinction]], [[21 Definitions#Reddening|reddening]], [[21 Definitions#Colour excess|colour excess]], [[21 Definitions#H II region|h ii region]], [[21 Definitions#Strömgren sphere|strömgren sphere]], [[21 Definitions#Jeans mass|jeans mass]], [[21 Definitions#Free-fall time|free-fall time]], [[21 Definitions#Initial mass function|initial mass function]]

## Summary

The Milky Way is a disc of about $10^{11}$ stars with a central bulge, a $4\times10^6M_\odot$ black hole and a halo of old stars; the Sun orbits 8 kpc out at 220 km s⁻¹, stars behave as a collisionless gas whose mass follows from the virial theorem $M \sim \sigma^2R/G$, and between the stars a multi-phase interstellar medium of gas, dust, fields and cosmic rays forms new stars when clouds exceed the Jeans mass.

---
Worked problems are in [[21 Practice Questions]] and the chapter paper is [[21 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 21})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 21, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
