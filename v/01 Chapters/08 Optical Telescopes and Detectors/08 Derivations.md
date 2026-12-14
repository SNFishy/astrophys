---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 8
page: "derivations"
tags: ["oc/ch08", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] [[08 Simple Notes|Simple]] **Derivations** [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Derivations|◀ 7]] [[09 Derivations|9 ▶]]

# 8 · Derivations

> [!lede]
> Every derivation in chapter 8, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 8, strip: true})
```

## Signal-to-noise from Poisson statistics

> [!given] Start
> A detector receives on average $N$ photons from a star and $N_\text{sky}$ from the background.

1. Photon counts are Poisson distributed, with variance equal to the mean.
2. Variances of independent sources add: total variance $N + N_\text{sky}$.
3. Noise is the standard deviation: $\sqrt{N + N_\text{sky}}$.
4. Signal is $N$ (sky subtracted), so $S/N = N/\sqrt{N + N_\text{sky}}$.
5. With no sky: $S/N = \sqrt N$; since $N \propto D^2t$, $S/N \propto D\sqrt t$.

> [!result] Result
> $\dfrac{S}{N} = \dfrac{N}{\sqrt{N + N_\text{sky}}}$

## Plate scale of a telescope

> [!given] Start
> A telescope of focal length $f_o$ forms an image of the sky in its focal plane.

1. A ray arriving at angle $\theta$ to the axis lands at distance $x = f_o\tan\theta$ from the centre.
2. For small angles, $x = f_o\theta$ with $\theta$ in radians.
3. So $\theta/x = 1/f_o$ radians per unit length.
4. Convert: 1 rad = 206 265″, so $I = 206\,265/f_o$ arcsec per unit length.

> [!result] Result
> $I = 206\,265''/f_o$

## Velocity precision from resolving power

> [!given] Start
> A spectrograph resolves wavelength differences $\Delta\lambda$ at wavelength $\lambda$.

1. Resolving power $R = \lambda/\Delta\lambda$.
2. Doppler shift: $\Delta\lambda/\lambda = v/c$.
3. The smallest resolvable shift corresponds to $\Delta\lambda/\lambda = 1/R$.
4. So $\Delta v = c/R$; $R = 10^5$ gives 3 km s⁻¹ (better with many lines and high S/N).

> [!result] Result
> $\Delta v \approx c/R$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
