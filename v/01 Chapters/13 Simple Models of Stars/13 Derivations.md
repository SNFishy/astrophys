---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "derivations"
tags: ["oc/ch13", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] **Derivations** [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Derivations|◀ 12]] [[14 Derivations|14 ▶]]

# 13 · Derivations

> [!lede]
> Every derivation in chapter 13, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 13, strip: true})
```

## Estimating the free-fall time

> [!given] Start
> An atom at radius $R$ falls under the gravity of mass $M$ with no pressure.

1. Equation of motion: $d^2r/dt^2 = -GM/r^2$.
2. Typical acceleration: speed $R/T$ reached around $T/2$, so about $2R/T^2$.
3. Typical gravity: value at $R/2$, i.e. $4GM/R^2$.
4. Equate: $2R/T^2 = 4GM/R^2$, so $T = \sqrt{R^3/2GM}$.
5. Exact solution: $T = \tfrac\pi2\sqrt{R^3/2GM} \approx 30$ min for the Sun.

> [!result] Result
> $t_\text{ff} = \dfrac\pi2\sqrt{\dfrac{R^3}{2GM}}$

## Central temperature from hydrostatic balance

> [!given] Start
> Hydrostatic equilibrium with order-of-magnitude substitutions gives $P_c \approx 2GM\bar\rho/R$.

1. Ideal gas: $P_c = \rho_ckT_c/\bar m$.
2. Equate: $\rho_ckT_c/\bar m = 2GM\bar\rho/R$.
3. Guess $\rho_c \approx 2\bar\rho$, so the densities cancel.
4. $T_c \approx GM\bar m/kR$.
5. Sun with $\bar m = 0.5m_p$: $6.67\times10^{-11}\times2\times10^{30}\times8.4\times10^{-28}/(1.38\times10^{-23}\times7\times10^8) \approx 1.2\times10^7$ K.

> [!result] Result
> $T_c \approx \dfrac{GM\bar m}{kR}$

## Mass–luminosity relation from diffusion

> [!given] Start
> Radiation energy density in the interior is about $aT_c^4$; photons diffuse with mean free path $\ell$.

1. Stored energy $E \sim aT_c^4R^3$.
2. Diffusion time $t \sim R^2/\ell c$.
3. $L \sim E/t = acT_c^4R\ell$.
4. $\ell = 1/n\sigma$ with $n \propto M/R^3$, so $L \propto T_c^4R^4/M$.
5. Fusion fixes $T_c$, so $R \propto M$, giving $L \propto M^3$.

> [!result] Result
> $L \propto M^3$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
