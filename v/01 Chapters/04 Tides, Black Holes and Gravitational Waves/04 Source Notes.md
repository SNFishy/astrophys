---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 4
page: "source"
tags: ["oc/ch04", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> **Source** [[04 Simple Notes|Simple]] [[04 Derivations|Derivations]] [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Source Notes|◀ 3]] [[05 Source Notes|5 ▶]]

# 4 · Tides, Black Holes and Gravitational Waves

> [!lede]
> The full notes for chapter 4, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 4, strip: true})
```

> [!hero] Chapter 4 · Source Notes
> Written for this site in plain words from Winn lectures 6, 7 and 20; Longair §13.11, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 4, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 4})
```

## Contents
[[#4.1 Tidal forces|4.1]] · [[#4.2 The Roche limit|4.2]] · [[#4.3 Why big bodies are round|4.3]] · [[#4.4 Ocean tides|4.4]] · [[#4.5 Black holes|4.5]] · [[#4.6 The black hole at the centre of the Milky Way|4.6]] · [[#4.7 Orbits near a black hole|4.7]] · [[#4.8 Gravitational waves|4.8]] · [[#4.9 GW150914 and GW170817|4.9]]

## 4.1 Tidal forces

> [!sec]- Read 4.1
> - A real body has size, and gravity weakens with distance, so the near side of a moon is pulled harder than the far side. The **difference** in pull is the **tidal force**.
> - Model a moon as two rocks of mass $m$ separated by $\Delta r$ at distance $r$ from a planet of mass $M$. The difference in force is $\Delta F \approx \left|\dfrac{dF}{dr}\right|\Delta r = \dfrac{2GMm\,\Delta r}{r^3}$.
> - Tidal forces grow with the size of the body and the mass of the attractor, and fall as **$1/r^3$**: much faster than gravity itself.


## 4.2 The Roche limit

> [!sec]- Read 4.2
> - The rocks stay together only if their mutual gravity $Gm^2/\Delta r^2$ beats the tidal force. Because the tidal force grows as $1/r^3$, there is a minimum distance inside which a body held together only by gravity is pulled apart.
> - For a fluid moon (Roche's calculation): $d_\text{Roche} = 2.44\,R_p\left(\dfrac{\rho_p}{\rho_m}\right)^{1/3}$, where $R_p$ is the planet's radius and $\rho_p$, $\rho_m$ the densities of planet and moon.
> - In orbit the same limit applies: inside it, inner material orbits faster than outer material (Kepler's third law) and the body is sheared into a ring.
> - Because $\rho_p/\rho_m$ is of order 1, the limit is about 2–2.5 planetary radii: just where the rings of the giant planets lie.
> - Small moons (below about 500 km) can survive inside the Roche limit because **material (chemical) forces**, not gravity, hold them together.


## 4.3 Why big bodies are round

> [!sec]- Read 4.3
> - Chemical bonds between atoms are worth about 0.1–1 eV per atom. Gravity wins when the energy released by adding an atom of mass $m$, about $GMm/R$, exceeds this.
> - With $M = \tfrac43\pi R^3\rho$, gravity dominates above a radius of a few hundred kilometres for rock. Larger bodies are pulled into **spheres**; smaller ones can be any shape (potatoes, peanuts).


## 4.4 Ocean tides

> [!sec]- Read 4.4
> - In a frame rotating with the Earth–Moon orbit, the Moon's gravity plus the **centrifugal force** cancel at Earth's centre but leave a net pull **towards** the Moon on the near side and **away** from it on the far side.
> - Water piles into **two bulges**. As Earth rotates beneath them, a coast sees **two high tides and two low tides** a day (every 12 h 25 min).
> - The Sun also raises tides, about **0.46 times** the Moon's. When Sun, Moon and Earth line up (new and full Moon) the tides add: **spring tides**. At first and last quarter they partly cancel: **neap tides**.
> - Tidal force $\propto M/d^3$. Because the Sun and Moon look the same size (total eclipses), $d_\odot/d_\text{Moon} = R_\odot/R_\text{Moon}$, so the tide ratio equals the **density ratio**: the Sun's mean density is about half the Moon's.
> - **Tidal friction**: Earth's rotation drags the bulges ahead of the Moon, which slows Earth's spin (days lengthen by about 2 ms per century) and pushes the Moon outward by about 3.8 cm per year. Tides have already **locked** the Moon so it keeps one face to Earth.


## 4.5 Black holes

> [!sec]- Read 4.5
> - A black hole is a mass collapsed inside its **event horizon**; with no surface, gravity grows without limit as $r \to 0$.
> - Setting the Newtonian escape speed equal to $c$ gives the **Schwarzschild radius** $R_S = \dfrac{2GM}{c^2}$, which general relativity confirms. $R_S = 3$ km for $1\,M_\odot$ and 9 mm for Earth's mass: $R_S = 3\,\text{km}\times(M/M_\odot)$.
> - Far from the hole, orbits are the same as round any other body of that mass: black holes do not "suck".
> - **Stellar-mass black holes** (about 5–100 $M_\odot$) form when massive stars collapse; **supermassive black holes** ($10^6$–$10^{10}\,M_\odot$) sit in the centres of galaxies.


## 4.6 The black hole at the centre of the Milky Way

> [!sec]- Read 4.6
> - Infrared observations (Ghez and Genzel groups, since the 1990s) track stars orbiting an invisible point called **Sagittarius A***.
> - The star **S0-2 (S2)** orbits in about 16 years on an ellipse about 0.25″ long, i.e. $a \approx 1000$ AU at 8 kpc. Kepler's third law in solar units, $M = (a/\text{AU})^3/(P/\text{yr})^2\ M_\odot$, gives about **4 million $M_\odot$**.
> - S0-2 comes within about 120 AU of it, so 4 million solar masses lie inside a region smaller than the Solar System; nothing but a black hole could be so massive, compact and dark. Its $R_S$ is about $1.2\times10^{10}$ m, 0.08 AU.
> - Resolving $R_S$ at 8 kpc needs about $10^{-5}$″: an optical telescope 8 km across, or an Earth-sized radio interferometer. The **Event Horizon Telescope** imaged the black hole "shadows" of M87* (2019) and Sgr A* (2022).
> - **Tidal disruption events**: a star wandering too close to a supermassive black hole is torn apart, producing a bright flare.


## 4.7 Orbits near a black hole

> [!sec]- Read 4.7
> - General relativity adds a term $-\dfrac{L^2R_S}{2mr^3}$ to the effective potential. At small $r$ it overwhelms the centrifugal barrier, so particles with angular momentum **can** fall in.
> - Below a certain angular momentum the bowl disappears: there is an **innermost stable circular orbit** (ISCO), at $3R_S$ for a non-rotating hole (closer for a spinning hole).
> - Orbits close to a black hole are rosettes; far away they are nearly ellipses whose orientation slowly turns: **apsidal precession**. In the Solar System, relativity makes Mercury's perihelion advance by an extra 43″ per century, one of the first tests of general relativity.
> - Light leaving a strong gravitational field loses energy: **gravitational redshift**. Clocks near a black hole run slow as seen from far away.


## 4.8 Gravitational waves

> [!sec]- Read 4.8
> - In general relativity, mass **curves spacetime**, and other masses follow that curvature. Changes travel outward at the speed of light as **gravitational waves**: ripples that alternately stretch and squeeze space in perpendicular directions.
> - Their size is the **strain** $h = \Delta L/L$. The strongest waves reaching Earth have $h \sim 10^{-21}$.
> - **Indirect evidence**: the **Hulse–Taylor binary pulsar** (1974) loses orbital energy exactly as predicted for gravitational-wave emission, so its orbit shrinks.
> - **LIGO**: two 4 km laser interferometer arms at right angles. Light from a beam splitter returns from mirrors and is set to interfere destructively. A passing wave stretches one arm and squeezes the other, letting light leak through. Two sites (Hanford and Livingston, 3000 km apart) rule out local noise; with **Virgo** in Italy the source can be located on the sky.


## 4.9 GW150914 and GW170817

> [!sec]- Read 4.9
> - On 14 September 2015 LIGO saw a **chirp**: the frequency rose from about 35 Hz to a peak near 250–300 Hz in about 0.2 s. The wave frequency is twice the orbital frequency.
> - Rough masses from Kepler's third law, assuming two equal holes whose horizons touch at merger ($a \approx 2R_S$), give about 38 $M_\odot$ each; the full analysis gives **36 and 29 $M_\odot$**, merging into a 62 $M_\odot$ hole.
> - About **3 $M_\odot c^2$** ($5\times10^{47}$ J) was radiated as gravitational waves in a fraction of a second, a peak power over $10^{49}$ W.
> - Strain falls as $1/d$ (amplitude, not flux), roughly $h \sim GM/c^2d$, giving a distance of about 400 Mpc.
> - On 17 August 2017 LIGO–Virgo detected merging **neutron stars** (GW170817), a 100 s signal because the masses are smaller. A **gamma-ray burst** followed 1.7 s later, and telescopes found a **kilonova** in the galaxy NGC 4993, at 40 Mpc. Its spectrum showed freshly made heavy elements from the **r-process**, such as gold and platinum.

## Key Terms

[[04 Definitions#Tidal force|tidal force]], [[04 Definitions#Roche limit|roche limit]], [[04 Definitions#Material forces|material forces]], [[04 Definitions#Centrifugal force|centrifugal force]], [[04 Definitions#Tidal bulge|tidal bulge]], [[04 Definitions#Spring tide|spring tide]], [[04 Definitions#Neap tide|neap tide]], [[04 Definitions#Tidal friction|tidal friction]], [[04 Definitions#Tidal locking|tidal locking]], [[04 Definitions#Black hole|black hole]], [[04 Definitions#Event horizon|event horizon]], [[04 Definitions#Schwarzschild radius|schwarzschild radius]], [[04 Definitions#Singularity|singularity]], [[04 Definitions#Stellar-mass black hole|stellar-mass black hole]], [[04 Definitions#Supermassive black hole|supermassive black hole]], [[04 Definitions#Sagittarius A*|sagittarius a*]], [[04 Definitions#Event Horizon Telescope|event horizon telescope]], [[04 Definitions#Tidal disruption event|tidal disruption event]], [[04 Definitions#Innermost stable circular orbit|innermost stable circular orbit]], [[04 Definitions#Apsidal precession|apsidal precession]], [[04 Definitions#Gravitational redshift|gravitational redshift]], [[04 Definitions#General relativity|general relativity]], [[04 Definitions#Gravitational wave|gravitational wave]], [[04 Definitions#Strain|strain]], [[04 Definitions#LIGO|LIGO]], [[04 Definitions#Interferometer|interferometer]], [[04 Definitions#Chirp|chirp]], [[04 Definitions#Binary pulsar|binary pulsar]], [[04 Definitions#Kilonova|kilonova]], [[04 Definitions#r-process|r-process]]

## Summary

Differences in gravity across a body (tides) set the Roche limit, raise ocean tides and lock spins; a mass inside its Schwarzschild radius $2GM/c^2$ is a black hole, and merging black holes and neutron stars shake spacetime with gravitational waves that LIGO detects.

---
Worked problems are in [[04 Practice Questions]] and the chapter paper is [[04 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 4})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 4, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
