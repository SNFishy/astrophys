---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 13
page: "eqns"
tags: ["oc/ch13", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Derivations|Derivations]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] **Eqns** [[12 Equations|◀ 12]] [[14 Equations|14 ▶]]

# 13 · Equations

> [!hero] Chapter 13: Simple Models of Stars

> [!lede]
> Chapter 13: Simple Models of Stars

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Free-fall time
$$ t_\text{ff} = \frac\pi2\sqrt{\frac{R^3}{2GM}} $$
where $R$ = radius, $M$ = mass.
Use it for collapse without pressure. Sun: about 30 min.

### Hydrostatic equilibrium
$$ \frac{dP}{dr} = -\frac{GM_r\rho}{r^2} $$
where $M_r$ = mass inside $r$, $\rho$ = local density.
Use it for any star in balance. Pressure must fall outward.

### Mass continuity
$$ \frac{dM_r}{dr} = 4\pi r^2\rho $$
where $\rho$ = density at radius $r$.
Use it to build up interior mass. Uniform sphere: $M_r = \tfrac43\pi r^3\rho$.

### Central pressure estimate
$$ P_c \approx \frac{2GM\bar\rho}{R} \sim \frac{GM^2}{R^4} $$
where $\bar\rho$ = mean density.
Use it for order-of-magnitude interiors. Sun: $5\times10^{14}$ Pa.

### Ideal gas in stars
$$ P = \frac{\rho kT}{\mu m_H} $$
where $\mu$ = mean molecular weight.
Use it to link pressure and temperature. Ionised hydrogen: $\mu = 0.5$.

### Central temperature estimate
$$ T_c \approx \frac{GM\mu m_H}{kR} $$
where $M$, $R$ = stellar mass and radius.
Use it to show stars reach fusion temperatures. Sun: $1.2\times10^7$ K.

### Virial theorem
$$ 2K + U = 0 $$
where $K$ = total thermal kinetic energy, $U$ = gravitational potential energy.
Use it to relate temperature to gravity. Contracting stars heat up.

### Random walk distance
$$ d_\text{rms} = \sqrt N\,\ell = \sqrt{\ell ct} $$
where $N$ = number of steps, $\ell$ = mean free path.
Use it for photon diffusion. $10^6$ steps of 1 mm: 1 m.

### Photon diffusion time
$$ t_\text{diff} \approx \frac{R^2}{\ell c} $$
where $R$ = stellar radius, $\ell$ = mean free path.
Use it for energy escape times. Sun, $\ell = 1$ mm: 50 000 yr.

### Mass–luminosity from diffusion
$$ L \sim acT_c^4R\ell \propto \frac{T_c^4R^4}{M} \propto M^3 $$
where $a$ = radiation constant, $\ell \propto R^3/M$, $R \propto M$.
Use it to explain main-sequence luminosities. Doubling $M$: $L$ × 8.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
