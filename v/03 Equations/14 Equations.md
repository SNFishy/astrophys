---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 14
page: "eqns"
tags: ["oc/ch14", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] [[14 Derivations|Derivations]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] **Eqns** [[13 Equations|◀ 13]] [[15 Equations|15 ▶]]

# 14 · Equations

> [!hero] Chapter 14: White Dwarfs and Degeneracy

> [!lede]
> Chapter 14: White Dwarfs and Degeneracy

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Uncertainty principle
$$ \Delta p\,\Delta x \gtrsim \hbar $$
where $\hbar = h/2\pi$.
Use it to estimate momenta in dense matter. $\Delta x = 10^{-12}$ m: $\Delta p \approx 10^{-22}$ kg m s⁻¹.

### Momentum at density n
$$ \Delta p \sim \hbar n^{1/3} $$
where $n$ = number density.
Use it for degenerate particle momenta. Electrons at $n = 10^{36}$ m⁻³: $10^{-22}$ kg m s⁻¹.

### Non-relativistic degeneracy pressure
$$ P_\text{deg} \sim \frac{\hbar^2n^{5/3}}{m} $$
where $m$ = particle mass (electron for white dwarfs).
Use it to compare with gravity. Rises faster than gas pressure.

### Relativistic degeneracy pressure
$$ P_\text{deg} \sim \hbar cn^{4/3} $$
where $c$ = speed of light.
Use it near the Chandrasekhar limit. Rises only as $n^{4/3}$.

### Electron density in a C–O white dwarf
$$ n_e = \frac{\rho}{\mu_em_p}, \quad \mu_e = 2 $$
where $\rho$ = mass density.
Use it to convert density to electron number. $\rho = 10^9$ kg m⁻³: $3\times10^{35}$ m⁻³.

### White dwarf mass–radius relation
$$ R \sim \frac{\hbar^2}{Gm_em_p^{5/3}M^{1/3}} \propto M^{-1/3} $$
where $M$ = white dwarf mass.
Use it for white dwarf sizes. Doubling $M$ shrinks $R$ by $2^{-1/3} = 0.79$.

### Chandrasekhar mass
$$ M_\text{Ch} \sim \left(\frac{\hbar c}{G}\right)^{3/2}\frac{1}{m_p^2} \approx 1.4\,M_\odot $$
where the order-of-magnitude form gives about $1.8\,M_\odot$.
Use it as the white dwarf maximum. Exact: $1.44\,M_\odot$ for $\mu_e = 2$.

### Gravitational redshift (weak field)
$$ \frac{\Delta\lambda}{\lambda} \approx \frac{GM}{Rc^2} $$
where $M$, $R$ = mass and radius of the emitter.
Use it to measure white dwarf compactness. $1\,M_\odot$, 5800 km: equivalent to 77 km s⁻¹.

### Radius from luminosity and temperature
$$ R = \sqrt{\frac{L}{4\pi\sigma T^4}} $$
where $L$ = luminosity, $T$ = surface temperature.
Use it to confirm white dwarfs are small. Sirius B: 5800 km.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
