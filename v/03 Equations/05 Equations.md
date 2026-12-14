---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 5
page: "eqns"
tags: ["oc/ch05", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] [[05 Simple Notes|Simple]] [[05 Derivations|Derivations]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] **Eqns** [[04 Equations|◀ 4]] [[06 Equations|6 ▶]]

# 5 · Equations

> [!hero] Chapter 5: Light, Photons and Thermal Radiation

> [!lede]
> Chapter 5: Light, Photons and Thermal Radiation

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Wave equation
$$ c = \nu\lambda $$
where $c$ = speed of light, $\nu$ = frequency (Hz), $\lambda$ = wavelength (m).
Use it to convert wavelength to frequency. 21 cm: 1.42 GHz.

### Photon energy and momentum
$$ E = h\nu = \frac{hc}{\lambda}, \qquad p = \frac{E}{c} $$
where $h = 6.63\times10^{-34}$ J s.
Use it for photon energies. 500 nm: $4.0\times10^{-19}$ J = 2.5 eV.

### Ideal gas law
$$ P = nkT = \frac{\rho kT}{\mu m_H} $$
where $n$ = number density, $k$ = Boltzmann constant, $\rho$ = density, $\mu$ = mean molecular weight.
Use it for gas pressure in stars and clouds.

### Mean kinetic energy
$$ \langle E\rangle = \tfrac32kT $$
where $T$ = temperature (K).
Use it to relate temperature and particle energy. At $10^7$ K: 1.3 keV.

### Stefan–Boltzmann law
$$ L = 4\pi R^2\sigma T^4 $$
where $L$ = luminosity, $R$ = radius, $\sigma = 5.67\times10^{-8}$ W m⁻² K⁻⁴, $T$ = effective temperature.
Use it to link size, temperature and luminosity. The Sun: $3.8\times10^{26}$ W.

### Wien's displacement law
$$ \lambda_\text{max}T = 2.90\times10^{-3}\ \text{m K} $$
where $\lambda_\text{max}$ = peak wavelength.
Use it to find temperature from colour. Sun (5800 K): 500 nm.

### Radiation energy density and pressure
$$ u = aT^4, \quad P_\text{rad} = \tfrac13aT^4, \quad a = \frac{4\sigma}{c} $$
where $a = 7.57\times10^{-16}$ J m⁻³ K⁻⁴.
Use it for radiation pressure inside stars.

### Hydrogen energy levels
$$ E_n = -\frac{13.6\ \text{eV}}{n^2} $$
where $n$ = principal quantum number.
Use it for hydrogen line wavelengths. Hα ($3\to2$): 1.89 eV, 656 nm.

### Optical depth
$$ I = I_0e^{-\tau}, \qquad \tau = \kappa\rho s $$
where $\kappa$ = opacity (m² kg⁻¹), $\rho$ = density, $s$ = path length.
Use it for absorption through a medium. $\tau = 1$ transmits 37 %.

### Random walk
$$ d = \sqrt N\,\ell \quad\Rightarrow\quad N \approx \left(\frac{R}{\ell}\right)^2 $$
where $\ell$ = mean free path, $N$ = number of steps, $R$ = distance to escape.
Use it for photon escape times, $t \approx R^2/\ell c$.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
