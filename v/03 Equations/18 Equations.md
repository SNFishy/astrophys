---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 18
page: "eqns"
tags: ["oc/ch18", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Derivations|Derivations]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] **Eqns** [[17 Equations|◀ 17]] [[19 Equations|19 ▶]]

# 18 · Equations

> [!hero] Chapter 18: Synchrotron Radiation and Compton Scattering

> [!lede]
> Chapter 18: Synchrotron Radiation and Compton Scattering

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Gyrofrequency
$$ \nu_g = \frac{qB}{2\pi\gamma m} $$
where $B$ = field, $\gamma$ = Lorentz factor.
Use it for cyclotron lines. Slow electron: 28 GHz per tesla.

### Synchrotron loss rate (pitch-angle averaged)
$$ -\frac{dE}{dt} = \frac43\sigma_Tc\,\frac{B^2}{2\mu_0}\gamma^2 = 1.06\times10^{-14}B^2\gamma^2\ \text{W} $$
where $B$ in tesla.
Use it for electron energy losses. $B = 1$ nT, $\gamma = 10^4$: $1.06\times10^{-24}$ W.

### Synchrotron lifetime
$$ \tau = \frac{\gamma m_ec^2}{1.06\times10^{-14}B^2\gamma^2} \approx \frac{7.7}{B^2\gamma}\ \text{s} $$
where $B$ in tesla.
Use it for source ages. $B = 1$ nT, $\gamma = 10^4$: $2.4\times10^7$ yr.

### Critical frequency
$$ \nu_c = \tfrac32\gamma^2\nu_g\sin\alpha = 4.2\times10^{10}\gamma^2B\sin\alpha\ \text{Hz} $$
where $\nu_g = eB/2\pi m_e$.
Use it to find which electrons radiate at a frequency. 1 GHz in 1 nT: $\gamma \approx 5000$.

### Synchrotron spectral index
$$ S_\nu \propto \nu^{-\alpha}, \qquad \alpha = \frac{p-1}{2} $$
where $p$ = electron power-law index.
Use it to link radio spectra to electrons. $p = 2.5$: $\alpha = 0.75$.

### Faraday rotation
$$ \Delta\chi = \text{RM}\,\lambda^2, \qquad \text{RM} = 2.6\times10^{-13}\int n_eB_\parallel\,dl $$
where $n_e$ in m⁻³, $B$ in T, $l$ in m.
Use it for magnetic fields along the line of sight. Doubling $\lambda$ quadruples the rotation.

### Brightness temperature
$$ T_b = \frac{c^2I_\nu}{2k\nu^2} $$
where $I_\nu$ = specific intensity.
Use it to test for beaming. Above about $10^{12}$ K implies relativistic motion.

### Thomson cross-section
$$ \sigma_T = \frac{8\pi}{3}r_e^2 = 6.65\times10^{-29}\ \text{m}^2 $$
where $r_e = 2.82\times10^{-15}$ m.
Use it for electron scattering. Independent of frequency.

### Compton shift
$$ \Delta\lambda = \frac{h}{m_ec}(1 - \cos\theta) $$
where $h/m_ec = 2.43\times10^{-12}$ m.
Use it for photon recoil. Back-scatter: $\Delta\lambda = 4.86\times10^{-12}$ m.

### Inverse Compton loss rate
$$ -\frac{dE}{dt} = \frac43\sigma_Tc\,u_\text{rad}\gamma^2 $$
where $u_\text{rad}$ = radiation energy density.
Use it for losses on the CMB. Ratio to synchrotron: $u_\text{rad}/u_\text{mag}$.

### Inverse Compton energy boost
$$ \langle\varepsilon_1\rangle = \tfrac43\gamma^2\varepsilon_0 $$
where $\varepsilon_0$ = initial photon energy.
Use it for scattered photon energies. $\gamma = 1000$ on CMB: about 0.8 keV.

### Sunyaev–Zeldovich decrement
$$ \frac{\Delta T}{T} = -2y, \qquad y = \int\frac{kT_e}{m_ec^2}n_e\sigma_T\,dl $$
where $T_e$ = gas temperature.
Use it for cluster CMB shadows. $y = 10^{-4}$: $\Delta T \approx -0.5$ mK.

### Cherenkov angle
$$ \cos\theta = \frac{1}{n\beta} $$
where $n$ = refractive index, $\beta = v/c$.
Use it for Cherenkov detectors. Only if $\beta > 1/n$.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
