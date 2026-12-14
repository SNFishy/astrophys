---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "source"
tags: ["oc/ch19", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> **Source** [[19 Simple Notes|Simple]] [[19 Derivations|Derivations]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Source Notes|◀ 18]] [[20 Source Notes|20 ▶]]

# 19 · Accretion Power and X-ray Binaries

> [!lede]
> The full notes for chapter 19, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 19, strip: true})
```

> [!hero] Chapter 19 · Source Notes
> Written for this site in plain words from Longair chapter 14, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 19, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 19})
```

## Contents
[[#19.1 Accretion as a power source|19.1]] · [[#19.2 The Eddington limit|19.2]] · [[#19.3 Temperature of accreting gas|19.3]] · [[#19.4 Accretion discs|19.4]] · [[#19.5 Binary stars and mass transfer|19.5]] · [[#19.6 X-ray binaries|19.6]] · [[#19.7 Weighing compact objects|19.7]] · [[#19.8 Spherical accretion|19.8]]

## 19.1 Accretion as a power source

> [!sec]- Read 19.1
> - Mass $m$ falling from far away onto a body of mass $M$ and radius $R$ releases energy $GMm/R$. The luminosity for an accretion rate $\dot m$ is
>   $L = \eta\dot mc^2$, with **efficiency** $\eta \approx GM/Rc^2$.
> - **White dwarf** ($M = 1M_\odot$, $R \approx 5000$ km): $\eta \approx 3\times10^{-4}$, less than nuclear fusion.
> - **Neutron star** ($1.4M_\odot$, 10 km): $GM/R \approx 1.9\times10^{16}$ J kg⁻¹, about 200 MeV per nucleon, so $\eta \approx 0.2$. Hydrogen fusion releases only about 7 MeV per nucleon ($\eta = 0.007$).
> - **Black hole**: no surface, so the energy radiated is what is released by the time gas reaches the **innermost stable circular orbit** (ISCO), $3r_s = 6GM/c^2$ for a non-rotating hole, giving $\eta = 0.057$; for a maximally rotating hole $\eta$ reaches 0.42.
> - Accretion is the most efficient common way to turn mass into radiation, and powers X-ray binaries and quasars (Chapter 23).
> - Example: an X-ray binary with $L = 10^{31}$ W and $\eta = 0.1$ needs $\dot m = L/\eta c^2 \approx 10^{15}$ kg s⁻¹, about $2\times10^{-8}M_\odot$ per year.


## 19.2 The Eddington limit

> [!sec]- Read 19.2
> - Radiation pushes on the infalling gas. Photons scatter off electrons (Thomson cross-section $\sigma_T$); electrons drag protons with them electrostatically, and gravity acts mainly on the protons.
> - Balancing the outward radiation force $L\sigma_T/4\pi r^2c$ on each electron against gravity $GMm_p/r^2$ on each proton gives the **Eddington luminosity**
>   $L_E = \dfrac{4\pi GMm_pc}{\sigma_T} = 1.26\times10^{31}\left(\dfrac{M}{M_\odot}\right)$ W $= 3.3\times10^4\left(\dfrac{M}{M_\odot}\right)L_\odot$.
> - Both forces fall as $1/r^2$, so the limit is independent of radius. A steadily accreting object cannot shine (much) above $L_E$; brighter sources must be beamed, non-spherical or briefly super-Eddington with outflows.
> - The **Eddington accretion rate** is $\dot m_E = L_E/\eta c^2$, about $10^{-8}M_\odot$ yr⁻¹ for a neutron star.
> - Applied to quasars, $L \leq L_E$ gives a minimum mass: $L = 10^{40}$ W requires $M \geq 10^9M_\odot$.
> - The same limit applies to the most massive stars, which are close to it.


## 19.3 Temperature of accreting gas

> [!sec]- Read 19.3
> - If $L_E$ from a neutron star were radiated as a blackbody from its surface, $T = (L/4\pi R^2\sigma)^{1/4} \approx 2\times10^7$ K: **X-rays** ($kT \approx 2$ keV).
> - If instead the gravitational energy per proton were all turned into heat (free fall shocked to rest), $\tfrac32kT \approx GMm_p/R$, giving $T \sim 10^{12}$ K. Real sources lie between these limits: thermal X-ray spectra at $10^7$–$10^8$ K.


## 19.4 Accretion discs

> [!sec]- Read 19.4
> - Gas transferred from a companion has too much **angular momentum** to fall straight in. It settles into a ring at the radius where its angular momentum matches a circular orbit, then spreads into a **disc**.
> - Gas orbits at nearly Keplerian speed $v = (GM/R)^{1/2}$. To move inwards it must lose angular momentum, which is carried outwards by **viscosity** (in practice turbulence driven by the **magnetorotational instability**). Friction between neighbouring rings heats the disc.
> - The **α-prescription** writes the viscosity as $\nu = \alpha c_sH$, with $H$ the disc thickness and $\alpha \sim 0.01$–$0.1$. The **viscous timescale** $t \sim R^2/\nu$ controls how fast the disc responds.
> - In a steady thin disc, half the potential energy released is radiated by the disc; the other half is kinetic energy of orbiting gas, released in a **boundary layer** at a stellar surface or swallowed by a black hole: $L_\text{disc} = GM\dot m/2R_*$.
> - Energy radiated per unit area (each face) at radius $R$:
>   $D(R) = \dfrac{3GM\dot m}{8\pi R^3}\left[1 - \left(\dfrac{R_*}{R}\right)^{1/2}\right]$.
> - Setting $D = \sigma T^4$ gives, far from the inner edge,
>   $T(R) = \left(\dfrac{3GM\dot m}{8\pi\sigma R^3}\right)^{1/4} \propto R^{-3/4}$.
> - The disc is a sum of blackbodies at different temperatures (**multi-colour blackbody**), with $F_\nu \propto \nu^{1/3}$ between the inner and outer temperatures.
> - At a fixed fraction of Eddington the inner disc temperature scales as $M^{-1/4}$: stellar-mass discs peak in X-rays ($10^7$ K), supermassive black-hole discs in the ultraviolet ($10^5$ K, the **big blue bump** of quasars).


## 19.5 Binary stars and mass transfer

> [!sec]- Read 19.5
> - In a close binary, the **Roche potential** (gravity of both stars plus the centrifugal term in the rotating frame) has figure-of-eight equipotential surfaces. The critical surface, the **Roche lobe**, touches the other star's lobe at the inner **Lagrangian point** $L_1$.
> - A useful approximation for the Roche-lobe radius of star 2 is $r_L/a \approx 0.46\,[q/(1+q)]^{1/3}$ with $q = M_2/M_1 < 0.8$.
> - If a star expands to fill its Roche lobe (as it evolves), gas spills through $L_1$ onto the companion: **Roche-lobe overflow**. Alternatively a massive star's **stellar wind** feeds the companion.
> - **Cataclysmic variables**: a white dwarf accreting from a low-mass star. **Dwarf novae** brighten by 2–5 magnitudes when the disc switches to a hot state (disc instability); **classical novae** are thermonuclear runaways of accreted hydrogen on the white-dwarf surface.


## 19.6 X-ray binaries

> [!sec]- Read 19.6
> - **High-mass X-ray binaries (HMXBs)**: neutron star or black hole with an O or B companion, fed mainly by the wind; young systems in the Galactic plane. Many contain **X-ray pulsars** (e.g. Cen X-3, pulse period 4.8 s, orbit 2.1 days, with eclipses).
> - **Low-mass X-ray binaries (LMXBs)**: compact object with a low-mass star overflowing its Roche lobe; old systems concentrated towards the Galactic centre and in globular clusters. They show **X-ray bursts** and are the progenitors of **millisecond pulsars**, which are spun up ("recycled") by accreted angular momentum.
> - **X-ray pulsars**: the neutron star's magnetic field channels gas onto the poles. The field controls the flow inside the **magnetospheric (Alfvén) radius**, where magnetic pressure $B^2/2\mu_0$ equals the ram pressure of the infalling gas, typically about 1000 km for $B \sim 10^8$ T. Accretion torques spin the pulsars up, and Doppler shifts of the pulse period trace the orbit.
> - **Type I X-ray bursts**: accreted helium on a neutron star ignites in a thermonuclear flash lasting about 10 s, every few hours. The steady accretion energy between bursts is about 30–100 times the burst energy, the ratio of gravitational (200 MeV) to nuclear (a few MeV) energy per nucleon.
> - **Black-hole binaries** show no pulses or bursts. They switch between a **high/soft state** (disc dominated, $kT \approx 1$ keV) and a **low/hard state** (power-law X-rays from a hot **corona** that Comptonises disc photons). Some launch relativistic jets (**microquasars**, e.g. GRS 1915+105 with apparent superluminal motion; SS 433 with precessing jets at $0.26c$).


## 19.7 Weighing compact objects

> [!sec]- Read 19.7
> - Measuring the companion's orbital period $P$ and radial-velocity semi-amplitude $K$ gives the **mass function**
>   $f(M) = \dfrac{PK^3}{2\pi G} = \dfrac{M_1^3\sin^3i}{(M_1 + M_2)^2}$,
>   which is a strict **lower limit** on the compact object's mass $M_1$.
> - If $f(M) > 3M_\odot$ (above the maximum neutron-star mass), the object must be a **black hole**. Example: V404 Cygni has $P = 6.47$ d, $K = 209$ km s⁻¹, giving $f(M) \approx 6M_\odot$.
> - Cygnus X-1 (5.6-day orbit with an O supergiant) was the first strong black-hole candidate; its black hole has about $20M_\odot$.
> - Over 20 stellar-mass black holes are known from X-ray binaries, with masses about 5–20 $M_\odot$; gravitational-wave detections (Chapter 4) add many more.


## 19.8 Spherical accretion

> [!sec]- Read 19.8
> - An isolated compact object moving slowly through gas captures matter from within the **Bondi radius** $r_B \approx 2GM/c_s^2$, where gravity overcomes the gas's thermal motion.
> - The **Bondi accretion rate** is about $\dot m \approx \pi r_B^2\rho c_s \approx 4\pi G^2M^2\rho/c_s^3$ (to factors of order 1). It is usually far too small to make isolated neutron stars or black holes bright.

## Key Terms

[[19 Definitions#Accretion|accretion]], [[19 Definitions#Accretion rate|accretion rate]], [[19 Definitions#Accretion efficiency|accretion efficiency]], [[19 Definitions#Innermost stable circular orbit|innermost stable circular orbit]], [[19 Definitions#Eddington luminosity|eddington luminosity]], [[19 Definitions#Eddington accretion rate|eddington accretion rate]], [[19 Definitions#Accretion disc|accretion disc]], [[19 Definitions#Keplerian disc|keplerian disc]], [[19 Definitions#Viscosity|viscosity]], [[19 Definitions#Magnetorotational instability|magnetorotational instability]], [[19 Definitions#Alpha prescription|alpha prescription]], [[19 Definitions#Viscous timescale|viscous timescale]], [[19 Definitions#Boundary layer|boundary layer]], [[19 Definitions#Multi-colour blackbody|multi-colour blackbody]], [[19 Definitions#Big blue bump|big blue bump]], [[19 Definitions#Roche potential|roche potential]], [[19 Definitions#Roche lobe|roche lobe]], [[19 Definitions#Inner Lagrangian point|inner lagrangian point]], [[19 Definitions#Roche-lobe overflow|roche-lobe overflow]], [[19 Definitions#Cataclysmic variable|cataclysmic variable]], [[19 Definitions#Dwarf nova|dwarf nova]], [[19 Definitions#Classical nova|classical nova]], [[19 Definitions#High-mass X-ray binary|high-mass x-ray binary]], [[19 Definitions#Low-mass X-ray binary|low-mass x-ray binary]], [[19 Definitions#X-ray pulsar|x-ray pulsar]], [[19 Definitions#Magnetospheric radius|magnetospheric radius]], [[19 Definitions#X-ray burst|x-ray burst]], [[19 Definitions#Millisecond pulsar|millisecond pulsar]], [[19 Definitions#Corona|corona]], [[19 Definitions#Microquasar|microquasar]], [[19 Definitions#Mass function|mass function]], [[19 Definitions#Bondi accretion|bondi accretion]]

## Summary

Matter falling onto a compact object releases a fraction $\eta \approx GM/Rc^2$ of its rest-mass energy (about 10% for neutron stars and black holes, far more than fusion's 0.7%), up to the Eddington luminosity $L_E = 1.26\times10^{31}(M/M_\odot)$ W; it spirals in through a disc whose temperature rises inwards as $R^{-3/4}$ to X-ray values, and Doppler orbits of the companion star weigh the compact object through the mass function.

---
Worked problems are in [[19 Practice Questions]] and the chapter paper is [[19 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 19})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 19, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
