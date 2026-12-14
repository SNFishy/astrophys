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

## Atmosphere (9.2)
- [[09 Definitions#Atmospheric window|Windows]]: optical and radio; UV (ozone), X, γ need space; IR blocked by water vapour.

## Imaging (9.3)
- Pinhole best $D \sim \sqrt{\lambda F}$; [[09 Definitions#Coded-aperture mask|coded masks]] for γ.
- Paraboloid: coma off-axis; secondary mirrors reduce aberrations; surface to $\lambda/10$.

## Radio and interferometry (9.4–9.5)
- Huge dishes (FAST 500 m) but poor resolution.
- [[09 Definitions#Interferometry|Interferometry]]: $\theta \sim \lambda/B$; VLA 36 km; VLBI mas.

## IR, X-ray, gamma (9.6–9.8)
- IR sees through dust, needs cooling.
- X-ray: [[09 Definitions#Grazing incidence|grazing incidence]], nested Wolter mirrors, Chandra.
- Gamma: pair production, Cherenkov air showers.

## Beyond light (9.9)
- Cosmic rays, neutrinos, gravitational waves.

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
