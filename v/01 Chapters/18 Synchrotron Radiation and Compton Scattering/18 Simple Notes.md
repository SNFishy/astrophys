---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "simple"
tags: ["oc/ch18", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] **Simple** [[18 Derivations|Derivations]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Simple Notes|◀ 17]] [[19 Simple Notes|19 ▶]]

# 18 · Synchrotron Radiation and Compton Scattering (simple)

> [!lede]
> Short notes for chapter 18: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 18, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 18})
```

> [!oneline] In one sentence
> Electrons with Lorentz factor $\gamma$ in field $B$ radiate synchrotron at $1.06\times10^{-14}B^2\gamma^2$ W near $\nu_c = 4.2\times10^{10}\gamma^2B$ Hz, a power law $E^{-p}$ giving $S_\nu \propto \nu^{-(p-1)/2}$; inverse Compton boosts photons by $\gamma^2$ with $P_\text{IC}/P_\text{sync} = u_\text{rad}/u_\text{mag}$.

## Gyration (18.1)
- [[18 Definitions#Gyrofrequency|Gyrofrequency]] 28 GHz per tesla; [[18 Definitions#Cyclotron radiation|cyclotron]] line at low energy.

**In plain words.** A magnetic field pushes sideways on a moving charge, so the charge circles around the field lines while drifting along them. The result is a helix. The circling frequency depends on the field strength and the particle's mass.

Because the force is always at right angles to the motion, it changes the direction but never the speed. The magnetic field cannot add energy; it only steers.

## Synchrotron power and spectrum (18.2–18.3)
- Loss $\tfrac43\sigma_Tcu_\text{mag}\gamma^2$; lifetime $\approx 7.7/B^2\gamma$ s.
- [[18 Definitions#Critical frequency|Critical frequency]] $\propto\gamma^2B$; [[18 Definitions#Spectral index|spectral index]] $\alpha = (p-1)/2$.

**In plain words.** A charge spiralling in a magnetic field is accelerating all the time, so it radiates. For relativistic electrons this is synchrotron radiation, and its power grows with the square of the electron's energy and with the field's energy density.

That makes the most energetic electrons lose energy fastest. Their lifetimes can be short, so seeing synchrotron emission often means electrons are being freshly accelerated nearby.

**In plain words.** A relativistic electron beams its radiation into a narrow cone along its direction of motion. An observer sees a brief flash each time the cone sweeps past, and a brief flash contains a wide range of frequencies, peaking near a critical frequency that rises with energy squared.

Real sources hold electrons with a power-law spread of energies. Adding up all their spectra gives a power-law spectrum too, which is the signature of synchrotron sources in radio astronomy.

## Polarisation, absorption, energy (18.4–18.5)
- Up to 70% polarised; [[18 Definitions#Faraday rotation|Faraday rotation]] $\propto\lambda^2$.
- Self-absorbed $\nu^{5/2}$; $T_b \lesssim 10^{12}$ K; [[18 Definitions#Equipartition|equipartition]] minimum energy.

**In plain words.** Synchrotron light from an ordered magnetic field is strongly linearly polarised, up to about 70%. The polarisation direction tells you the field's orientation on the sky.

On the way to us, the light can pass through magnetised plasma, which rotates the polarisation angle by an amount proportional to wavelength squared. This Faraday rotation lets astronomers measure magnetic fields in the gas between source and observer.

**In plain words.** At low frequencies a compact synchrotron source can reabsorb its own radiation, so the spectrum turns over and falls. The frequency of the turnover depends on the source size and field strength, which gives a way to measure them.

The minimum-energy argument asks: what combination of field and particles produces the observed emission with the least total energy? The answer is roughly equal energy in each, and it gives a lower limit to the energy stored in radio sources.

## Scattering (18.6–18.8)
- [[18 Definitions#Thomson cross-section|Thomson cross-section]] $6.65\times10^{-29}$ m²; [[18 Definitions#Inverse Compton scattering|inverse Compton]] boost $\tfrac43\gamma^2$.
- SSC; [[18 Definitions#Sunyaev–Zeldovich effect|SZ effect]] $\Delta T/T = -2y$.

**In plain words.** Thomson scattering is light bouncing off a free electron with no change in energy. The electron is shaken by the wave and re-radiates in a new direction. Its cross-section is tiny but the same at all frequencies.

Compton scattering is the high-energy version, where the photon carries real momentum and gives some energy to the electron. The photon comes out with a longer wavelength, by an amount that depends on the scattering angle.

**In plain words.** Inverse Compton is the reverse: a fast electron hits a low-energy photon and boosts it to much higher energy, by a factor of about the Lorentz factor squared. Radio photons can become X-rays, and X-rays can become gamma rays.

The power lost this way has the same form as synchrotron, with the photon energy density in place of the magnetic one. The ratio of the two tells you which process cools the electrons more.

**In plain words.** When photons scatter many times in a hot electron gas, they gradually gain energy. This is Comptonisation, and it can turn a soft spectrum into a hard power law, as seen near black holes.

The Sunyaev–Zel'dovich effect is a gentle version. Microwave background photons crossing hot cluster gas get a small boost, so the CMB looks slightly dimmer at low frequencies and brighter at high ones in the direction of the cluster. Its size does not fade with distance.

## Other processes (18.9)
- Cherenkov light, pair production, 511 keV line, pion-decay gamma rays.

**In plain words.** At the highest energies, photons can do more than scatter. Two energetic photons can collide and create an electron–positron pair, which makes the Universe opaque to very high-energy gamma rays over large distances.

Cosmic-ray protons can hit gas and make pions, which decay to gamma rays. Spotting that pion signature is evidence that protons, not just electrons, are being accelerated in a source.

> [!why] Why it matters
> Almost all radio astronomy of galaxies and much of X-ray and gamma-ray astronomy is synchrotron and inverse Compton emission from relativistic electrons.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 18})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
