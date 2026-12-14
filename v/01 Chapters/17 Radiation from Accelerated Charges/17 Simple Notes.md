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

## Ionisation losses (17.2)
- $\Delta p = ze^2/2\pi\varepsilon_0bv$; $dE/dx \propto z^2n_e/v^2\times$ [[17 Definitions#Coulomb logarithm|Coulomb logarithm]]; Bragg peak.

## Bremsstrahlung (17.3–17.4)
- Flat spectrum to $h\nu \approx kT$, exponential cut-off.
- [[17 Definitions#Thermal bremsstrahlung|Thermal]] power $\propto n^2T^{1/2}$; cluster gas at $10^8$ K cools in $\sim10^{11}$ yr.

## Absorption (17.5)
- Transfer equation; detailed balance; $\chi_\nu \propto \nu^{-2}T^{-3/2}$ → H II regions opaque at low frequency.

## Showers (17.6)
- Radiation length; electromagnetic cascades.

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
