---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 24
page: "derivations"
tags: ["oc/ch24", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] [[24 Simple Notes|Simple]] **Derivations** [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Derivations|◀ 23]]

# 24 · Derivations

> [!lede]
> Every derivation in chapter 24, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 24, strip: true})
```

## Friedmann equation (Newtonian)

> [!given] Start
> A galaxy of mass $m$ lies on the surface of a uniform sphere of radius $r$ and density $\rho$ expanding with the Universe.

1. Energy conservation: $\tfrac12m\dot r^2 - GMm/r = E$, with $M = \tfrac43\pi r^3\rho$.
2. Write $r = a(t)s$ with comoving $s$ fixed: $\dot r = \dot as$.
3. $\tfrac12\dot a^2s^2 - \tfrac43\pi G\rho a^2s^2 = E/m$.
4. Divide by $\tfrac12a^2s^2$ and write $2E/ms^2 = -kc^2$.

> [!result] Result
> $H^2 = (\dot a/a)^2 = \dfrac{8\pi G}{3}\rho - \dfrac{kc^2}{a^2}$

## Matter-dominated expansion

> [!given] Start
> A flat universe contains only matter, $\rho = \rho_0a^{-3}$.

1. Friedmann: $\dot a^2 = \tfrac{8\pi G\rho_0}{3}a^{-1}$.
2. $a^{1/2}\dot a = $ constant, so $\tfrac23a^{3/2} \propto t$.
3. $a \propto t^{2/3}$, so $H = \dot a/a = 2/3t$.
4. Today $H_0 = 2/3t_0$.

> [!result] Result
> $a \propto t^{2/3}$, $t_0 = 2/3H_0 \approx 9.3$ Gyr

## Primordial helium fraction

> [!given] Start
> At the start of nucleosynthesis there is one neutron for every 7 protons.

1. Take 2 neutrons and 14 protons (16 nucleons).
2. Both neutrons combine with 2 protons into one ⁴He nucleus.
3. Helium mass is 4 of the 16 units.
4. In general $Y = 2(n/p)/(1 + n/p)$.

> [!result] Result
> $Y = 0.25$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
