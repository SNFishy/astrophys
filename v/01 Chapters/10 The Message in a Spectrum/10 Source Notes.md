---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 10
page: "source"
tags: ["oc/ch10", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> **Source** [[10 Simple Notes|Simple]] [[10 Derivations|Derivations]] [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Source Notes|◀ 9]] [[11 Source Notes|11 ▶]]

# 10 · The Message in a Spectrum

> [!lede]
> The full notes for chapter 10, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 10, strip: true})
```

> [!hero] Chapter 10 · Source Notes
> Written for this site in plain words from Winn lecture 12; Norton §2.4, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 10, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 10})
```

## Contents
[[#10.1 Dark lines in sunlight|10.1]] · [[#10.2 Why atoms need quantum theory|10.2]] · [[#10.3 Line wavelengths|10.3]] · [[#10.4 The spectral sequence|10.4]] · [[#10.5 Why temperature controls line strength|10.5]] · [[#10.6 Line shapes and shifts|10.6]] · [[#10.7 Nebular spectra|10.7]] · [[#10.8 Optical depth and the photosphere|10.8]]

## 10.1 Dark lines in sunlight

> [!sec]- Read 10.1
> - The Sun's spectrum is a continuous rainbow crossed by dark **absorption lines** (first seen in 1802; Fraunhofer mapped hundreds). Their meaning was decoded only with quantum theory in the 1920s.
> - Strong examples: hydrogen **Hα** at 656.3 nm (red) and the sodium **D lines** at 589 nm (yellow).
> - Real stellar lines are not black; they are dips of up to about 30% below the surrounding continuum.


## 10.2 Why atoms need quantum theory

> [!sec]- Read 10.2
> - In a classical "solar-system" atom, the electron orbits the proton with total energy $E = -\eta e^2/2a$ (like $-GMm/2a$ for planets), where $\eta = 1/4\pi\varepsilon_0$.
> - An orbiting electron accelerates, so classical theory says it radiates, loses energy and spirals in, in far less than a microsecond. Atoms would not exist.
> - Planets would also spiral in by emitting gravitational waves, but for the Solar System this takes vastly longer than the age of the Universe.
> - Quantum theory: the electron is a **standing wave** trapped by the nucleus. The **Schrödinger equation** allows only a discrete set of energies, including a lowest **ground state** that cannot radiate further. That is why atoms are stable.
> - Hydrogen: $E_n = -13.6\text{ eV}/n^2$. Levels crowd together towards 0 as $n$ grows; $E = 0$ is ionisation.


## 10.3 Line wavelengths

> [!sec]- Read 10.3
> - An electron can jump up only by absorbing a photon of exactly the energy difference, and drops down by emitting one. It cannot take part of a photon's energy.
> - $\Delta E = E_{n_2} - E_{n_1}$ and $\lambda = hc/\Delta E$. Hα: $E_3 - E_2 = 13.6(\tfrac14 - \tfrac19) = 1.89$ eV, so $\lambda = 656$ nm.
> - **Rydberg formula**: $\dfrac1\lambda = R_H\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$ with $R_H = 1.097\times10^7$ m⁻¹.
> - Series: Lyman ($n_1 = 1$, UV, Lyα 121.6 nm), Balmer ($n_1 = 2$, visible: Hα 656, Hβ 486, Hγ 434, Hδ 410 nm), Paschen ($n_1 = 3$, IR).
> - Lab measurements and calculations give each element's pattern, so measured line wavelengths identify the atoms present. The atoms in a stellar atmosphere emit these photons as often as they absorb them; the lines are dark because the gas is more opaque at those wavelengths, so we see higher, cooler layers.


## 10.4 The spectral sequence

> [!sec]- Read 10.4
> - Stellar spectra fall into a single smooth sequence, the **spectral classes** **O B A F G K M** in order of decreasing temperature, each split into subclasses 0–9 (e.g. A0 to A9). The Sun is **G2**, about 5800 K.
>
> | Class | Temperature | Strongest features | Colour |
> |---|---|---|---|
> | O | 40 000 K | ionised helium | blue |
> | B | 17 000 K | neutral helium, hydrogen growing | blue-white |
> | A | 9000 K | strongest hydrogen Balmer lines | white |
> | F | 7000 K | hydrogen weaker, ionised calcium growing | yellow-white |
> | G | 5500 K | ionised calcium, iron and other metals | yellow |
> | K | 4500 K | neutral metals | orange |
> | M | 3000 K | titanium oxide (TiO) molecular bands | red |
>
> - Early astronomers thought line strengths showed composition (hot stars "had more hydrogen"). **Cecilia Payne** showed in 1925 that nearly all stars have the same composition and that the sequence is one of **temperature**.
> - Stars are about **75% hydrogen, 24% helium and 1–2% heavier elements** by mass ($X \approx 0.74$, $Y \approx 0.25$, $Z \approx 0.01$–0.02). Astronomers call all elements heavier than helium **metals**.


## 10.5 Why temperature controls line strength

> [!sec]- Read 10.5
> - A line needs atoms with electrons **in the right lower level** and **in the right ionisation state**.
> - **Boltzmann equation** (excitation): $\dfrac{N_b}{N_a} = \dfrac{g_b}{g_a}e^{-(E_b - E_a)/kT}$, where $g$ is the number of states at each level ($g_n = 2n^2$ for hydrogen).
> - For hydrogen's Balmer lines, electrons must be in $n = 2$, 10.2 eV above the ground state. At 5800 K only about 1 atom in $10^8$–$10^9$ is there; at 10 000 K it is a few in $10^5$.
> - **Saha equation** (ionisation): the ratio of ionised to neutral atoms rises very steeply with temperature and falls with electron density. Hydrogen in stellar atmospheres is mostly ionised above about 10 000 K.
> - So Balmer lines are weak in cool stars (too few excited atoms) and weak in very hot stars (hydrogen ionised), peaking around 9000–10 000 K in **A stars**.
> - Trace species with convenient levels, such as sodium, calcium and TiO, produce strong lines only at the right temperature even though they are rare.


## 10.6 Line shapes and shifts

> [!sec]- Read 10.6
> - **Equivalent width** $w$: the width of a rectangle reaching down to zero with the same area as the line. It measures total line strength in wavelength units.
> - **Doppler shift**: $\Delta\lambda/\lambda = v_r/c$ gives the line-of-sight velocity; redshift means receding.
> - **Thermal (Doppler) broadening**: random motions spread a line by $\Delta\lambda/\lambda \sim v_\text{th}/c$ with $v_\text{th} = \sqrt{2kT/m}$. Hydrogen at $10^4$ K gives about 13 km s⁻¹, about 0.03 nm at Hα. Rotation and turbulence broaden lines further.
> - **Pressure (collisional) broadening**: frequent collisions in dense gas disturb energy levels and widen lines; giant stars, with thin atmospheres, have narrower lines than dwarfs of the same temperature.
> - **Natural broadening** from the finite lifetime of excited states is usually small.
> - **Zeeman splitting** in magnetic fields splits lines into components, used to measure fields in sunspots.


## 10.7 Nebular spectra

> [!sec]- Read 10.7
> - A **nebula** is an interstellar cloud of gas and dust. The **Orion Nebula**, 400 pc away and 7–8 pc across, is a nearby star-forming region.
> - Its spectrum is dark except for bright **emission lines**. The key difference from a star is **density**, about $10^{10}$ times lower, not temperature (about 10 000 K).
> - Atoms in the nebula collide and share a temperature, and collisions (or ultraviolet photons from hot stars) excite electrons. When they drop back, the photons usually escape the nebula without being reabsorbed, so we see only the line energies.
> - At such low densities, levels that would normally be emptied by collisions can decay slowly by radiation, producing **forbidden lines** such as the green [O III] line at 500.7 nm.
> - In a star, a photon is absorbed and re-emitted countless times, levels are blurred by collisions and photons scatter off electrons, so radiation and matter reach equilibrium and the spectrum approaches a Planck curve.


## 10.8 Optical depth and the photosphere

> [!sec]- Read 10.8
> - **Mean free path** $\ell$: the average distance between interactions. Visible photons in clear air travel about 10 km; air molecules only about 0.1 μm.
> - **Optical depth** $\tau = $ distance / mean free path. **Optically thin** ($\tau \ll 1$): photons pass through. **Optically thick** ($\tau \gg 1$): opaque.
> - Looking into an opaque gas, the light we receive comes from around $\tau \approx 1$. This level defines the **photosphere**, the visible "surface" of the Sun or Jupiter.
> - The mean free path depends strongly on wavelength: at a line wavelength the gas is more opaque, so we see higher, cooler layers that emit less, which makes the line dark.
> - **Kirchhoff's laws** restated: optically thick gas gives a continuous Planck-like spectrum; optically thin gas gives emission lines; a hot opaque source behind a cooler thin layer gives absorption lines.
> - **Limb darkening**: the Sun's edge is dimmer than its centre. Near the limb our line of sight reaches $\tau \approx 1$ at a higher, cooler layer, because it enters the atmosphere at a slant. Measuring this in different colours maps how temperature rises with depth.

## Key Terms

[[10 Definitions#Absorption line|absorption line]], [[10 Definitions#Emission line|emission line]], [[10 Definitions#Fraunhofer lines|fraunhofer lines]], [[10 Definitions#Ground state|ground state]], [[10 Definitions#Excited state|excited state]], [[10 Definitions#Energy level|energy level]], [[10 Definitions#Standing wave|standing wave]], [[10 Definitions#Schrödinger equation|schrödinger equation]], [[10 Definitions#Rydberg formula|rydberg formula]], [[10 Definitions#Balmer series|balmer series]], [[10 Definitions#Spectral class|spectral class]], [[10 Definitions#Spectral subclass|spectral subclass]], [[10 Definitions#Composition by mass|composition by mass]], [[10 Definitions#Metals|metals]], [[10 Definitions#Metallicity|metallicity]], [[10 Definitions#Boltzmann equation|boltzmann equation]], [[10 Definitions#Statistical weight|statistical weight]], [[10 Definitions#Saha equation|saha equation]], [[10 Definitions#Ionisation|ionisation]], [[10 Definitions#Equivalent width|equivalent width]], [[10 Definitions#Doppler broadening|doppler broadening]], [[10 Definitions#Pressure broadening|pressure broadening]], [[10 Definitions#Natural broadening|natural broadening]], [[10 Definitions#Zeeman effect|zeeman effect]], [[10 Definitions#Nebula|nebula]], [[10 Definitions#Emission nebula|emission nebula]], [[10 Definitions#Forbidden line|forbidden line]], [[10 Definitions#Mean free path|mean free path]], [[10 Definitions#Optical depth|optical depth]], [[10 Definitions#Optically thin|optically thin]], [[10 Definitions#Optically thick|optically thick]], [[10 Definitions#Photosphere|photosphere]], [[10 Definitions#Limb darkening|limb darkening]]

## Summary

Quantised atomic energy levels make every element absorb and emit at its own wavelengths; the strength of a star's lines is set mainly by temperature (through Boltzmann excitation and Saha ionisation), giving the OBAFGKM sequence, while line shifts and widths reveal motion, temperature and pressure, and thin nebulae show emission lines because their photons escape freely.

---
Worked problems are in [[10 Practice Questions]] and the chapter paper is [[10 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 10})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 10, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
