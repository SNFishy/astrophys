---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 4
page: "derivations"
tags: ["oc/ch04", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] [[04 Simple Notes|Simple]] **Derivations** [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Derivations|◀ 3]] [[05 Derivations|5 ▶]]

# 4 · Derivations

> [!lede]
> Every derivation in chapter 4, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 4, strip: true})
```

## Tidal force between two halves of a moon

> [!given] Start
> Two masses $m$ separated by $\Delta r$ at distance $r$ from a planet of mass $M$.

1. Gravitational force: $F(r) = \dfrac{GMm}{r^2}$.
2. Difference across $\Delta r \ll r$: $\Delta F \approx \dfrac{dF}{dr}\Delta r = -\dfrac{2GMm}{r^3}\Delta r$.
3. Magnitude: $|\Delta F| = \dfrac{2GMm\,\Delta r}{r^3}$.
4. The masses hold together only if $\dfrac{Gm^2}{\Delta r^2} > \dfrac{2GMm\,\Delta r}{r^3}$, i.e. $r^3 > 2M\Delta r^3/m$.

> [!result] Result
> $\Delta F = \dfrac{2GMm\,\Delta r}{r^3}$

## Schwarzschild radius from escape speed

> [!given] Start
> A body of mass $M$ and radius $R$ has escape speed $v_\text{esc} = \sqrt{2GM/R}$.

1. Light cannot escape if $v_\text{esc} \ge c$.
2. Set $\sqrt{2GM/R} = c$.
3. Solve: $R = \dfrac{2GM}{c^2}$ (general relativity gives the same result).
4. For $M_\odot$: $R_S = 2\times6.67\times10^{-11}\times2\times10^{30}/(3\times10^8)^2 = 2.95$ km.

> [!result] Result
> $R_S = \dfrac{2GM}{c^2}$

## Mass of a black-hole binary from its chirp

> [!given] Start
> Two equal masses $M$ in a circular orbit; at merger, separation $a \approx 2R_S = 4GM/c^2$; gravitational-wave period $P_\text{gw} = P/2$.

1. Kepler's third law: $P^2 = \dfrac{4\pi^2a^3}{G(2M)}$.
2. Substitute $a = 4GM/c^2$: $P^2 = \dfrac{4\pi^2(4GM)^3}{2GMc^6} = \dfrac{128\pi^2G^2M^2}{c^6}$.
3. So $M = \dfrac{c^3P}{\sqrt{128}\,\pi G}$.
4. With $P = 2P_\text{gw} = 2/300$ s: $M \approx 7.6\times10^{31}$ kg $\approx 38\,M_\odot$ for each hole, close to the measured 36 and 29 $M_\odot$.

> [!result] Result
> $M \approx \dfrac{c^3P}{\sqrt{128}\,\pi G}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
