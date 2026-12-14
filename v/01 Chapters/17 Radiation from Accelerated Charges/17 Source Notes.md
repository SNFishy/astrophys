---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "source"
tags: ["oc/ch17", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> **Source** [[17 Simple Notes|Simple]] [[17 Derivations|Derivations]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Source Notes|◀ 16]] [[18 Source Notes|18 ▶]]

# 17 · Radiation from Accelerated Charges

> [!lede]
> The full notes for chapter 17, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 17, strip: true})
```

> [!hero] Chapter 17 · Source Notes
> Written for this site in plain words from Longair chapters 5 and 6, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 17, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 17})
```

## Contents
[[#17.1 Why accelerated charges radiate|17.1]] · [[#17.2 Ionisation losses|17.2]] · [[#17.3 Bremsstrahlung|17.3]] · [[#17.4 Thermal bremsstrahlung|17.4]] · [[#17.5 Free–free absorption and radiative transfer|17.5]] · [[#17.6 Relativistic bremsstrahlung and showers|17.6]]

## 17.1 Why accelerated charges radiate

> [!sec]- Read 17.1
> - A stationary charge has a radial electric field; a uniformly moving charge has a field that is just carried along. When a charge is **accelerated**, the news of the change spreads outwards at $c$, producing a **kink** in the field lines: a transverse electric field that travels away as radiation.
> - From the geometry of the kink, the radiation field at distance $r$ and angle $\theta$ to the acceleration is
>   $E_\theta = \dfrac{qa\sin\theta}{4\pi\varepsilon_0c^2r}$.
>   It falls as $1/r$ (not $1/r^2$), so energy flows to infinity.
> - Energy flux (Poynting vector) $S = E_\theta^2/\mu_0c \propto \sin^2\theta/r^2$: a **dipole pattern**, zero along the acceleration and maximum perpendicular to it. The radiation is **polarised** with $E$ in the plane containing the acceleration.
> - Integrating over a sphere gives **Larmor's formula**:
>   $P = \dfrac{q^2a^2}{6\pi\varepsilon_0c^3}$.
> - Radiation depends on **acceleration**, not velocity. Light particles (electrons) are accelerated far more than protons by the same force, so electrons do almost all the radiating.
> - For relativistic particles, the power is boosted strongly (by $\gamma^4$ for acceleration perpendicular to velocity) and the radiation is **beamed** forward into a cone of half-angle about $1/\gamma$.
> - The radiation spectrum reflects the time profile of the acceleration: a brief pulse of duration $\tau$ gives radiation up to frequencies of about $1/\tau$.


## 17.2 Ionisation losses

> [!sec]- Read 17.2
> - A fast charged particle (charge $ze$, speed $v$) passing an electron at **collision parameter** $b$ gives it a sideways momentum impulse
>   $\Delta p = \dfrac{ze^2}{2\pi\varepsilon_0bv}$
>   (the force acts for a time about $2b/v$). The particle itself is hardly deflected; in a head-on collision it loses at most a fraction $4m_e/M$ of its energy.
> - Energy given to the electron: $\Delta p^2/2m_e$. Summing over electrons in cylindrical shells $2\pi b\,db\,dx$:
>   $-\dfrac{dE}{dx} = \dfrac{z^2e^4n_e}{4\pi\varepsilon_0^2m_ev^2}\ln\dfrac{b_\text{max}}{b_\text{min}}$.
> - Close encounters give big kicks ($\propto b^{-2}$) but distant ones are more numerous ($\propto b$), so only a **logarithm** of the range of $b$ survives (the **Coulomb logarithm**). The full relativistic result is the **Bethe–Bloch formula**.
> - Key features: loss $\propto z^2$ (highly charged nuclei ionise strongly), $\propto 1/v^2$ (slow particles lose energy fastest, giving the **Bragg peak** at the end of a track), proportional to the electron density, and **independent of the particle's mass** at a given speed.
> - Relativistic particles approach a **minimum ionisation** rate of about 0.2 MeV per kg m⁻² (2 MeV per g cm⁻²) of matter.
> - Ionisation tracks in emulsions, plastics and meteorites reveal the charges and energies of cosmic rays.
> - A gravitational analogue is **dynamical friction**: a massive body moving through a sea of stars is slowed by the wake it pulls behind it, with a similar logarithm.


## 17.3 Bremsstrahlung

> [!sec]- Read 17.3
> - **Bremsstrahlung** ("braking radiation", or **free–free emission**) is emitted when an electron is accelerated by the electric field of an ion.
> - For one encounter at collision parameter $b$ the electron feels an acceleration $\sim Ze^2/4\pi\varepsilon_0m_eb^2$ for a time $\sim 2b/v$. By Larmor's formula the energy radiated is spread roughly evenly up to a frequency $\sim v/2b$, so the spectrum is **flat** at low frequencies.
> - Summing over $b$ again gives a logarithm, absorbed into the **Gaunt factor** $g$ (of order 1).
> - Because acceleration $\propto 1/m$, electron–ion bremsstrahlung dominates; ion–ion collisions radiate negligibly.


## 17.4 Thermal bremsstrahlung

> [!sec]- Read 17.4
> - In a hot ionised gas (a **plasma**) with Maxwellian electrons at temperature $T$, averaging over speeds gives the spectral emissivity
>   $\kappa_\nu = 6.8\times10^{-51}Z^2T^{-1/2}n_en_ig\,e^{-h\nu/kT}$ W m⁻³ Hz⁻¹ (densities in m⁻³).
> - The spectrum is roughly **flat** up to $h\nu \approx kT$ and then **cuts off exponentially**, reflecting the few electrons in the Maxwellian tail. Measuring the cut-off gives the temperature.
> - Total power per unit volume:
>   $\varepsilon_\text{ff} = 1.4\times10^{-40}Z^2T^{1/2}n_en_i\bar g$ W m⁻³, with $\bar g \approx 1.2$.
> - Emission $\propto n^2$: denser gas radiates much more efficiently. It $\propto T^{1/2}$: hotter gas radiates only slightly faster.
> - Useful conversion: $kT = 1$ keV corresponds to $T = 1.16\times10^7$ K.
> - **Example**: the Perseus cluster of galaxies emits X-rays with $kT = 6.5$ keV, $T = 7.5\times10^7$ K. Lines of almost fully ionised iron at 6.7 and 7.9 keV confirm the high temperature. The X-ray luminosity gives the gas mass, and the temperature gives the cluster's total mass (Chapter 22).
> - **Cooling time**: thermal energy density $\tfrac32(n_e + n_i)kT$ divided by $\varepsilon_\text{ff}$. For cluster gas with $n_e \approx 10^3$ m⁻³ and $T = 10^8$ K this is about $10^{11}$ years, longer than the age of the Universe, so the gas stays hot. In dense cluster cores the cooling time can be much shorter (**cooling flows**), although heating by central active galaxies limits the cooling.


## 17.5 Free–free absorption and radiative transfer

> [!sec]- Read 17.5
> - The **equation of radiative transfer**: $\dfrac{dI_\nu}{dx} = -\chi_\nu I_\nu + \dfrac{\kappa_\nu}{4\pi}$, where $\chi_\nu$ is the absorption coefficient.
> - In thermal equilibrium the intensity is the Planck function and emission balances absorption (**detailed balance**, Kirchhoff's law): $\chi_\nu B_\nu(T) = \kappa_\nu/4\pi$. So any emitter is also an absorber at the same frequencies.
> - For bremsstrahlung, at low frequencies $\chi_\nu \propto n_en_iT^{-3/2}\nu^{-2}$: absorption is strongest at low radio frequencies.
> - Hence a compact **H II region** (ionised hydrogen around hot stars) is optically thick at low frequencies, with $I_\nu \propto \nu^2$ (the Rayleigh–Jeans part of a blackbody), and optically thin at high frequencies, with a flat spectrum. The turnover frequency measures the density.
> - The same balance relates the **Einstein coefficients** for spontaneous emission, stimulated emission and absorption.


## 17.6 Relativistic bremsstrahlung and showers

> [!sec]- Read 17.6
> - An ultra-relativistic electron in matter loses energy by bremsstrahlung at a rate proportional to its energy: $-dE/dx = E/X_0$, where $X_0$ is the **radiation length** (about 370 kg m⁻² in air, roughly 300 m at sea-level density).
> - Energetic photons then make electron–positron pairs, which radiate again: an **electromagnetic shower**, the basis of air-shower and calorimeter detectors.

## Key Terms

[[17 Definitions#Larmor formula|larmor formula]], [[17 Definitions#Radiation field|radiation field]], [[17 Definitions#Dipole radiation pattern|dipole radiation pattern]], [[17 Definitions#Poynting vector|poynting vector]], [[17 Definitions#Relativistic beaming|relativistic beaming]], [[17 Definitions#Lorentz factor|lorentz factor]], [[17 Definitions#Ionisation loss|ionisation loss]], [[17 Definitions#Collision parameter|collision parameter]], [[17 Definitions#Coulomb logarithm|coulomb logarithm]], [[17 Definitions#Bethe–Bloch formula|bethe–bloch formula]], [[17 Definitions#Bragg peak|bragg peak]], [[17 Definitions#Minimum ionisation|minimum ionisation]], [[17 Definitions#Dynamical friction|dynamical friction]], [[17 Definitions#Bremsstrahlung|bremsstrahlung]], [[17 Definitions#Free–free emission|free–free emission]], [[17 Definitions#Gaunt factor|gaunt factor]], [[17 Definitions#Plasma|plasma]], [[17 Definitions#Thermal bremsstrahlung|thermal bremsstrahlung]], [[17 Definitions#Spectral emissivity|spectral emissivity]], [[17 Definitions#Exponential cut-off|exponential cut-off]], [[17 Definitions#Cooling time|cooling time]], [[17 Definitions#Cooling flow|cooling flow]], [[17 Definitions#Intracluster medium|intracluster medium]], [[17 Definitions#Equation of radiative transfer|equation of radiative transfer]], [[17 Definitions#Absorption coefficient|absorption coefficient]], [[17 Definitions#Detailed balance|detailed balance]], [[17 Definitions#Free–free absorption|free–free absorption]], [[17 Definitions#H II region|h ii region]], [[17 Definitions#Einstein coefficients|einstein coefficients]], [[17 Definitions#Radiation length|radiation length]], [[17 Definitions#Electromagnetic shower|electromagnetic shower]]

## Summary

Every accelerated charge radiates, with power given by Larmor's formula $P = q^2a^2/6\pi\varepsilon_0c^3$ in a $\sin^2\theta$ dipole pattern; fast charged particles lose energy by ionising atoms at a rate $\propto z^2/v^2$, and electrons deflected by ions emit bremsstrahlung, whose thermal form ($\propto n_en_iT^{1/2}$, flat spectrum cut off at $h\nu \approx kT$) is how we see $10^7$–$10^8$ K gas in galaxy clusters.

---
Worked problems are in [[17 Practice Questions]] and the chapter paper is [[17 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 17})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 17, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
