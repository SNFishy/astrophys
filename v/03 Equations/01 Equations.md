---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 1
page: "eqns"
tags: ["oc/ch01", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] [[01 Simple Notes|Simple]] [[01 Derivations|Derivations]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] **Eqns** [[02 Equations|2 ▶]]

# 1 · Equations

> [!hero] Chapter 1: Scales, Units and the Forces of Nature

> [!lede]
> Chapter 1: Scales, Units and the Forces of Nature

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Newton's law of gravitation
$$ F = \frac{GMm}{r^2} $$
where $F$ = force (N), $G = 6.67\times10^{-11}$ N m² kg⁻², $M, m$ = masses (kg), $r$ = separation (m).
Use it for the attraction between any two masses. Sun on Earth: $F = 3.5\times10^{22}$ N.

### Gravitational potential energy
$$ U = -\frac{GMm}{r} $$
where $U$ = potential energy (J), zero at infinite separation.
Use it in energy conservation; it becomes more negative as bodies approach.

### Coulomb's law
$$ F = \frac{q_1q_2}{4\pi\varepsilon_0r^2} $$
where $q_1, q_2$ = charges (C), $1/4\pi\varepsilon_0 = 8.99\times10^9$ N m² C⁻².
Use it for forces between charges; positive means repulsive. Proton–electron at $5.3\times10^{-11}$ m: $8.2\times10^{-8}$ N.

### Ratio of electric to gravitational force between protons
$$ \frac{F_e}{F_g} = \frac{e^2}{4\pi\varepsilon_0Gm_p^2} $$
where $e$ = proton charge, $m_p$ = proton mass.
Use it to compare the forces; the distance cancels. Value $1.2\times10^{36}$.

### Uncertainty principle
$$ \Delta x\,\Delta p \ge \frac{\hbar}{2} $$
where $\Delta x$ = position spread (m), $\Delta p$ = momentum spread (kg m s⁻¹), $\hbar = 1.05\times10^{-34}$ J s.
Use it to estimate confinement momenta. An electron in $10^{-10}$ m has $\Delta p \gtrsim 5\times10^{-25}$ kg m s⁻¹.

### Power law
$$ y = Cx^a \iff \log y = a\log x + \log C $$
where $a$ = power (slope on a log–log plot), $C$ = constant.
Use it to read a power from a log–log graph.

### Parsec
$$ 1\ \text{pc} = \frac{1\ \text{AU}}{1''\ \text{in radians}} = 206\,265\ \text{AU} $$
where $1'' = 4.85\times10^{-6}$ rad.
Use it to convert between AU, pc and metres: 1 pc = $3.09\times10^{16}$ m.

### Uncertainty in a mean
$$ \sigma_m = \frac{\sigma}{\sqrt N} $$
where $\sigma$ = standard deviation of single readings, $N$ = number of readings.
Use it to judge how precise an average is.

### Counting (Poisson) uncertainty
$$ \Delta N = \sqrt N, \quad \frac{\Delta N}{N} = \frac{1}{\sqrt N} $$
where $N$ = number of counted events, e.g. photons.
Use it for photon counts. 10 000 photons give a 1 % uncertainty.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
