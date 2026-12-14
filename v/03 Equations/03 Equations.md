---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 3
page: "eqns"
tags: ["oc/ch03", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] [[03 Simple Notes|Simple]] [[03 Derivations|Derivations]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] **Eqns** [[02 Equations|◀ 2]] [[04 Equations|4 ▶]]

# 3 · Equations

> [!hero] Chapter 3: Gravity, Orbits and Kepler's Laws

> [!lede]
> Chapter 3: Gravity, Orbits and Kepler's Laws

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Ellipse in polar form
$$ r = \frac{a(1-e^2)}{1+e\cos\theta} $$
where $r$ = distance from focus, $a$ = semi-major axis, $e$ = eccentricity, $\theta$ = true anomaly.
Use it for the distance at any point of an orbit; $\theta = 0$ gives perihelion $a(1-e)$.

### Kepler's second law (areal velocity)
$$ \frac{dA}{dt} = \frac12r^2\frac{d\theta}{dt} = \frac{L}{2m} $$
where $A$ = area swept, $L$ = angular momentum, $m$ = orbiting mass.
Use it to compare speeds at perihelion and aphelion: $v_pr_p = v_ar_a$.

### Kepler's third law (Newton's form)
$$ P^2 = \frac{4\pi^2a^3}{G(M_1+M_2)} $$
where $P$ = period (s), $a$ = semi-major axis of the relative orbit (m), $M_1, M_2$ = masses (kg).
Use it to find masses from orbits. Earth: $M_\odot = 2.0\times10^{30}$ kg.

### Circular orbital speed
$$ v_\text{circ} = \sqrt{\frac{GM}{r}} $$
where $M$ = central mass, $r$ = orbital radius.
Use it for circular orbits. Earth: 29.8 km s⁻¹.

### Escape speed
$$ v_\text{esc} = \sqrt{\frac{2GM}{r}} $$
where $r$ = starting distance from the centre.
Use it for escape conditions. Earth's surface: 11.2 km s⁻¹.

### Orbital energy
$$ E = -\frac{GMm}{2a} $$
where $E$ = total energy of a bound orbit, independent of $e$.
Use it for energy changes when orbits change.

### Vis-viva equation
$$ v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right) $$
where $v$ = speed at distance $r$ on an orbit of semi-major axis $a$.
Use it for speed anywhere on an orbit. Comet with $a = 10$ AU at 1 AU: 41 km s⁻¹.

### Orbital angular momentum
$$ L = m\sqrt{GMa(1-e^2)} $$
where $L$ = angular momentum, largest for a circle at given $a$.
Use it to relate shape to angular momentum.

### Effective potential
$$ U_\text{eff}(r) = \frac{L^2}{2mr^2} - \frac{GMm}{r} $$
where $L$ = angular momentum; $E = \tfrac12mv_r^2 + U_\text{eff}$.
Use it to classify orbits by energy.

### Centre of mass of a binary
$$ M_1a_1 = M_2a_2, \qquad M_1v_1 = M_2v_2 $$
where $a_i$ = distance of each star from the centre of mass, $v_i$ = orbital speeds.
Use it to find the mass ratio of binary stars.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
