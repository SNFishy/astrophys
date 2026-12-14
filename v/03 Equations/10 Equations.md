---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 10
page: "eqns"
tags: ["oc/ch10", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] [[10 Simple Notes|Simple]] [[10 Derivations|Derivations]] [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] **Eqns** [[09 Equations|◀ 9]] [[11 Equations|11 ▶]]

# 10 · Equations

> [!hero] Chapter 10: The Message in a Spectrum

> [!lede]
> Chapter 10: The Message in a Spectrum

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Hydrogen energy levels
$$ E_n = -\frac{13.6\text{ eV}}{n^2} $$
where $n$ = principal quantum number.
Use it for level energies and ionisation. $E_2 = -3.4$ eV.

### Rydberg formula
$$ \frac1\lambda = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \quad R_H = 1.097\times10^7\text{ m}^{-1} $$
where $n_1 < n_2$ are the lower and upper levels.
Use it for hydrogen line wavelengths. Hβ ($4\to2$): 486 nm.

### Photon energy and wavelength
$$ \lambda = \frac{hc}{\Delta E}, \qquad \lambda(\text{nm}) = \frac{1240}{\Delta E(\text{eV})} $$
where $\Delta E$ = energy difference between levels.
Use it to convert transitions to wavelengths. 1.89 eV: 656 nm.

### Boltzmann excitation equation
$$ \frac{N_b}{N_a} = \frac{g_b}{g_a}e^{-(E_b - E_a)/kT} $$
where $g$ = statistical weights, $E$ = level energies.
Use it for level populations. Hydrogen $n = 2$ at 10 000 K: about $3\times10^{-5}$.

### Doppler shift
$$ \frac{\Delta\lambda}{\lambda_0} = \frac{v_r}{c} $$
where $v_r$ = radial velocity (positive receding).
Use it for line-of-sight speeds. Hα shifted 0.22 nm: 100 km s⁻¹.

### Thermal line width
$$ \frac{\Delta\lambda}{\lambda} \approx \frac{1}{c}\sqrt{\frac{2kT}{m}} $$
where $m$ = mass of the absorbing atom.
Use it to estimate gas temperature. H at $10^4$ K: 13 km s⁻¹.

### Optical depth
$$ \tau = \frac{L}{\ell} = n\sigma L, \qquad I = I_0e^{-\tau} $$
where $L$ = path length, $\ell$ = mean free path, $n$ = number density, $\sigma$ = cross-section.
Use it to judge transparency. $\tau = 1$ marks the photosphere.

### Classical orbital energy of an electron
$$ E = -\frac{\eta e^2}{2a}, \qquad \eta = \frac{1}{4\pi\varepsilon_0} $$
where $a$ = orbit radius, $e$ = electron charge.
Use it to compare atoms with planetary orbits. Radiating lowers $E$, shrinking $a$.

### Equivalent width
$$ w = \int\left(1 - \frac{F_\lambda}{F_c}\right)d\lambda $$
where $F_\lambda$ = flux in the line, $F_c$ = continuum flux.
Use it to measure line strength. A line 0.1 nm wide and 50% deep: $w \approx 0.05$ nm.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
