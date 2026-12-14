---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 9
page: "eqns"
tags: ["oc/ch09", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] [[09 Simple Notes|Simple]] [[09 Derivations|Derivations]] [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] **Eqns** [[08 Equations|◀ 8]] [[10 Equations|10 ▶]]

# 9 · Equations

> [!hero] Chapter 9: Telescopes Across the Spectrum

> [!lede]
> Chapter 9: Telescopes Across the Spectrum

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Wien's law as a waveband guide
$$ \lambda_\text{max}T \approx 3\times10^6\text{ nm K}, \qquad \nu_\text{max} \approx 6\times10^{10}\,(T/\text{K})\text{ Hz} $$
where $T$ = blackbody temperature.
Use it to match a waveband to a temperature. $10^7$ K gas peaks at 0.3 nm (X-rays).

### Photon energy in X-ray units
$$ E(\text{keV}) = \frac{1.24}{\lambda(\text{nm})} $$
where $\lambda$ = wavelength in nm.
Use it to convert X-ray wavelengths. 0.124 nm: 10 keV.

### Optimal pinhole size
$$ D \sim \sqrt{\lambda F} $$
where $F$ = pinhole-to-screen distance.
Use it to balance geometric and diffraction blur. 500 nm, 1 m: 0.7 mm.

### Diffraction limit of a single dish
$$ \theta \approx 1.22\,\frac{\lambda}{D} $$
where $D$ = dish diameter.
Use it for radio dish resolution. 100 m at 21 cm: about 9′.

### Interferometer resolution
$$ \theta \sim \frac{\lambda}{B} $$
where $B$ = longest baseline.
Use it for arrays. VLA, 36 km at 21 cm: about 1″.

### Path difference for an interferometer pair
$$ \Delta\ell = B\sin\Delta\theta \approx B\,\Delta\theta $$
where $\Delta\theta$ = source angle from the perpendicular to the baseline.
Use it for fringe spacing. Cancellation when $B\Delta\theta = \lambda/2$.

### Mirror surface accuracy
$$ \delta \lesssim \frac{\lambda}{10} $$
where $\delta$ = allowed surface error.
Use it to see why radio dishes are easy. 21 cm: 2 cm accuracy.

### Dust extinction scaling
$$ I = I_0e^{-\alpha r}, \qquad \alpha \propto \lambda^{-1} $$
where $\alpha$ = extinction coefficient, $r$ = path length.
Use it to see why infrared penetrates dust. 2 μm suffers about a quarter of the 0.5 μm extinction coefficient.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
