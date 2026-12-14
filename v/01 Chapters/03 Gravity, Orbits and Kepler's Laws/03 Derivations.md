---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 3
page: "derivations"
tags: ["oc/ch03", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] [[03 Simple Notes|Simple]] **Derivations** [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Derivations|◀ 2]] [[04 Derivations|4 ▶]]

# 3 · Derivations

> [!lede]
> Every derivation in chapter 3, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 3, strip: true})
```

## Kepler's third law for a circular orbit

> [!given] Start
> A planet of mass $m$ moves at speed $v$ in a circle of radius $a$ round a mass $M$.

1. Gravity provides the centripetal force: $\dfrac{GMm}{a^2} = \dfrac{mv^2}{a}$.
2. So $v = \sqrt{GM/a}$.
3. Period: $P = \dfrac{2\pi a}{v} = 2\pi a\sqrt{\dfrac{a}{GM}}$.
4. Square: $P^2 = \dfrac{4\pi^2}{GM}a^3$.

> [!result] Result
> $P^2 = \dfrac{4\pi^2a^3}{GM}$

## Equal areas from angular momentum

> [!given] Start
> In time $dt$ a planet at distance $r$ moves through angle $d\theta$.

1. The swept area is a thin triangle: $dA = \tfrac12r\cdot r\,d\theta$.
2. So $\dfrac{dA}{dt} = \tfrac12r^2\dfrac{d\theta}{dt}$.
3. Angular momentum: $L = mrv_\theta = mr^2\dfrac{d\theta}{dt}$.
4. Hence $\dfrac{dA}{dt} = \dfrac{L}{2m}$.
5. Gravity is central (no torque) so $L$ is constant, and so is $dA/dt$.

> [!result] Result
> $\dfrac{dA}{dt} = \dfrac{L}{2m} = \text{constant}$

## Energy of a circular orbit

> [!given] Start
> A mass $m$ in a circular orbit of radius $r$ round $M$.

1. From the centripetal condition, $mv^2 = GMm/r$, so $K = \tfrac12mv^2 = \dfrac{GMm}{2r}$.
2. Potential energy: $U = -\dfrac{GMm}{r}$.
3. Total: $E = K + U = -\dfrac{GMm}{2r}$.
4. Note $K = -U/2$ and $E = -K$ (virial theorem); for an ellipse, $r \to a$.

> [!result] Result
> $E = -\dfrac{GMm}{2a}$

## Escape speed

> [!given] Start
> A body leaves radius $r$ with speed $v$ and just reaches infinity with zero speed.

1. Energy conservation: $\tfrac12mv^2 - \dfrac{GMm}{r} = 0 + 0$.
2. Solve: $v^2 = \dfrac{2GM}{r}$.
3. Compare with $v_\text{circ}^2 = GM/r$: $v_\text{esc} = \sqrt2\,v_\text{circ}$.

> [!result] Result
> $v_\text{esc} = \sqrt{\dfrac{2GM}{r}}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
