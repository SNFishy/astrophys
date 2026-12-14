---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "derivations"
tags: ["oc/ch07", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] **Derivations** [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Derivations|◀ 6]] [[08 Derivations|8 ▶]]

# 7 · Derivations

> [!lede]
> Every derivation in chapter 7, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 7, strip: true})
```

## Radial velocity amplitude

> [!given] Start
> A star of mass $m_\star$ and planet of mass $m_p \ll m_\star$ on a circular orbit of period $P$, inclination $I$.

1. Star's line-of-sight speed: $K = 2\pi a_\star\sin I/P$.
2. Centre of mass: $a_\star = (m_p/m_\star)a_p$, so $K = 2\pi a_pm_p\sin I/(Pm_\star)$.
3. Kepler's third law with $m_\star + m_p \approx m_\star$: $a_p = (Gm_\star P^2/4\pi^2)^{1/3}$.
4. Substitute: $K = \dfrac{2\pi}{P}\left(\dfrac{Gm_\star P^2}{4\pi^2}\right)^{1/3}\dfrac{m_p\sin I}{m_\star}$.
5. Simplify: $K = (2\pi G/P)^{1/3}m_p\sin I/m_\star^{2/3}$.

> [!result] Result
> $K = \left(\dfrac{2\pi G}{P}\right)^{1/3}\dfrac{m_p\sin I}{m_\star^{2/3}}$

## Transit probability

> [!given] Start
> A planet orbits at radius $a$ around a star of radius $R_\star$; observers are spread over a distant sphere of radius $d$.

1. Only observers inside the planet's shadow band see transits.
2. Seen from the planet, the star spans an angle $2R_\star/a$, so the band has width $2R_\star d/a$.
3. Band area: circumference $2\pi d$ times width: $4\pi R_\star d^2/a$.
4. Divide by the sphere's area $4\pi d^2$.

> [!result] Result
> $p = R_\star/a$

## Maximum transit duration

> [!given] Start
> A planet on a circular orbit of radius $a$ crosses the centre of its star.

1. Orbital speed $v = 2\pi a/P$; the path across the star is $2R_\star$.
2. $t = 2R_\star/v = R_\star P/\pi a$.
3. Kepler's law: $a = (GM_\star P^2/4\pi^2)^{1/3}$.
4. Write $M_\star = \tfrac43\pi R_\star^3\rho_\star$: $R_\star/a \propto \rho_\star^{-1/3}P^{-2/3}$.
5. So $t \propto P^{1/3}\rho_\star^{-1/3}$; for Earth $t = 2\times6.96\times10^8/2.98\times10^4 \approx 13$ h.

> [!result] Result
> $t_\text{max} \approx 13\text{ h}\,(P/1\text{ yr})^{1/3}(\rho_\star/\rho_\odot)^{-1/3}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
