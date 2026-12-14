---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "derivations"
tags: ["oc/ch15", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] **Derivations** [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Derivations|◀ 14]] [[16 Derivations|16 ▶]]

# 15 · Derivations

> [!lede]
> Every derivation in chapter 15, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 15, strip: true})
```

## Core track during contraction

> [!given] Start
> A star in quasi-equilibrium supported by gas pressure has $T_c \propto M/R$.

1. Cube both sides: $T_c^3 \propto M^3/R^3$.
2. Split: $M^3/R^3 = M^2\times(M/R^3)$.
3. $M/R^3 \propto \bar\rho \propto \rho_c$ (central/mean density ratio fixed).
4. So $T_c^3 \propto M^2\rho_c$.
5. Take logs: $\log\rho_c = 3\log T_c - 2\log M + $ const.

> [!result] Result
> $\rho_c \propto T_c^3/M^2$

## Degeneracy boundary

> [!given] Start
> Compare degeneracy pressure with ideal gas pressure.

1. Non-relativistic degeneracy: $P \propto \rho^{5/3}$.
2. Gas pressure: $P \propto \rho T$.
3. Equal when $\rho^{5/3} \propto \rho T$, so $\rho^{2/3} \propto T$ and $\rho \propto T^{3/2}$.
4. Relativistic degeneracy: $P \propto \rho^{4/3}$; equal when $\rho^{1/3} \propto T$, so $\rho \propto T^3$.

> [!result] Result
> Boundary slopes 3/2 (non-relativistic) and 3 (relativistic)

## Cluster age from the turn-off

> [!given] Start
> Main-sequence lifetime $t \propto M/L$ with $L \propto M^{3.5}$.

1. $t \propto M^{-2.5}$; normalise to the Sun: $t = 10\text{ Gyr}(M/M_\odot)^{-2.5}$.
2. Stars at the turn-off are just exhausting core hydrogen.
3. So the cluster age equals the lifetime of stars of the turn-off mass.
4. Example: $M_\text{TO} = 0.85\,M_\odot$ gives $10\times0.85^{-2.5} \approx 15$ Gyr (order of magnitude for globular clusters).

> [!result] Result
> $t_\text{cluster} \approx 10\text{ Gyr}\,(M_\text{TO}/M_\odot)^{-2.5}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
