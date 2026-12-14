---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 11
page: "derivations"
tags: ["oc/ch11", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] [[11 Simple Notes|Simple]] **Derivations** [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Derivations|◀ 10]] [[12 Derivations|12 ▶]]

# 11 · Derivations

> [!lede]
> Every derivation in chapter 11, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 11, strip: true})
```

## Reducing the two-body problem

> [!given] Start
> Stars of mass $m_1$, $m_2$ at $\vec r_1$, $\vec r_2$ attract with force $\vec F$ on star 2 and $-\vec F$ on star 1.

1. $m_2\ddot{\vec r}_2 = \vec F$ and $m_1\ddot{\vec r}_1 = -\vec F$.
2. Add: $d^2(m_1\vec r_1 + m_2\vec r_2)/dt^2 = 0$, so the centre of mass moves uniformly; place it at the origin.
3. Divide each equation by its mass and subtract: $\ddot{\vec r}_2 - \ddot{\vec r}_1 = \vec F(1/m_1 + 1/m_2)$.
4. With $\vec r = \vec r_2 - \vec r_1$ and $\vec F = -Gm_1m_2\hat r/r^2$: $\ddot{\vec r} = -G(m_1 + m_2)\hat r/r^2$.
5. This is the one-body problem with mass $m_1 + m_2$, so Kepler's laws hold with $a^3 = G(m_1 + m_2)P^2/4\pi^2$.

> [!result] Result
> $\ddot{\vec r} = -\dfrac{G(m_1 + m_2)}{r^2}\hat r$

## Individual orbits and the mass ratio

> [!given] Start
> Centre of mass at the origin: $m_1\vec r_1 + m_2\vec r_2 = 0$, with $\vec r = \vec r_2 - \vec r_1$.

1. $\vec r_1 = -(m_2/m_1)\vec r_2$.
2. Substitute $\vec r_1 = \vec r_2 - \vec r$: $\vec r_2(1 + m_2/m_1) = \vec r$... rearranged gives $\vec r_2 = \dfrac{m_1}{m_1 + m_2}\vec r$.
3. Similarly $\vec r_1 = -\dfrac{m_2}{m_1 + m_2}\vec r$: opposite sides, scaled ellipses.
4. Ratio of sizes: $a_2/a_1 = m_1/m_2$; differentiating, $v_2/v_1 = m_1/m_2$.

> [!result] Result
> $\dfrac{m_1}{m_2} = \dfrac{a_2}{a_1} = \dfrac{v_2}{v_1}$

## Mass function

> [!given] Start
> Only star 1's lines are seen, with speed amplitude $v_1 = 2\pi a_1\sin i/P$.

1. Centre of mass: $a_1 = \dfrac{m_2}{m_1 + m_2}a$.
2. Kepler: $a^3 = G(m_1 + m_2)P^2/4\pi^2$.
3. So $a_1^3 = \dfrac{m_2^3}{(m_1 + m_2)^2}\dfrac{GP^2}{4\pi^2}$.
4. Replace $a_1 = v_1P/(2\pi\sin i)$ and rearrange.

> [!result] Result
> $\dfrac{m_2^3\sin^3 i}{(m_1 + m_2)^2} = \dfrac{Pv_1^3}{2\pi G}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
