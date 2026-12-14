---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 23
page: "derivations"
tags: ["oc/ch23", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] [[23 Simple Notes|Simple]] **Derivations** [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Derivations|◀ 22]] [[24 Derivations|24 ▶]]

# 23 · Derivations

> [!lede]
> Every derivation in chapter 23, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 23, strip: true})
```

## Superluminal motion

> [!given] Start
> A blob moves at speed $v = \beta c$ at angle $\theta$ to the line of sight, emitting signals at $t = 0$ and $t = \Delta t$.

1. In $\Delta t$ it moves $v\Delta t\cos\theta$ towards us and $v\Delta t\sin\theta$ across the sky.
2. The second signal has less distance to travel, so it arrives after $\Delta t_\text{obs} = \Delta t(1 - \beta\cos\theta)$.
3. Apparent transverse speed: $v_\text{app} = v\Delta t\sin\theta/\Delta t_\text{obs}$.
4. Maximise: $d\beta_\text{app}/d\theta = 0$ at $\cos\theta = \beta$, giving $\gamma\beta$.

> [!result] Result
> $\beta_\text{app} = \beta\sin\theta/(1 - \beta\cos\theta)$, max $\gamma\beta$

## Reverberation mass

> [!given] Start
> The broad lines respond to continuum changes after a lag $\tau$ and have velocity width $v$.

1. The lag is the light-travel time from the centre to the BLR: $R = c\tau$.
2. The BLR gas is bound by the black hole: $v^2 \sim GM/R$.
3. A geometric factor $f$ accounts for orientation and orbits.
4. $M = fv^2R/G = fv^2c\tau/G$.

> [!result] Result
> $M = fv^2c\tau/G$

## Fuel for a quasar

> [!given] Start
> A quasar emits $L = 10^{39}$ W with accretion efficiency $\eta = 0.1$.

1. $L = \eta\dot mc^2$.
2. $\dot m = 10^{39}/(0.1\times9\times10^{16}) = 1.1\times10^{23}$ kg s⁻¹.
3. Multiply by $3.16\times10^7$ s yr⁻¹: $3.5\times10^{30}$ kg yr⁻¹.
4. Divide by $2\times10^{30}$ kg.

> [!result] Result
> $\dot m \approx 2M_\odot$ yr⁻¹

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
