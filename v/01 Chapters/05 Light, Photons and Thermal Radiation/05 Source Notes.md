---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "source"
tags: ["oc/ch05", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> **Source** [[05 Simple Notes|Simple]] [[05 Derivations|Derivations]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Source Notes|◀ 4]] [[06 Source Notes|6 ▶]]

# 5 · Light, Photons and Thermal Radiation

> [!lede]
> The full notes for chapter 5, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 5, strip: true})
```

> [!hero] Chapter 5 · Source Notes
> Written for this site in plain words from Winn lecture 8; Norton §2.4–2.5, §5.6–5.7 and §5.10, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 5})
```

## Contents
[[#5.1 Light as a wave|5.1]] · [[#5.2 Photons|5.2]] · [[#5.3 A gas of particles|5.3]] · [[#5.4 A gas of photons|5.4]] · [[#5.5 The blackbody (Planck) spectrum|5.5]] · [[#5.6 Atoms and energy levels|5.6]] · [[#5.7 Kirchhoff's laws of spectra|5.7]] · [[#5.8 Opacity and optical depth|5.8]]

## 5.1 Light as a wave

> [!sec]- Read 5.1
> - Light is a travelling pattern of oscillating **electric and magnetic fields**, perpendicular to each other and to the direction of travel. In vacuum all such waves move at $c = 3.00\times10^8$ m s⁻¹, with $c = \nu\lambda$.
> - Visible light runs from about **0.4 μm (violet) to 0.7 μm (red)**, frequencies just under $10^{15}$ Hz. The full **electromagnetic spectrum**, from long to short wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma-ray. The boundaries are set by our detectors, not by nature.
> - Maxwell's equations show that **accelerating charges radiate**, and charges absorb radiation by being accelerated. How they accelerate (decelerating in matter, spiralling in a magnetic field) sets the radiation pattern. When huge numbers of charges collide randomly and reach a steady state, the radiation takes a universal form: thermal radiation.


## 5.2 Photons

> [!sec]- Read 5.2
> - Quantum theory says electromagnetic energy comes in lumps, **photons**, each with energy $E = h\nu = hc/\lambda$ and momentum $p = E/c = h/\lambda$, where $h = 6.63\times10^{-34}$ J s.
> - Photons have **zero mass**, always travel at $c$ in vacuum and do not collide with one another; they interact only with charged particles.
> - A useful conversion: $E(\text{eV}) = 1240/\lambda(\text{nm})$. Visible photons carry about 2–3 eV; X-ray photons keV; gamma rays MeV and above.
> - Because photons carry momentum, light exerts **radiation pressure**: a fully absorbed flux $F$ pushes with pressure $F/c$.


## 5.3 A gas of particles

> [!sec]- Read 5.3
> - An **ideal gas** of $N$ particles in volume $V$ has **number density** $n = N/V$.
> - **Temperature** measures the average random energy per particle: $\langle E\rangle = \tfrac32kT$ for a monatomic gas, with $k = 1.38\times10^{-23}$ J K⁻¹. In general each **degree of freedom** holds $\tfrac12kT$ (**equipartition**).
> - **Energy density** $u = \tfrac32nkT$; **pressure** $P = nkT$ (the **ideal gas law**). Pressure is momentum delivered to the walls per unit area per unit time.
> - Alternatively $P = \rho kT/\bar m$, where $\bar m = \mu m_H$ is the mean mass per particle and $\mu$ the **mean molecular weight** (0.5 for ionised hydrogen, about 0.6 for ionised solar material).
> - **Boltzmann factor**: the probability of a state of energy $E$ is proportional to $e^{-E/kT}$, so energies much above $kT$ are exponentially rare.
> - **Maxwell–Boltzmann distribution** of speeds: $f(v) \propto v^2e^{-mv^2/2kT}$, peaking at $v_p = \sqrt{2kT/m}$; the rms speed is $\sqrt{3kT/m}$. Air at 300 K: about 400–500 m s⁻¹.


## 5.4 A gas of photons

> [!sec]- Read 5.4
> In a closed box with absorbing walls, photons are made and destroyed by the charges in the walls until they reach equilibrium with them.
>
> | Property | Particle gas | Photon gas |
> |---|---|---|
> | Average energy | $\tfrac32kT$ | $2.7kT$ |
> | Number density | fixed by the particles present | $\propto T^3$ (photons created as $T$ rises) |
> | Energy density | $\tfrac32nkT$ | $aT^4$, with $a = 4\sigma/c$ |
> | Pressure | $nkT$ | $\tfrac13aT^4 = u/3$ |
> | Flux out of a small hole | $\propto T^{3/2}$ (at fixed $n$) | $\sigma T^4$ |
>
> - The **Stefan–Boltzmann law**: a blackbody emits a flux $F = \sigma T^4$ from each unit area, with $\sigma = 5.67\times10^{-8}$ W m⁻² K⁻⁴.
> - A spherical star of radius $R$ and surface temperature $T$ therefore has luminosity $L = 4\pi R^2\sigma T^4$.


## 5.5 The blackbody (Planck) spectrum

> [!sec]- Read 5.5
> - Radiation in **thermodynamic equilibrium** with matter has a universal spectrum depending only on temperature: the **Planck** or **blackbody** spectrum, $B_\lambda(T) = \dfrac{2hc^2}{\lambda^5}\dfrac{1}{e^{hc/\lambda kT} - 1}$.
> - Hotter bodies emit more at **every** wavelength, and the area under the curve (total flux) rises as $T^4$.
> - The peak moves to shorter wavelengths as $T$ rises: **Wien's displacement law** $\lambda_\text{max}T = 2.90\times10^{-3}$ m K. Typical photon energy is a few $kT$, so $\lambda_\text{max} \approx hc/5kT$.
> - Examples: the Sun (5800 K) peaks near 0.5 μm (green-yellow); people (310 K) at about 10 μm in the infrared; the cosmic microwave background (2.7 K) at about 1 mm; hot X-ray gas ($10^7$ K) near 0.3 nm.
> - The Sun's spectrum is close to, but not exactly, a blackbody: it is not at one temperature and its gas is not perfectly absorbing. Still, its colour and total output give its **effective temperature**.
> - **Effective temperature** $T_\text{eff}$ is defined by $L = 4\pi R^2\sigma T_\text{eff}^4$: the temperature of a blackbody of the same size and luminosity.


## 5.6 Atoms and energy levels

> [!sec]- Read 5.6
> - Electrons in atoms can only have certain energies, **energy levels**. In hydrogen $E_n = -13.6\text{ eV}/n^2$, with $n = 1$ the **ground state**.
> - An electron dropping from level $n_2$ to $n_1$ emits a photon of energy $E_{n_2} - E_{n_1}$; absorbing exactly that energy raises it again. So each element has its own set of wavelengths, a spectral **fingerprint**.
> - Hydrogen series: **Lyman** (to $n = 1$, ultraviolet; Lyman α at 121.6 nm), **Balmer** (to $n = 2$, visible; Hα at 656.3 nm, red), **Paschen** (to $n = 3$, infrared).
> - Removing the electron completely (**ionisation**) needs 13.6 eV from the ground state of hydrogen, a photon shorter than 91.2 nm.
> - Molecules also have **vibrational** and **rotational** levels, giving infrared and radio lines.


## 5.7 Kirchhoff's laws of spectra

> [!sec]- Read 5.7
> 1. A hot, dense body (solid, liquid or dense gas) gives a **continuous spectrum**.
> 2. A hot, thin gas seen against a dark background gives an **emission-line spectrum**.
> 3. A cooler, thin gas in front of a hotter continuous source gives an **absorption-line spectrum**: dark lines at the same wavelengths the gas would emit.
> - Stars show absorption lines (cooler atmosphere over hotter interior); glowing nebulae show emission lines.


## 5.8 Opacity and optical depth

> [!sec]- Read 5.8
> - As light passes through matter, its intensity falls as $I = I_0e^{-\tau}$. The **optical depth** $\tau$ counts how many photon mean free paths thick the material is.
> - $\tau \ll 1$: **optically thin**, most light passes through. $\tau \gg 1$: **optically thick**, almost none does, and we see only down to $\tau \approx 1$.
> - $\tau = \kappa\rho s = n\sigma_\text{abs}s$, where $\kappa$ is the **opacity** (cross-section per unit mass), $\rho$ the density and $s$ the path length; the **mean free path** is $\ell = 1/n\sigma_\text{abs} = 1/\kappa\rho$.
> - The **photosphere** of a star is the layer from which photons escape, around $\tau \approx 2/3$.
> - Photons in stellar interiors random-walk: after $N$ steps of length $\ell$ they have moved only $\sqrt N\ell$, so escaping a distance $R$ takes about $(R/\ell)^2$ steps. In the Sun this takes roughly $10^4$–$10^5$ years.

## Key Terms

[[05 Definitions#Electromagnetic wave|electromagnetic wave]], [[05 Definitions#Electromagnetic spectrum|electromagnetic spectrum]], [[05 Definitions#Wavelength|wavelength]], [[05 Definitions#Frequency|frequency]], [[05 Definitions#Photon|photon]], [[05 Definitions#Planck's constant|planck's constant]], [[05 Definitions#Radiation pressure|radiation pressure]], [[05 Definitions#Number density|number density]], [[05 Definitions#Temperature|temperature]], [[05 Definitions#Equipartition|equipartition]], [[05 Definitions#Ideal gas law|ideal gas law]], [[05 Definitions#Mean molecular weight|mean molecular weight]], [[05 Definitions#Boltzmann factor|boltzmann factor]], [[05 Definitions#Maxwell–Boltzmann distribution|maxwell–boltzmann distribution]], [[05 Definitions#Thermodynamic equilibrium|thermodynamic equilibrium]], [[05 Definitions#Blackbody|blackbody]], [[05 Definitions#Planck spectrum|planck spectrum]], [[05 Definitions#Stefan–Boltzmann law|stefan–boltzmann law]], [[05 Definitions#Wien's displacement law|wien's displacement law]], [[05 Definitions#Effective temperature|effective temperature]], [[05 Definitions#Energy level|energy level]], [[05 Definitions#Ground state|ground state]], [[05 Definitions#Ionisation|ionisation]], [[05 Definitions#Lyman series|lyman series]], [[05 Definitions#Balmer series|balmer series]], [[05 Definitions#Continuous spectrum|continuous spectrum]], [[05 Definitions#Emission-line spectrum|emission-line spectrum]], [[05 Definitions#Absorption-line spectrum|absorption-line spectrum]], [[05 Definitions#Kirchhoff's laws|kirchhoff's laws]], [[05 Definitions#Optical depth|optical depth]], [[05 Definitions#Optically thin|optically thin]], [[05 Definitions#Optically thick|optically thick]], [[05 Definitions#Opacity|opacity]], [[05 Definitions#Mean free path|mean free path]], [[05 Definitions#Photosphere|photosphere]]

## Summary

Light is an electromagnetic wave made of photons with $E = h\nu$; gases and photon gases in equilibrium share energy of order $kT$, so a hot body emits a blackbody spectrum with total flux $\sigma T^4$ and peak at $\lambda_\text{max} = b/T$, while atoms absorb and emit at sharp wavelengths set by their energy levels.

---
Worked problems are in [[05 Practice Questions]] and the chapter paper is [[05 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 5})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
