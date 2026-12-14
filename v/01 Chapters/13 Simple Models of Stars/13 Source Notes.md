---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "source"
tags: ["oc/ch13", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> **Source** [[13 Simple Notes|Simple]] [[13 Derivations|Derivations]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Source Notes|◀ 12]] [[14 Source Notes|14 ▶]]

# 13 · Simple Models of Stars

> [!lede]
> The full notes for chapter 13, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 13, strip: true})
```

> [!hero] Chapter 13 · Source Notes
> Written for this site in plain words from Winn lecture 16; Longair chapter 2, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 13})
```

## Contents
[[#13.1 The free-fall time|13.1]] · [[#13.2 Hydrostatic equilibrium|13.2]] · [[#13.3 Central temperature|13.3]] · [[#13.4 Why main-sequence stars have R ∝ M|13.4]] · [[#13.5 Energy transport by radiative diffusion|13.5]] · [[#13.6 The mass–luminosity relation|13.6]] · [[#13.7 Convection and the full stellar equations|13.7]] · [[#13.8 The range of stellar masses|13.8]]

## 13.1 The free-fall time

> [!sec]- Read 13.1
> - With gravity alone, an atom at the surface of a sphere of mass $M$ and radius $R$ falls inward with growing acceleration $GM/r^2$.
> - An order-of-magnitude estimate replaces the acceleration by $2R/T^2$ and the gravity by its value at $R/2$, giving $T \sim \sqrt{R^3/GM}$. The exact result is the **free-fall time** $t_\text{ff} = \dfrac\pi2\sqrt{\dfrac{R^3}{2GM}}$.
> - For the Sun this is only about **half an hour**. Something must hold stars up for billions of years: **pressure**.
> - Compressing gas packs particles closer and heats them (releasing gravitational energy), so collisions become more frequent and more energetic; pressure rises until it halts the collapse.


## 13.2 Hydrostatic equilibrium

> [!sec]- Read 13.2
> - In the ocean, pressure increases with depth. A thin slab of thickness $dz$ and area $A$ feels gravity $\rho Ag\,dz$ downwards and a net pressure force $-A\,dP$ upwards. Balance gives $dP/dz = -\rho g$.
> - In a star, replace $z$ by $r$ and $g$ by $GM_r/r^2$, where $M_r$ is the mass inside radius $r$ (Newton's shell theorem):
>   $\dfrac{dP}{dr} = -\dfrac{GM_r\rho(r)}{r^2}$ — the **equation of hydrostatic equilibrium**.
> - **Mass continuity**: $\dfrac{dM_r}{dr} = 4\pi r^2\rho$, with $M_r$ rising from 0 at the centre to $M$ at the surface.
> - **Central pressure estimate**: replace $dP/dr$ by $-P_c/R$, and use $\bar\rho$, $r = R/2$ and $M_r = M/2$: $P_c \approx \dfrac{2GM\bar\rho}{R}$. For the Sun ($\bar\rho = 1.4$ g cm⁻³) this is about $5\times10^{14}$ Pa, 5 billion atmospheres (detailed models give about $2\times10^{16}$ Pa).
> - A simpler order-of-magnitude form is $P_c \sim GM^2/R^4$.


## 13.3 Central temperature

> [!sec]- Read 13.3
> - The ideal gas law with mass density: $P = \dfrac{\rho kT}{\bar m}$, where $\bar m = \mu m_H$ is the mean particle mass and $\mu$ the **mean molecular weight**.
> - For fully ionised hydrogen there is one electron per proton, so $\mu = 0.5$ (about 0.6 for solar composition).
> - Setting $\rho_ckT_c/\bar m = 2GM\bar\rho/R$ and guessing $\rho_c \approx 2\bar\rho$:
>   $T_c \approx \dfrac{GM\bar m}{kR}$.
> - For the Sun this gives about $1.2\times10^7$ K, the same order as the temperature needed for hydrogen fusion (detailed models give $1.5\times10^7$ K).
> - This result follows from hydrostatic balance alone, whatever the energy source. It is closely related to the **virial theorem**: for a star in equilibrium, $2K + U = 0$, so the thermal energy is half the magnitude of the gravitational energy, and $kT \sim GM\bar m/R$.
> - The virial theorem also shows that a contracting star **heats up**: half the released gravitational energy is radiated and half raises the temperature.


## 13.4 Why main-sequence stars have R ∝ M

> [!sec]- Read 13.4
> - Fusion rates rise so steeply with temperature that each reaction has a sharp ignition temperature. A hydrogen-burning star settles with its core just above this value: if it burned faster it would expand and cool; slower, it would contract and heat. This **thermostat** keeps $T_c$ nearly the same, about $10^7$ K, for all main-sequence stars.
> - With $T_c \approx$ constant, $T_c \propto M/R$ requires $R \propto M$, matching the observed trend (roughly) for main-sequence stars.


## 13.5 Energy transport by radiative diffusion

> [!sec]- Read 13.5
> - Fusion makes gamma rays and X-rays in the core, but the dense, ionised interior is **optically thick**: photons are scattered and absorbed, especially by free electrons, after travelling a short **mean free path** $\ell$.
> - Heat flows from the hot core to the cool surface. The temperature gradient grows until the outward energy flow equals the fusion power; then the star is in a steady state.
> - **Random walk**: after $N$ steps of length $\ell$ in random directions, $\vec r = \vec r_1 + \cdots + \vec r_N$. Squaring and averaging, the cross terms vanish, leaving $\langle r^2\rangle = N\ell^2$, so the root-mean-square distance is $\sqrt N\,\ell$.
> - With $N = ct/\ell$, distance grows as $\sqrt{\ell ct}$, the signature of **diffusion**.
> - Escape time: set $\sqrt{\ell ct} = R$, so $t_\text{diff} \approx \dfrac{R^2}{\ell c}$. Compare free flight, $R/c = 2.3$ s for the Sun.
> - The Sun's average mean free path is about 1 mm, giving $t_\text{diff} \approx 50\,000$ years. Diffusion is slower than free flight by $R/\ell \sim 10^{12}$.
> - **Linking core and surface**: the photosphere is cooler than the core by roughly $(\ell/R)^{1/4} \sim 10^{-3}$, so $10^7$ K in the core becomes a few thousand K at the surface.


## 13.6 The mass–luminosity relation

> [!sec]- Read 13.6
> - The radiation energy stored inside a star is about $aT_c^4\times\tfrac43\pi R^3$. It leaks out over the diffusion time $R^2/\ell c$, so
>   $L \sim \dfrac{aT_c^4R^3}{R^2/\ell c} = acT_c^4R\,\ell$.
> - The mean free path is $\ell = 1/n\sigma$ with $n \propto M/R^3$, so $\ell \propto R^3/M$.
> - Therefore $L \propto T_c^4R^4/M$. With $T_c$ constant and $R \propto M$: $L \propto M^3$.
> - Observed main-sequence stars follow $L \propto M^3$ to $M^4$ (often quoted as $M^{3.5}$); the simple model captures the essential physics. The luminosity is set by how fast radiation leaks out, not by the fusion rate, which adjusts to match.


## 13.7 Convection and the full stellar equations

> [!sec]- Read 13.7
> - Energy can also be carried by **convection**: hot blobs rise, cool blobs sink. It takes over when the radiative temperature gradient would be too steep (high opacity or concentrated energy release).
> - The Sun has a radiative interior and a **convective envelope** in its outer 30% by radius, visible as **granulation** on the photosphere. Massive stars, burning by the steep CNO cycle, have **convective cores** and radiative envelopes. The lowest-mass red dwarfs are fully convective.
> - The four **equations of stellar structure**: hydrostatic equilibrium, mass continuity, energy generation $dL_r/dr = 4\pi r^2\rho\varepsilon$ and energy transport (radiative or convective), together with the equation of state, opacity and nuclear rates. Computers solve them to give detailed stellar models.


## 13.8 The range of stellar masses

> [!sec]- Read 13.8
> - Below about $0.08\,M_\odot$, cores never reach ignition before degeneracy pressure stops the contraction: **brown dwarfs**.
> - Above about $100\,M_\odot$, radiation pressure becomes so large that stars are unstable and blow off mass.
> - Stars can be enormous: Betelgeuse is about 1000 times the Sun's radius; in the Sun's place it would engulf the planets out to roughly Jupiter.

## Key Terms

[[13 Definitions#Free-fall time|free-fall time]], [[13 Definitions#Pressure|pressure]], [[13 Definitions#Hydrostatic equilibrium|hydrostatic equilibrium]], [[13 Definitions#Pressure gradient|pressure gradient]], [[13 Definitions#Shell theorem|shell theorem]], [[13 Definitions#Interior mass|interior mass]], [[13 Definitions#Mass continuity equation|mass continuity equation]], [[13 Definitions#Central pressure|central pressure]], [[13 Definitions#Central temperature|central temperature]], [[13 Definitions#Mean molecular weight|mean molecular weight]], [[13 Definitions#Equation of state|equation of state]], [[13 Definitions#Virial theorem|virial theorem]], [[13 Definitions#Stellar thermostat|stellar thermostat]], [[13 Definitions#Radiative diffusion|radiative diffusion]], [[13 Definitions#Random walk|random walk]], [[13 Definitions#Diffusion time|diffusion time]], [[13 Definitions#Opacity|opacity]], [[13 Definitions#Electron scattering|electron scattering]], [[13 Definitions#Temperature gradient|temperature gradient]], [[13 Definitions#Convection|convection]], [[13 Definitions#Convective envelope|convective envelope]], [[13 Definitions#Convective core|convective core]], [[13 Definitions#Granulation|granulation]], [[13 Definitions#Radiative zone|radiative zone]], [[13 Definitions#Equations of stellar structure|equations of stellar structure]], [[13 Definitions#Energy generation equation|energy generation equation]], [[13 Definitions#Radiation pressure|radiation pressure]], [[13 Definitions#Brown dwarf|brown dwarf]]

## Summary

Without pressure the Sun would collapse in half an hour; hydrostatic balance $dP/dr = -GM_r\rho/r^2$ with the ideal gas law gives a central pressure of order $GM\rho/R$ and a central temperature $T_c \sim GM\mu m_H/kR \approx 10^7$ K, and because fusion pins $T_c$ near its ignition value while photons diffuse out over $R^2/\ell c \approx 50\,000$ years, main-sequence stars obey $R \propto M$ and $L \propto M^3$.

---
Worked problems are in [[13 Practice Questions]] and the chapter paper is [[13 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 13})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
