---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 17
page: "eqns"
tags: ["oc/ch17", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Derivations|Derivations]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] **Eqns** [[16 Equations|◀ 16]] [[18 Equations|18 ▶]]

# 17 · Equations

> [!hero] Chapter 17: Radiation from Accelerated Charges

> [!lede]
> Chapter 17: Radiation from Accelerated Charges

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Radiation field of an accelerated charge
$$ E_\theta = \frac{qa\sin\theta}{4\pi\varepsilon_0c^2r} $$
where $a$ = acceleration, $\theta$ = angle to the acceleration, $r$ = distance.
Use it for the radiation pattern. Zero along the acceleration.

### Larmor formula
$$ P = \frac{q^2a^2}{6\pi\varepsilon_0c^3} $$
where $q$ = charge, $a$ = acceleration.
Use it for radiated power of slow charges. Electron with $a = 10^{20}$ m s⁻²: $5.7\times10^{-14}$ W.

### Momentum impulse in a passing collision
$$ \Delta p = \frac{ze^2}{2\pi\varepsilon_0bv} $$
where $ze$ = charge of fast particle, $b$ = collision parameter, $v$ = speed.
Use it to derive ionisation losses. Halving $b$ doubles $\Delta p$.

### Ionisation loss rate
$$ -\frac{dE}{dx} = \frac{z^2e^4n_e}{4\pi\varepsilon_0^2m_ev^2}\ln\frac{b_\text{max}}{b_\text{min}} $$
where $n_e$ = electron density of the medium.
Use it for particle ranges. An alpha particle ($z = 2$) loses 4 times more than a proton at the same speed.

### Thermal bremsstrahlung spectral emissivity
$$ \kappa_\nu = 6.8\times10^{-51}Z^2T^{-1/2}n_en_ig\,e^{-h\nu/kT}\ \text{W m}^{-3}\,\text{Hz}^{-1} $$
where $n$ in m⁻³, $g$ = Gaunt factor.
Use it for X-ray spectra of hot gas. Flat to $h\nu \approx kT$.

### Total thermal bremsstrahlung power
$$ \varepsilon_\text{ff} = 1.4\times10^{-40}Z^2T^{1/2}n_en_i\bar g\ \text{W m}^{-3} $$
where $\bar g \approx 1.2$.
Use it for cooling rates. $n = 10^3$ m⁻³, $10^8$ K: $1.7\times10^{-30}$ W m⁻³.

### Cooling time of hot gas
$$ t_\text{cool} = \frac{\tfrac32(n_e + n_i)kT}{\varepsilon_\text{ff}} $$
where the numerator is the thermal energy density.
Use it to see whether gas can cool. Cluster gas: about $10^{11}$ yr.

### Temperature–energy conversion
$$ T = \frac{E}{k}, \qquad 1\text{ keV} \leftrightarrow 1.16\times10^7\text{ K} $$
where $E$ = characteristic energy $kT$.
Use it for X-ray temperatures. 6.5 keV: $7.5\times10^7$ K.

### Radiative transfer equation
$$ \frac{dI_\nu}{dx} = -\chi_\nu I_\nu + \frac{\kappa_\nu}{4\pi} $$
where $\chi_\nu$ = absorption coefficient, $\kappa_\nu$ = emissivity.
Use it for emitting and absorbing gas. In equilibrium $I_\nu = B_\nu(T)$.

### Free–free absorption at low frequency
$$ \chi_\nu \propto n_en_iT^{-3/2}\nu^{-2} $$
where $\nu$ = frequency.
Use it for H II region spectra. Halving $\nu$ quadruples absorption.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
