---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "simple"
tags: ["oc/ch17", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] **Simple** [[17 Derivations|Derivations]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Simple Notes|◀ 16]] [[18 Simple Notes|18 ▶]]

# 17 · Radiation from Accelerated Charges (simple)

> [!lede]
> Short notes for chapter 17: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 17, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 17, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 17})
```

> [!oneline] In one sentence
> Accelerated charges radiate $P = q^2a^2/6\pi\varepsilon_0c^3$ in a $\sin^2\theta$ pattern; fast particles ionise at $\propto z^2/v^2$; electrons braking on ions give bremsstrahlung, thermal form $1.4\times10^{-40}Z^2T^{1/2}n_en_i\bar g$ W m⁻³ with a cut-off at $h\nu \approx kT$.

## Larmor radiation (17.1)
- [[17 Definitions#Larmor formula|Larmor formula]]; dipole pattern; depends on acceleration; electrons dominate.

**In plain words.** A charge moving at constant velocity carries its electric field along with it and sends no energy away. Shake the charge, though, and the field lines get a kink that travels outward at the speed of light. That kink is the electromagnetic wave, and it carries energy.

The Larmor formula says the power grows as the square of the acceleration and of the charge. Light particles like electrons are shaken far more easily than protons, so electrons do almost all the radiating in astrophysics.

## Ionisation losses (17.2)
- $\Delta p = ze^2/2\pi\varepsilon_0bv$; $dE/dx \propto z^2n_e/v^2\times$ [[17 Definitions#Coulomb logarithm|Coulomb logarithm]]; Bragg peak.

**In plain words.** A fast charged particle passing through matter tugs on the electrons of the atoms it passes, knocking some off. Each encounter takes a little energy, so the particle slows gradually and leaves a trail of ions.

Slow particles lose energy faster than quick ones because they spend longer near each atom. This is why a particle deposits most of its energy near the end of its path.

## Bremsstrahlung (17.3–17.4)
- Flat spectrum to $h\nu \approx kT$, exponential cut-off.
- [[17 Definitions#Thermal bremsstrahlung|Thermal]] power $\propto n^2T^{1/2}$; cluster gas at $10^8$ K cools in $\sim10^{11}$ yr.

**In plain words.** Bremsstrahlung is German for "braking radiation". When an electron swings past an ion, the ion's electric field deflects it. That deflection is an acceleration, so the electron radiates a photon.

The electron is free before and after the encounter, so this is also called free–free emission. A single fly-by produces a broad pulse, which spreads over a wide range of photon energies up to the electron's kinetic energy.

**In plain words.** In a hot gas the electrons have a thermal spread of speeds, so the bremsstrahlung from all the encounters adds into a smooth spectrum. It is nearly flat at low frequencies and cuts off exponentially once photon energies exceed about $kT$.

The cut-off tells you the gas temperature, and the brightness tells you the density squared. This is how X-ray astronomers measure the 10–100 million K gas filling galaxy clusters.

## Absorption (17.5)
- Transfer equation; detailed balance; $\chi_\nu \propto \nu^{-2}T^{-3/2}$ → H II regions opaque at low frequency.

**In plain words.** Any process that emits can also absorb. Free–free absorption is the reverse of bremsstrahlung: an electron near an ion soaks up a photon. It is strongest at low frequencies, so dense ionised gas becomes opaque to long radio waves.

Radiative transfer is the bookkeeping that tracks emission and absorption along a line of sight. Where the gas is optically thick, you see a blackbody; where it is thin, you see the emission spectrum directly.

## Showers (17.6)
- Radiation length; electromagnetic cascades.

**In plain words.** At very high energies an electron's bremsstrahlung photon can carry off most of its energy in one go. That gamma ray can then turn into an electron–positron pair near a nucleus, and each of those radiates again.

The result is a cascade, or shower, that doubles in particle number roughly every radiation length until the energy per particle runs out. Ground-based gamma-ray and cosmic-ray detectors watch these showers in the atmosphere.

> [!why] Why it matters
> Larmor's formula underlies every radiation process in this course, and bremsstrahlung is how X-ray telescopes weigh galaxy clusters.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 17})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 17, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
