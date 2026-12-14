---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 8
page: "simple"
tags: ["oc/ch08", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] **Simple** [[08 Derivations|Derivations]] [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Simple Notes|◀ 7]] [[09 Simple Notes|9 ▶]]

# 8 · Optical Telescopes and Detectors (simple)

> [!lede]
> Short notes for chapter 8: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 8, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 8})
```

> [!oneline] In one sentence
> Big telescopes collect more photons ($S/N = \sqrt N$), resolve finer detail ($1.22\lambda/D$) if they beat the 1″ seeing, and feed spectrographs ($R = \lambda/\Delta\lambda$) and fast cameras.

## Purpose (8.1)
- Light, direction, wavelength, time and polarisation, not magnification.

## Collecting light (8.2)
- [[08 Definitions#Light-gathering power|Light-gathering power]] $(D_o/D_p)^2$; gain $5\log(D_o/D_p)$ magnitudes.
- Mirrors beat lenses: no chromatic aberration.

## Poisson noise (8.3)
- $\sigma = \sqrt N$, so $S/N = \sqrt N$, or $N/\sqrt{N + N_\text{sky}}$.

## Resolution (8.4)
- [[08 Definitions#Rayleigh criterion|Rayleigh]] $1.22\lambda/D$; [[08 Definitions#Seeing|seeing]] ≈ 1″; fixes: space or [[08 Definitions#Adaptive optics|adaptive optics]].

## Optics (8.5)
- $M = f_o/f_e$; field $D/f_o$; plate scale $206265/f_o$.

## Spectroscopy (8.6)
- Grating $d\sin\theta = n\lambda$; $R = \lambda/\Delta\lambda$; velocity precision $c/R$.

## Timing and magnitudes (8.7–8.8)
- Exposure from μs to hours; $m = -2.5\log(F/F_\text{Vega})$.

> [!why] Why it matters
> Every number in astrophysics comes from counting photons, and the noise and resolution limits here set what we can measure.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 8})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
