---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 15
page: "eqns"
tags: ["oc/ch15", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] [[15 Derivations|Derivations]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] **Eqns** [[14 Equations|◀ 14]] [[16 Equations|16 ▶]]

# 15 · Equations

> [!hero] Chapter 15: When Stars Grow Old

> [!lede]
> Chapter 15: When Stars Grow Old

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Jeans mass (order of magnitude)
$$ M_J \sim \left(\frac{kT}{G\mu m_H}\right)^{3/2}\rho^{-1/2} $$
where $T$ = cloud temperature, $\rho$ = density, $\mu$ = mean molecular weight.
Use it to see which clouds collapse. $T = 10$ K, $n = 10^9$ m⁻³ of H₂: a few $M_\odot$.

### Core track during contraction
$$ \rho_c \propto \frac{T_c^3}{M^2} $$
where $\rho_c$ = central density, $T_c$ = central temperature, $M$ = stellar mass.
Use it to follow a core on the $\rho_c$–$T_c$ diagram. Slope 3; lower $M$ lies higher.

### Hydrostatic balance with gas pressure
$$ T_c \propto \frac{M}{R} $$
where $M$ = mass, $R$ = radius.
Use it to derive the core track. Halving $R$ doubles $T_c$.

### Non-relativistic degeneracy boundary
$$ \rho \propto T^{3/2} $$
where the line separates gas-pressure and degeneracy-pressure domains.
Use it to find when cores become degenerate. Slope 3/2.

### Relativistic degeneracy boundary
$$ \rho \propto T^3 $$
where electrons are relativistic ($\rho \gtrsim 10^7$ g cm⁻³).
Use it to see why massive cores avoid degeneracy. Slope 3, creating a kink.

### Radiation pressure
$$ P_\text{rad} = \tfrac13aT^4 = \frac{4\sigma}{3c}T^4 $$
where $a = 7.57\times10^{-16}$ J m⁻³ K⁻⁴.
Use it to compare with gas pressure. Dominates in very massive stars.

### Main-sequence lifetime
$$ t_\text{MS} \approx 10\text{ Gyr}\left(\frac{M}{M_\odot}\right)^{-2.5} $$
where $M$ = initial stellar mass.
Use it for stellar and cluster ages. $M = 2\,M_\odot$: 1.8 Gyr.

### Cluster turn-off age
$$ t_\text{cluster} \approx t_\text{MS}(M_\text{TO}) $$
where $M_\text{TO}$ = mass of stars at the turn-off.
Use it to date clusters. $M_\text{TO} = 0.9\,M_\odot$: about 13 Gyr.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
