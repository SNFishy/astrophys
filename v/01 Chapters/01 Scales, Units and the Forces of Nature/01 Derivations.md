---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "derivations"
tags: ["oc/ch01", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] [[01 Simple Notes|Simple]] **Derivations** [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Derivations|2 ▶]]

# 1 · Derivations

> [!lede]
> Every derivation in chapter 1, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 1, strip: true})
```

## Defining the parsec

> [!given] Start
> Earth orbits the Sun at 1 AU. A star at distance $d$ shows a parallax angle $p$ (half the yearly shift).

1. In the right-angled triangle Sun–Earth–star, $\tan p = 1\,\text{AU}/d$.
2. For small angles in radians, $\tan p \approx p$, so $d = 1\,\text{AU}/p$.
3. For $p = 1'' = 1/206\,265$ rad: $d = 206\,265$ AU.
4. Multiply by $1.496\times10^{11}$ m: $d = 3.09\times10^{16}$ m = 1 pc.

> [!result] Result
> $1\,\text{pc} = 206\,265\,\text{AU} = 3.09\times10^{16}\,\text{m}$

## Electric versus gravitational force between protons

> [!given] Start
> Two protons at separation $r$: $F_e = e^2/4\pi\varepsilon_0r^2$ and $F_g = Gm_p^2/r^2$.

1. Divide: $\dfrac{F_e}{F_g} = \dfrac{e^2}{4\pi\varepsilon_0 G m_p^2}$; $r^2$ cancels.
2. Substitute: $\dfrac{8.99\times10^9\times(1.60\times10^{-19})^2}{6.67\times10^{-11}\times(1.67\times10^{-27})^2}$.
3. Evaluate: $\dfrac{2.30\times10^{-28}}{1.86\times10^{-64}} = 1.2\times10^{36}$.

> [!result] Result
> $F_e/F_g \approx 10^{36}$

## Radius–mass law for constant density

> [!given] Start
> A sphere of radius $R$ and uniform density $\rho$.

1. Mass: $M = \tfrac43\pi R^3\rho$.
2. Rearrange: $R = \left(\dfrac{3M}{4\pi\rho}\right)^{1/3}$.
3. With $\rho$ fixed, $R \propto M^{1/3}$: a slope of 1/3 on a log–log plot.

> [!result] Result
> $R \propto M^{1/3}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
