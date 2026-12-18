---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 9
page: "simple"
tags: ["oc/ch09", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] **Simple** [[09 Derivations|Derivations]] [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Simple Notes|◀ 8]] [[10 Simple Notes|10 ▶]]

# 9 · Telescopes Across the Spectrum (simple)

> [!lede]
> Short notes for chapter 9: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 9, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 9, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 9})
```

> [!oneline] In one sentence
> Different wavebands see different temperatures; only optical and radio reach the ground; radio uses huge dishes and interferometers ($\theta \sim \lambda/B$), X-rays use grazing-incidence mirrors, and gamma rays need masks or particle detectors.

## Wavebands (9.1)
- $\lambda_\text{max}T \approx 3\times10^6$ nm K: far-IR 30–100 K, optical 3000–10⁴ K, X-ray 10⁷–10⁸ K.
- [[09 Definitions#Non-thermal radiation|Non-thermal]] sources break this rule.

**In plain words.** Astronomy outside visible light grew up in separate communities. Radio astronomy came from wartime radar and electronics, X-ray and gamma-ray astronomy from particle physics and rockets, and optical astronomy from traditional observatories. Each built its own telescopes and habits.

Today the most exciting results combine them all, along with neutrinos and gravitational waves. The same object can look completely different at different wavelengths, because each band shows different physics.

## Atmosphere (9.2)
- [[09 Definitions#Atmospheric window|Windows]]: optical and radio; UV (ozone), X, γ need space; IR blocked by water vapour.

**In plain words.** Earth's atmosphere blocks most of the spectrum. Only visible light (with a bit of near-infrared) and a wide band of radio get through to the ground; these are the two "windows". Ozone blocks ultraviolet, air absorbs X-rays and gamma rays, and water vapour blocks much of the infrared.

So infrared telescopes go to high, dry mountains or into space, and X-ray and gamma-ray telescopes must fly above the atmosphere on satellites.

## Imaging (9.3)
- Pinhole best $D \sim \sqrt{\lambda F}$; [[09 Definitions#Coded-aperture mask|coded masks]] for γ.
- Paraboloid: coma off-axis; secondary mirrors reduce aberrations; surface to $\lambda/10$.

**In plain words.** The simplest image-maker is a pinhole: a small hole gives a sharp but very dim image, and a bigger hole gives a brighter but blurrier one. Mirrors and lenses escape this trade-off by bending light from a large area to a focus.

Real optics have flaws. Spherical mirrors blur because edges focus at a different point from the centre (spherical aberration); lenses spread colours (chromatic aberration); off-axis stars smear into commas. Telescope design is largely about cancelling these.

## Radio and interferometry (9.4–9.5)
- Huge dishes (FAST 500 m) but poor resolution.
- [[09 Definitions#Interferometry|Interferometry]]: $\theta \sim \lambda/B$; VLA 36 km; VLBI mas.

**In plain words.** Radio waves are long, centimetres to metres, so a radio dish must be huge to get any sharpness: resolution goes as $\lambda/D$. Even a 100 m dish has blurry vision compared with a small optical telescope.

But radio reveals things invisible in light: cold hydrogen gas through its 21 cm line, molecules in star-forming clouds, synchrotron emission from fast electrons in magnetic fields, pulsars, and the cosmic microwave background. Radio works by day and through cloud.

**In plain words.** An interferometer links several telescopes and combines their signals, so together they act like one telescope as wide as the distance between them. The resolution becomes about $\lambda/B$, where $B$ is the baseline.

With dishes spread across continents, very long baseline interferometry reaches resolutions of millionths of an arcsecond. That is how the Event Horizon Telescope imaged black-hole shadows. An interferometer matches a giant dish's sharpness, but not its light-collecting area.

## IR, X-ray, gamma (9.6–9.8)
- IR sees through dust, needs cooling.
- X-ray: [[09 Definitions#Grazing incidence|grazing incidence]], nested Wolter mirrors, Chandra.
- Gamma: pair production, Cherenkov air showers.

**In plain words.** Infrared shows cool things: dust, young stars still wrapped in their birth clouds, brown dwarfs, and very distant galaxies whose light has been stretched (redshifted) into the infrared. Infrared also passes through dust that blocks visible light, so we can see into star-forming regions and the Galactic centre.

The problem is that anything warm, including the telescope itself, glows in the infrared. So infrared telescopes are cooled, sometimes to a few kelvin, and often placed in space, like the James Webb Space Telescope.

**In plain words.** X-rays come from gas at millions of degrees and from matter falling onto black holes and neutron stars. They pass straight through or are absorbed by ordinary mirrors, so X-ray telescopes use mirrors at grazing angles, like stones skipping on water, nested inside each other.

Because the atmosphere absorbs X-rays, all X-ray telescopes are in space. They show hot gas in galaxy clusters, supernova remnants, accreting black holes and the coronae of stars.

**In plain words.** Gamma rays are the most energetic photons. They cannot be focused at all, so detectors track the electron–positron pairs that gamma rays create, working out where each photon came from.

Gamma rays reveal the most violent events: gamma-ray bursts, jets from supermassive black holes, pulsars, and cosmic rays smashing into gas. Very high-energy gamma rays can even be seen from the ground through the faint flashes they make in the atmosphere.

## Beyond light (9.9)
- Cosmic rays, neutrinos, gravitational waves.

**In plain words.** Light is not the only messenger. Neutrinos stream straight out of the Sun's core and from supernovae, carrying information photons cannot. Cosmic rays are charged particles from space. Gravitational waves come from merging black holes and neutron stars.

Combining these "multi-messenger" signals gives the fullest picture. In 2017 a neutron-star merger was seen in gravitational waves and across the whole spectrum of light at once.

> [!why] Why it matters
> Most high-energy objects (neutron stars, black holes, hot gas) are invisible optically and are known only through radio, X-ray and gamma-ray telescopes.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 9})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 9, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
