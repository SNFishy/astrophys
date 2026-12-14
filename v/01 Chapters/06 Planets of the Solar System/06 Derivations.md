---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "derivations"
tags: ["oc/ch06", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] [[06 Simple Notes|Simple]] **Derivations** [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Derivations|◀ 5]] [[07 Derivations|7 ▶]]

# 6 · Derivations

> [!lede]
> Every derivation in chapter 6, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 6, strip: true})
```

## Equilibrium temperature of a planet

> [!given] Start
> A planet of radius $R$ and albedo $A$ orbits at distance $a$ from a star of radius $R_\odot$ and temperature $T_\odot$.

1. Flux at the planet: $F = L_\odot/4\pi a^2$ with $L_\odot = 4\pi R_\odot^2\sigma T_\odot^4$, so $F = \sigma T_\odot^4R_\odot^2/a^2$.
2. Absorbed power: $(1-A)F\pi R^2$.
3. Emitted power (uniform temperature): $4\pi R^2\sigma T^4$.
4. Equate: $\sigma T^4 = (1-A)F/4$.
5. Substitute $F$: $T^4 = (1-A)T_\odot^4R_\odot^2/4a^2$, so $T = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$.

> [!result] Result
> $T_\text{eq} = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$

## Single-layer greenhouse

> [!given] Start
> The surface receives flux $F$ (already averaged over the sphere); one atmospheric layer absorbs all infrared.

1. Surface balance: $\sigma T_s^4 = F + \sigma T_a^4$.
2. The layer absorbs $\sigma T_s^4$ and radiates $\sigma T_a^4$ from each face: $2\sigma T_a^4 = \sigma T_s^4$.
3. Double the first equation: $2\sigma T_s^4 = 2F + 2\sigma T_a^4 = 2F + \sigma T_s^4$.
4. So $\sigma T_s^4 = 2F$ while the no-atmosphere result is $\sigma T_\text{eq}^4 = F$.
5. Therefore $T_s = 2^{1/4}T_\text{eq}$ and $T_a = T_\text{eq}$.

> [!result] Result
> $T_s = 2^{1/4}T_\text{eq}$

## Minimum molecular mass a planet retains

> [!given] Start
> Require $v_\text{esc} > 10\,v_\text{th}$ for the gas to survive.

1. $\sqrt{2GM/R} > 10\sqrt{2kT/m}$.
2. Square: $2GM/R > 200kT/m$, i.e. $GM/R > 100kT/m$.
3. Rearrange for $m$: $m > 100kTR/GM$.
4. Divide by $m_p$: $m/m_p > 100kTR/(GMm_p)$.
5. Earth at 300 K: $100\times4.14\times10^{-21}\times6.37\times10^6/(3.99\times10^{14}\times1.67\times10^{-27}) \approx 4$.

> [!result] Result
> $\dfrac{m}{m_p} > 100\dfrac{kTR}{GMm_p}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
