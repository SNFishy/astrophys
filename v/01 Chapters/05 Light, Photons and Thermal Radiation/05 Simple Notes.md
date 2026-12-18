---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "simple"
tags: ["oc/ch05", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] **Simple** [[05 Derivations|Derivations]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Simple Notes|◀ 4]] [[06 Simple Notes|6 ▶]]

# 5 · Light, Photons and Thermal Radiation (simple)

> [!lede]
> Short notes for chapter 5: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 5, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 5})
```

> [!oneline] In one sentence
> Light is photons with $E = h\nu$; thermal emitters follow Planck's curve, with total flux $\sigma T^4$ and peak $\lambda_\text{max} = 2.9\times10^{-3}/T$; atoms make sharp lines; and dust or gas dims light as $e^{-\tau}$.

## Light and photons (5.1–5.2)
- $c = \nu\lambda$; [[05 Definitions#Photon|photon]] $E = h\nu = hc/\lambda$, $p = E/c$.
- Accelerating charges radiate; [[05 Definitions#Radiation pressure|radiation pressure]] $F/c$.

**In plain words.** Light is an electromagnetic wave: oscillating electric and magnetic fields travelling at $c = 3\times10^8$ m s⁻¹. Wavelength and frequency are linked by $c = \nu\lambda$, so long wavelengths mean low frequencies. The whole spectrum, from radio to gamma rays, is the same thing at different wavelengths.

Light is made whenever charges accelerate, and it carries both energy and momentum. That momentum means light pushes on things (radiation pressure), which matters inside massive stars and for dust in space.

**In plain words.** Light also comes in packets called photons. Each photon has energy $E = h\nu = hc/\lambda$, so blue photons carry more energy than red ones, and X-ray photons far more still. A useful shortcut is $E(\text{eV}) \approx 1240/\lambda(\text{nm})$: visible light is a few eV.

Counting photons is how detectors work, and photon energies decide which atoms they can excite or ionise. Whether you think of light as a wave or as photons depends on the problem.

> [!why] Why it matters
> Converts between wavelength, frequency and energy in every chapter.

## Gas of particles (5.3)
- $\langle E\rangle = \tfrac32kT$; $P = nkT$; [[05 Definitions#Boltzmann factor|Boltzmann factor]] $e^{-E/kT}$.

**In plain words.** A gas is a crowd of particles moving randomly. Temperature measures their average kinetic energy: $\langle E\rangle = \tfrac32kT$. Their collisions with walls produce pressure, $P = nkT$, the ideal gas law written per particle.

The Boltzmann factor $e^{-E/kT}$ tells you how likely a particle is to have an energy $E$ that is high compared with $kT$. It falls off very steeply, which explains why fusion, ionisation and many other processes switch on sharply above a certain temperature.

> [!why] Why it matters
> Pressure balance inside stars uses the ideal gas law.

## Gas of photons (5.4)
- $n \propto T^3$, $u = aT^4$, $P = u/3$, flux $\sigma T^4$.
- [[05 Definitions#Stefan–Boltzmann law|Stefan–Boltzmann]] $L = 4\pi R^2\sigma T^4$.

**In plain words.** Hot objects are filled with light as well as matter, and this "photon gas" behaves like a gas too. Its energy density is $u = aT^4$, its pressure is $u/3$, and the number of photons per cubic metre rises as $T^3$.

The power escaping from each square metre of a hot surface is $\sigma T^4$ (the Stefan–Boltzmann law). For a star, $L = 4\pi R^2\sigma T^4$. This is probably the most used equation in the course: a star twice as hot gives out 16 times the power per square metre.

> [!why] Why it matters
> The single most used equation for stars.

## Blackbody spectrum (5.5)
- [[05 Definitions#Wien's displacement law|Wien]] $\lambda_\text{max}T = 2.9\times10^{-3}$ m K.
- [[05 Definitions#Effective temperature|Effective temperature]] defined by $L = 4\pi R^2\sigma T_\text{eff}^4$.

**In plain words.** A blackbody is an ideal object that absorbs all light and re-emits a spectrum set only by its temperature: the Planck curve. Hotter bodies emit more at every wavelength, and their peak moves to shorter wavelengths, as given by Wien's law $\lambda_{max}T = 2.9\times10^{-3}$ m K.

The Sun peaks near 500 nm (green-yellow), you peak in the infrared at about 10 μm, and the CMB peaks in microwaves. Stars are close to blackbodies, so their colour gives their temperature. The "effective temperature" is the blackbody temperature that would give the star's real luminosity and radius.

> [!why] Why it matters
> Colour gives temperature.

## Atoms and spectra (5.6–5.7)
- Hydrogen $E_n = -13.6/n^2$ eV; Lyman, Balmer, Paschen series.
- [[05 Definitions#Kirchhoff's laws|Kirchhoff]]: continuous, emission, absorption.

**In plain words.** Electrons in atoms can only have certain energies, like rungs on a ladder. For hydrogen the levels are $E_n = -13.6/n^2$ eV. When an electron drops down a rung, it emits a photon with exactly the energy difference; to go up, it must absorb exactly that energy.

Because every element has its own ladder, every element has its own fingerprint of spectral lines. Jumps to level 1 give the Lyman series (ultraviolet), to level 2 the Balmer series (visible, including red Hα), and to level 3 the Paschen series (infrared).

**In plain words.** Kirchhoff summed up the three kinds of spectrum. A hot, dense, opaque object gives a continuous spectrum. A hot, thin gas on its own gives bright emission lines. A cooler thin gas in front of a hotter continuous source gives dark absorption lines at the same wavelengths it would emit.

Stars show absorption lines because their cooler outer layers sit in front of hotter layers. Glowing nebulae show emission lines. Recognising which case you are looking at tells you the physical set-up.

> [!why] Why it matters
> Lines reveal composition, temperature and motion.

## Optical depth (5.8)
- $I = I_0e^{-\tau}$; [[05 Definitions#Optically thick|thick]] vs [[05 Definitions#Optically thin|thin]]; random walk $(R/\ell)^2$ steps.

**In plain words.** Optical depth $\tau$ measures how opaque a layer of material is. A beam passing through it is dimmed as $I = I_0e^{-\tau}$. With $\tau$ much less than 1 the layer is see-through; with $\tau$ much greater than 1 it is opaque, and you only see down to about $\tau = 1$.

Inside a star, photons travel only a tiny distance before being absorbed and re-emitted in a random direction. They escape by a random walk, taking roughly $(R/\ell)^2$ steps, which is why light takes thousands of years to leave the Sun.

> [!why] Why it matters
> Explains photospheres and why sunlight is old.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 5})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
