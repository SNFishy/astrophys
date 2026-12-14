---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 6
page: "eqns"
tags: ["oc/ch06", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] [[06 Simple Notes|Simple]] [[06 Derivations|Derivations]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] **Eqns** [[05 Equations|◀ 5]] [[07 Equations|7 ▶]]

# 6 · Equations

> [!hero] Chapter 6: Planets of the Solar System

> [!lede]
> Chapter 6: Planets of the Solar System

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Equilibrium temperature
$$ T_\text{eq} = \left[\frac{(1-A)L_\odot}{16\pi\sigma a^2}\right]^{1/4} = T_\odot(1-A)^{1/4}\sqrt{\frac{R_\odot}{2a}} $$
where $A$ = albedo, $a$ = distance from the Sun, $T_\odot = 5800$ K, $R_\odot$ = solar radius.
Use it for a planet with heat spread over its whole surface. Earth with $A = 0$: 280 K.

### Equilibrium temperature scaling
$$ T_\text{eq} \approx \frac{280\text{ K}}{\sqrt{a/1\text{ AU}}} \quad (A = 0) $$
where $a$ = orbital distance in AU.
Use it for quick estimates. Jupiter at 5.2 AU: 123 K.

### Sub-solar temperature (no heat transport)
$$ T_s = T_\odot\sqrt{\frac{R_\odot}{a}} = \sqrt2\,T_\text{eq} $$
where $a$ = distance (use $a(1-e)$ for the hottest case).
Use it for airless bodies at local noon. Mercury at perihelion: about 710 K.

### Single-layer greenhouse model
$$ T_s = 2^{1/4}\,T_\text{eq} \approx 1.19\,T_\text{eq} $$
where $T_s$ = surface temperature, $T_\text{eq}$ = equilibrium (top-of-atmosphere) temperature.
Use it for an atmosphere transparent to visible and opaque to infrared. 255 K becomes 303 K.

### Thermal speed
$$ v_\text{th} = \sqrt{\frac{2kT}{m}} $$
where $k$ = Boltzmann constant, $T$ = temperature, $m$ = molecular mass.
Use it for typical molecular speeds. H₂ at 300 K: 1.6 km s⁻¹.

### Escape speed
$$ v_\text{esc} = \sqrt{\frac{2GM}{R}} $$
where $M$ = planet mass, $R$ = radius.
Use it to compare with thermal speeds. Earth: 11.2 km s⁻¹.

### Minimum retained molecular mass
$$ \frac{m}{m_p} > 100\,\frac{kTR}{GMm_p} $$
where $m_p$ = proton mass; from $v_\text{esc} > 10\,v_\text{th}$.
Use it to decide which gases a planet keeps. Earth at 300 K: 4.

### Mean density
$$ \bar\rho = \frac{3M}{4\pi R^3} $$
where $M$ = mass, $R$ = radius.
Use it to infer composition. Earth: 5.5 g cm⁻³.

### Atmospheric scale height
$$ H = \frac{kT}{\bar mg}, \qquad P = P_0e^{-z/H} $$
where $\bar m$ = mean molecular mass, $g$ = surface gravity, $z$ = height.
Use it for how quickly an atmosphere thins. Earth: 8.5 km.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
