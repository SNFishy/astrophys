---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 3
page: "simple"
tags: ["oc/ch03", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] **Simple** [[03 Derivations|Derivations]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Simple Notes|◀ 2]] [[04 Simple Notes|4 ▶]]

# 3 · Gravity, Orbits and Kepler's Laws (simple)

> [!lede]
> Short notes for chapter 3: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 3, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 3})
```

> [!oneline] In one sentence
> Ellipses, equal areas and $P^2 \propto a^3$ all come from inverse-square gravity plus conservation of angular momentum and energy, and $P^2 = 4\pi^2a^3/GM$ weighs anything with an orbiting companion.

## Kepler's laws (3.1–3.2)
- Ellipse with the Sun at a [[03 Definitions#Focus|focus]]; equal areas in equal times; $P^2 \propto a^3$.
- $r_p = a(1-e)$, $r_a = a(1+e)$; [[03 Definitions#Eccentricity|eccentricity]] $e$.

> [!why] Why it matters
> The language of every orbit question.

## Newton explains Kepler (3.3–3.4)
- Kepler's laws require a force $\propto 1/r^2$ towards the Sun.
- [[03 Definitions#Angular momentum|Angular momentum]] conserved under a [[03 Definitions#Central force|central force]] ⇒ second law.

> [!why] Why it matters
> Angular momentum conservation recurs in discs, collapsing stars and pulsars.

## Third law and weighing masses (3.5)
- $v_\text{circ} = \sqrt{GM/a}$; $P^2 = 4\pi^2a^3/G(M_1+M_2)$.

> [!why] Why it matters
> The main way to measure masses of stars, planets, black holes and galaxies.

## Orbital energy and escape (3.6–3.7)
- $E = -GMm/2a$; [[03 Definitions#Vis-viva equation|vis-viva]] $v^2 = GM(2/r - 1/a)$.
- $v_\text{esc} = \sqrt{2GM/r}$; $E<0$ ellipse, $=0$ parabola, $>0$ hyperbola.

> [!why] Why it matters
> Speeds at any point and escape conditions are common calculations.

## Effective potential (3.8)
- [[03 Definitions#Effective potential|$U_\text{eff}$]] = centrifugal barrier + gravity; circular orbit at the minimum.
- Losing energy at fixed $L$ circularises orbits.

> [!why] Why it matters
> Explains why orbits are bounded and why discs form.

## Binary stars (3.9)
- Visual, [[03 Definitions#Spectroscopic binary|spectroscopic]] and [[03 Definitions#Eclipsing binary|eclipsing]] binaries give stellar masses; $M_1a_1 = M_2a_2$.

> [!why] Why it matters
> All stellar masses ultimately come from binaries.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 3})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
