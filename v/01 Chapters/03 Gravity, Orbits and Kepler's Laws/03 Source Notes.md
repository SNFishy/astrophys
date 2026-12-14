---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 3
page: "source"
tags: ["oc/ch03", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> **Source** [[03 Simple Notes|Simple]] [[03 Derivations|Derivations]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Source Notes|◀ 2]] [[04 Source Notes|4 ▶]]

# 3 · Gravity, Orbits and Kepler's Laws

> [!lede]
> The full notes for chapter 3, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 3, strip: true})
```

> [!hero] Chapter 3 · Source Notes
> Written for this site in plain words from Winn lectures 4–5; Norton §2.9 and §5.1–5.5, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 3})
```

## Contents
[[#3.1 Kepler's three laws|3.1]] · [[#3.2 Ellipse geometry|3.2]] · [[#3.3 Newton's laws and gravity|3.3]] · [[#3.4 Angular momentum and the second law|3.4]] · [[#3.5 Circular orbits and the third law|3.5]] · [[#3.6 Energy of an orbit|3.6]] · [[#3.7 Escape, bound and unbound orbits|3.7]] · [[#3.8 The effective potential|3.8]] · [[#3.9 Weighing stars with binaries|3.9]]

## 3.1 Kepler's three laws

> [!sec]- Read 3.1
> Kepler (early 1600s) found three patterns in Tycho Brahe's planetary positions.
> 1. **First law**: each planet moves on an **ellipse** with the Sun at one **focus** (not the centre).
> 2. **Second law**: the line from the Sun to a planet sweeps out **equal areas in equal times**, so planets move fastest at **perihelion** (closest point) and slowest at **aphelion**.
> 3. **Third law**: the square of the period is proportional to the cube of the semi-major axis, $P^2 \propto a^3$. For planets round the Sun, $P$(years)$^2 = a$(AU)$^3$. On a log–log plot of $P$ against $a$ the planets lie on a straight line of slope 3/2.
> - Jupiter's large moons also obey $P \propto a^{3/2}$, but on a parallel line with a longer period for the same $a$, because Jupiter is less massive than the Sun.


## 3.2 Ellipse geometry

> [!sec]- Read 3.2
> - An ellipse is the set of points whose distances to two **foci** add up to a constant, $2a$, the length of the **major axis**. $a$ is the **semi-major axis**.
> - The **eccentricity** $e$ is the distance from centre to focus divided by $a$. $e = 0$ is a circle; $e \to 1$ is very elongated. The semi-minor axis is $b = a\sqrt{1-e^2}$ and the area is $\pi ab = \pi a^2\sqrt{1-e^2}$.
> - In polar coordinates centred on a focus: $r = \dfrac{a(1-e^2)}{1 + e\cos\theta}$, with $\theta$ (the **true anomaly**) measured from perihelion.
> - **Perihelion** distance $r_p = a(1-e)$; **aphelion** $r_a = a(1+e)$.
> - Earth's orbit has $e = 0.017$; most planets have small $e$, which is why ellipses took so long to notice. Some exoplanets have $e > 0.9$.


## 3.3 Newton's laws and gravity

> [!sec]- Read 3.3
> - Newton's second law: $\vec F = m\vec a = d\vec p/dt$. Gravity: $\vec F = -\dfrac{GMm}{r^2}\hat r$, directed towards the attracting mass.
> - Working backwards from Kepler's laws (Winn's "hardest problem"): an ellipse with Kepler's timing requires an acceleration $\vec a = -K\hat r/r^2$ pointing at the Sun. Kepler's laws *imply* an inverse-square force with $K = GM$.
> - A planet's velocity vector traces a **circle** in velocity space (the **hodograph**) while its position traces an ellipse.


## 3.4 Angular momentum and the second law

> [!sec]- Read 3.4
> - **Angular momentum** $\vec L = \vec r\times m\vec v$; its size is $L = mrv_\theta = mr^2\,d\theta/dt$, using only the sideways (perpendicular) velocity.
> - Gravity from the Sun is a **central force** (along $\hat r$), so it exerts no torque and $L$ is conserved.
> - The rate of sweeping area is $dA/dt = \tfrac12r^2\,d\theta/dt = L/2m$, a constant: **Kepler's second law is conservation of angular momentum**. Like a spinning skater pulling in her arms, a planet spins round faster when close.
> - The same idea explains why infalling gas speeds up and forms discs, and why contracting stars spin faster.


## 3.5 Circular orbits and the third law

> [!sec]- Read 3.5
> - Moving in a circle of radius $a$ at speed $v$ needs a **centripetal acceleration** $v^2/a$.
> - Gravity supplies it: $GM/a^2 = v^2/a$, so $v_\text{circ} = \sqrt{GM/a}$. Farther planets move more slowly.
> - The period is $P = 2\pi a/v = \dfrac{2\pi}{\sqrt{GM}}a^{3/2}$, so $P^2 = \dfrac{4\pi^2}{GM}a^3$: Kepler's third law with the constant fixed by the central mass.
> - Kepler's third law is **the** way to weigh astronomical objects: measure $P$ and $a$ of an orbiting body and get $M$. Earth's orbit gives $M_\odot = 2.0\times10^{30}$ kg.
> - For two bodies of comparable mass, both orbit their common **centre of mass** and $P^2 = \dfrac{4\pi^2a^3}{G(M_1+M_2)}$, where $a$ is the semi-major axis of the relative orbit.


## 3.6 Energy of an orbit

> [!sec]- Read 3.6
> - Total energy $E = \tfrac12mv^2 - GMm/r$ is conserved.
> - For a bound elliptical orbit $E = -\dfrac{GMm}{2a}$: it depends only on $a$, not on $e$. A circular orbit and a very eccentric orbit with the same $a$ have the same energy and the same period.
> - Combining these gives the **vis-viva equation**: $v^2 = GM\left(\dfrac{2}{r} - \dfrac1a\right)$, the speed anywhere on the orbit.
> - Angular momentum is $L = m\sqrt{GMa(1-e^2)}$: for fixed $a$, the circular orbit has the most angular momentum.
> - For a circular orbit, kinetic energy $= -\tfrac12\times$ potential energy, and $E = -K$: a simple case of the **virial theorem**.


## 3.7 Escape, bound and unbound orbits

> [!sec]- Read 3.7
> - **Escape speed**: set $E = 0$, so $v_\text{esc} = \sqrt{2GM/r} = \sqrt2\,v_\text{circ}$. Earth's surface: 11.2 km s⁻¹; the Sun's surface: 618 km s⁻¹.
> - $E < 0$: bound ellipse ($0 \le e < 1$). $E = 0$: parabola ($e = 1$). $E > 0$: hyperbola ($e > 1$), an unbound flyby.
> - The interstellar object **'Oumuamua** (2017) passed within 0.25 AU of the Sun on a hyperbolic orbit and left the Solar System.


## 3.8 The effective potential

> [!sec]- Read 3.8
> - Split kinetic energy into radial and sideways parts and use $L = mrv_\theta$: $E = \tfrac12mv_r^2 + \dfrac{L^2}{2mr^2} - \dfrac{GMm}{r}$.
> - The last two terms form an **effective potential** $U_\text{eff}(r)$ that depends only on $r$, so the radial motion is like a marble rolling in a one-dimensional bowl.
> - The $L^2/2mr^2$ "centrifugal barrier" rises steeply at small $r$, so a body with any angular momentum can never reach $r = 0$: it orbits rather than hits.
> - $E$ at the bottom of the bowl: a circular orbit, the lowest energy for a given $L$. Draining energy while keeping $L$ (by friction, tides or collisions) **circularises** orbits.
> - $E$ below zero: $r$ oscillates between perihelion and aphelion (an ellipse). $E$ above zero: one turning point, an unbound trajectory.


## 3.9 Weighing stars with binaries

> [!sec]- Read 3.9
> - In a **visual binary**, both stars are seen orbiting; with the distance, the angular orbit gives $a$ in AU, and Kepler's third law gives $M_1 + M_2$. Each star's distance from the centre of mass gives the mass ratio: $M_1a_1 = M_2a_2$.
> - In a **spectroscopic binary**, the Doppler shifts of the lines swing back and forth. The velocity amplitudes satisfy $M_1v_1 = M_2v_2$ and, with the period, give $(M_1+M_2)\sin^3i$, where $i$ is the orbital inclination.
> - In an **eclipsing binary**, $i \approx 90°$, so the masses are found exactly, and the eclipse durations give the radii. This is how stellar masses and radii are calibrated.

## Key Terms

[[03 Definitions#Ellipse|ellipse]], [[03 Definitions#Focus|focus]], [[03 Definitions#Semi-major axis|semi-major axis]], [[03 Definitions#Eccentricity|eccentricity]], [[03 Definitions#Perihelion|perihelion]], [[03 Definitions#Aphelion|aphelion]], [[03 Definitions#True anomaly|true anomaly]], [[03 Definitions#Kepler's first law|kepler's first law]], [[03 Definitions#Kepler's second law|kepler's second law]], [[03 Definitions#Kepler's third law|kepler's third law]], [[03 Definitions#Central force|central force]], [[03 Definitions#Angular momentum|angular momentum]], [[03 Definitions#Centripetal acceleration|centripetal acceleration]], [[03 Definitions#Circular speed|circular speed]], [[03 Definitions#Escape speed|escape speed]], [[03 Definitions#Vis-viva equation|vis-viva equation]], [[03 Definitions#Bound orbit|bound orbit]], [[03 Definitions#Unbound orbit|unbound orbit]], [[03 Definitions#Hodograph|hodograph]], [[03 Definitions#Effective potential|effective potential]], [[03 Definitions#Centrifugal barrier|centrifugal barrier]], [[03 Definitions#Circularisation|circularisation]], [[03 Definitions#Centre of mass|centre of mass]], [[03 Definitions#Reduced mass|reduced mass]], [[03 Definitions#Visual binary|visual binary]], [[03 Definitions#Spectroscopic binary|spectroscopic binary]], [[03 Definitions#Eclipsing binary|eclipsing binary]], [[03 Definitions#Orbital inclination|orbital inclination]], [[03 Definitions#Virial theorem|virial theorem]]

## Summary

Kepler's three laws (ellipses, equal areas, $P^2 \propto a^3$) follow from Newton's inverse-square gravity, conservation of angular momentum and energy, and Kepler's third law is the main way to weigh stars, planets and galaxies.

---
Worked problems are in [[03 Practice Questions]] and the chapter paper is [[03 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 3})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
