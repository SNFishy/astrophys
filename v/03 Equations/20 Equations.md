---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 20
page: "eqns"
tags: ["oc/ch20", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] [[20 Derivations|Derivations]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] **Eqns** [[19 Equations|◀ 19]] [[21 Equations|21 ▶]]

# 20 · Equations

> [!hero] Chapter 20: Cosmic Rays, Plasmas and Particle Acceleration

> [!lede]
> Chapter 20: Cosmic Rays, Plasmas and Particle Acceleration

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Gyroradius
$$ r_g = \frac{p_\perp}{ZeB} \approx \frac{E}{ZecB} $$
where $E$ = energy of an ultra-relativistic particle.
Use it to see whether particles are trapped. $10^{15}$ eV proton, 0.3 nT: 0.4 pc.

### Rigidity
$$ \mathcal R = \frac{pc}{Ze} $$
where $p$ = momentum, $Ze$ = charge.
Use it to compare particles in fields. A 10 GeV proton: about 10 GV.

### Hillas criterion
$$ E_\text{max} \approx ZecBR $$
where $R$ = size of the accelerator.
Use it to test sources. 1 nT over 1 kpc: about $10^{18}$ eV for protons.

### Debye length
$$ \lambda_D = \left(\frac{\varepsilon_0kT}{n_ee^2}\right)^{1/2} = 69\left(\frac{T}{n_e}\right)^{1/2}\ \text{m} $$
where $T$ in K, $n_e$ in m⁻³.
Use it for plasma screening. ISM, $10^4$ K, $10^5$ m⁻³: 22 m.

### Plasma frequency
$$ \nu_p = \frac{1}{2\pi}\left(\frac{n_ee^2}{\varepsilon_0m_e}\right)^{1/2} = 8.98\sqrt{n_e}\ \text{Hz} $$
where $n_e$ in m⁻³.
Use it for radio cut-offs. Ionosphere, $10^{12}$ m⁻³: 9 MHz.

### Magnetic pressure
$$ P_B = \frac{B^2}{2\mu_0} $$
where $B$ = field strength.
Use it to compare with gas pressure. 0.5 nT: $10^{-13}$ Pa.

### Alfvén speed
$$ v_A = \frac{B}{\sqrt{\mu_0\rho}} $$
where $\rho$ = mass density.
Use it for magnetic waves. ISM: about 10 km s⁻¹.

### Flux conservation
$$ BR^2 = \text{constant} $$
where $R$ = size of a collapsing, conducting cloud.
Use it for field amplification. Shrinking by $10^5$ raises $B$ by $10^{10}$.

### Strong-shock compression and temperature
$$ r = \frac{\gamma + 1}{\gamma - 1} = 4, \qquad kT = \tfrac{3}{16}\mu m_pv_s^2 $$
where $v_s$ = shock speed, $\mu \approx 0.6$.
Use it for remnant temperatures. 5000 km s⁻¹: $3\times10^8$ K.

### Diffusive shock acceleration spectrum
$$ N(E) \propto E^{-p}, \qquad p = \frac{r + 2}{r - 1} $$
where $r$ = compression ratio.
Use it for source spectra. $r = 4$: $p = 2$.

### Sedov–Taylor expansion
$$ R \approx \left(\frac{Et^2}{\rho}\right)^{1/5} $$
where $E$ = explosion energy, $\rho$ = ambient density.
Use it for remnant sizes. $R \propto t^{2/5}$.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
