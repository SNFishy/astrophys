---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 9
page: "derivations"
tags: ["oc/ch09", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] [[09 Simple Notes|Simple]] **Derivations** [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Derivations|◀ 8]] [[10 Derivations|10 ▶]]

# 9 · Derivations

> [!lede]
> Every derivation in chapter 9, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 9, strip: true})
```

## Optimal pinhole size

> [!given] Start
> A pinhole of diameter $D$ sits a distance $F$ from a screen.

1. Without diffraction, a distant point source makes a disc of diameter $D$ on the screen: angular blur $D/F$.
2. Diffraction spreads light through an angle of about $\lambda/D$.
3. Shrinking $D$ reduces the first blur but increases the second.
4. Best focus when they are equal: $D/F \sim \lambda/D$.

> [!result] Result
> $D \sim \sqrt{\lambda F}$

## Two-element interferometer response

> [!given] Start
> Two dishes a distance $B$ apart receive a plane wave of wavelength $\lambda$ from angle $\Delta\theta$ off the perpendicular.

1. Extra path to the farther dish: $B\sin\Delta\theta \approx B\Delta\theta$.
2. Signals add when $B\Delta\theta = n\lambda$.
3. Signals cancel when $B\Delta\theta = (n + \tfrac12)\lambda$.
4. Adjacent maximum and minimum are $\lambda/2B$ apart, so the pair resolves angles of order $\lambda/B$.

> [!result] Result
> $\theta \sim \lambda/B$

## Matching waveband to temperature

> [!given] Start
> A thermal source at temperature $T$.

1. Wien's law: $\lambda_\text{max} = 2.9\times10^{-3}\text{ m K}/T$.
2. In nanometres: $\lambda_\text{max} \approx 3\times10^6/T$ nm.
3. $T = 50$ K: 60 μm (far-IR); $T = 5800$ K: 500 nm (visible); $T = 10^7$ K: 0.3 nm (X-ray).

> [!result] Result
> $\lambda_\text{max}T \approx 3\times10^6$ nm K

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
