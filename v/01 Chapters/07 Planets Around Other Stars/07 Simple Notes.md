---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "simple"
tags: ["oc/ch07", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] **Simple** [[07 Derivations|Derivations]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Simple Notes|◀ 6]] [[08 Simple Notes|8 ▶]]

# 7 · Planets Around Other Stars (simple)

> [!lede]
> Short notes for chapter 7: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 7, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 7})
```

> [!oneline] In one sentence
> Doppler wobble gives $P$, $e$ and $m_p\sin I$; transits give $(R_p/R_\star)^2$ and, with $\sin I \approx 1$, the true mass and density; the planets found are biased to big, close-in ones.

## Seeing exoplanets (7.1)
- Earth twin is $\sim10^{-10}$ as bright as its star; [[07 Definitions#Direct imaging|direct imaging]] only for young, hot, wide planets.

## Doppler method (7.2)
- $K \approx (2\pi G/P)^{1/3}m_p\sin I/m_\star^{2/3}$; Earth 9 cm s⁻¹, Jupiter 12.5 m s⁻¹.
- Gives [[07 Definitions#Minimum mass|minimum mass]] and eccentricity.

## Transits (7.3)
- Depth $(R_p/R_\star)^2$: Earth 84 ppm, Jupiter 1%.
- [[07 Definitions#Transit probability|Probability]] $R_\star/a$; duration 13 h for Earth.
- Transit + Doppler = true mass, radius, density.

## Microlensing and astrometry (7.4)
- Lensing spike from a planet; astrometric wobble $\alpha = (m_p/m_\star)(a/d)$.

## Surprises (7.5–7.6)
- Expected circular, coplanar, rocky-in giants-out.
- Found [[07 Definitions#Hot Jupiter|hot Jupiters]], compact multis, high eccentricities; explained by migration and selection effects.
- Close-in orbits circularised by tides.

## Habitable zone (7.7)
- Liquid water; distance $\propto\sqrt L$.

> [!why] Why it matters
> These methods turned planets from a single example (our Solar System) into a population of thousands.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 7})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
