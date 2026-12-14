---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 22
page: "derivations"
tags: ["oc/ch22", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] [[22 Simple Notes|Simple]] **Derivations** [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Derivations|◀ 21]] [[23 Derivations|23 ▶]]

# 22 · Derivations

> [!lede]
> Every derivation in chapter 22, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 22, strip: true})
```

## Mass from a flat rotation curve

> [!given] Start
> A star orbits at speed $v$ at radius $r$ in a roughly spherical mass distribution.

1. Newton's shell theorem: only mass inside $r$ matters.
2. Gravity provides the centripetal force: $v^2/r = GM(r)/r^2$.
3. $M(r) = v^2r/G$.
4. Constant $v$: $M \propto r$, and $dM/dr = 4\pi r^2\rho$ gives $\rho \propto r^{-2}$.

> [!result] Result
> $M(r) = v^2r/G$, $\rho \propto r^{-2}$

## Tully–Fisher relation

> [!given] Start
> A spiral has mass $M$, radius $R$, luminosity $L$ and rotation speed $v$.

1. $v^2 = GM/R$.
2. Constant mass-to-light ratio: $M \propto L$.
3. Constant surface brightness: $L/R^2 =$ constant, so $R \propto L^{1/2}$.
4. $v^4 = G^2M^2/R^2 \propto L^2/L$.

> [!result] Result
> $L \propto v^4$

## Hubble time

> [!given] Start
> Galaxies recede with $v = H_0d$.

1. If each moved at constant speed, it reached distance $d$ in time $t = d/v$.
2. $t = d/H_0d = 1/H_0$, the same for every galaxy.
3. $1/H_0 = 3.09\times10^{19}\text{ km}/70\text{ km s}^{-1} = 4.4\times10^{17}$ s.
4. Divide by $3.16\times10^7$ s yr⁻¹.

> [!result] Result
> $t_H \approx 14$ Gyr

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
