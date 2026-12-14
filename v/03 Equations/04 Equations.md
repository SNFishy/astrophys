---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 4
page: "eqns"
tags: ["oc/ch04", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] [[04 Simple Notes|Simple]] [[04 Derivations|Derivations]] [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] **Eqns** [[03 Equations|◀ 3]] [[05 Equations|5 ▶]]

# 4 · Equations

> [!hero] Chapter 4: Tides, Black Holes and Gravitational Waves

> [!lede]
> Chapter 4: Tides, Black Holes and Gravitational Waves

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Tidal force across a body
$$ \Delta F = \frac{2GMm\,\Delta r}{r^3} $$
where $M$ = attracting mass, $m$ = mass of each part, $\Delta r$ = separation of the parts, $r$ = distance.
Use it to compare tidal effects; note the $1/r^3$ dependence.

### Roche limit (fluid body)
$$ d_\text{Roche} = 2.44\,R_p\left(\frac{\rho_p}{\rho_m}\right)^{1/3} $$
where $R_p$ = planet radius, $\rho_p$, $\rho_m$ = densities of planet and moon.
Use it for where rings lie. Saturn ($\rho = 687$) with icy moons ($\rho = 900$): 2.2 $R_S$.

### Ratio of solar to lunar tides
$$ \frac{F_\odot}{F_\text{Moon}} = \frac{M_\odot}{M_\text{Moon}}\left(\frac{d_\text{Moon}}{d_\odot}\right)^3 $$
where $M$ = masses, $d$ = distances from Earth.
Use it to compare tides. Value about 0.46.

### Schwarzschild radius
$$ R_S = \frac{2GM}{c^2} $$
where $M$ = mass (kg), $c$ = speed of light.
Use it for black hole sizes. $1\,M_\odot$: 2.95 km; Sgr A*: $1.2\times10^{10}$ m.

### Kepler's third law in solar units
$$ \frac{M}{M_\odot} = \frac{(a/\text{AU})^3}{(P/\text{yr})^2} $$
where $a$ = semi-major axis (AU), $P$ = period (yr).
Use it to weigh a central mass quickly. S0-2 ($a = 1000$ AU, $P = 16$ yr): $4\times10^6\,M_\odot$.

### General-relativistic effective potential
$$ U_\text{eff} = -\frac{GMm}{r} + \frac{L^2}{2mr^2} - \frac{L^2R_S}{2mr^3} $$
where the last term is the relativistic correction.
Use it to explain capture and the ISCO at $3R_S$.

### Gravitational-wave strain
$$ h = \frac{\Delta L}{L} \sim \frac{GM}{c^2d} $$
where $h$ = strain, $M$ = mass of the source, $d$ = distance.
Use it to estimate distances. $h = 10^{-21}$ from about 39 $M_\odot$: about 2 Gpc, the right order of magnitude (true value 0.4 Gpc).

### Energy radiated in a merger
$$ \Delta E \approx \frac{GM_1M_2}{2a_\text{final}} \sim \frac{1}{8}Mc^2 $$
where $a_\text{final} \approx 2R_S$ at merger, $M$ = mass of each hole (equal masses).
Use it to estimate gravitational-wave energy. 39 $M_\odot$: about $10^{48}$ J.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
