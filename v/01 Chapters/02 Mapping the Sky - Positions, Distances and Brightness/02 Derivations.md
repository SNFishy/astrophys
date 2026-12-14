---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 2
page: "derivations"
tags: ["oc/ch02", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] [[02 Simple Notes|Simple]] **Derivations** [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Derivations|◀ 1]] [[03 Derivations|3 ▶]]

# 2 · Derivations

> [!lede]
> Every derivation in chapter 2, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 2, strip: true})
```

## Distance modulus from the inverse-square law

> [!given] Start
> A star of luminosity $L$ at distance $d$ has apparent magnitude $m$; at 10 pc it would have absolute magnitude $M$.

1. Magnitude difference: $m - M = -2.5\log_{10}\dfrac{F(d)}{F(10\,\text{pc})}$.
2. Inverse-square law: $\dfrac{F(d)}{F(10\,\text{pc})} = \dfrac{L/4\pi d^2}{L/4\pi(10\,\text{pc})^2} = \left(\dfrac{10\,\text{pc}}{d}\right)^2$.
3. Substitute: $m - M = -2.5\log_{10}\left(\dfrac{10\,\text{pc}}{d}\right)^2 = -5\log_{10}\dfrac{10\,\text{pc}}{d}$.
4. Flip the fraction: $m - M = 5\log_{10}\dfrac{d}{10\,\text{pc}}$.

> [!result] Result
> $m - M = 5\log_{10}(d/10\,\text{pc})$

## The 4.74 factor in transverse velocity

> [!given] Start
> A star at $d$ parsecs moves across the sky at $\mu$ arcseconds per year.

1. In one year it moves an angle $\mu''$, i.e. a distance $\mu d$ AU (since 1″ at 1 pc is 1 AU).
2. Speed: $v_t = \mu d$ AU per year.
3. Convert: 1 AU/yr = $1.496\times10^8$ km / $3.156\times10^7$ s = 4.74 km s⁻¹.
4. So $v_t = 4.74\,\mu d$ km s⁻¹.

> [!result] Result
> $v_t = 4.74\,\mu\,d$

## Magnitude step from Pogson's definition

> [!given] Start
> Pogson defined 5 magnitudes as a flux ratio of exactly 100.

1. Let one magnitude be a factor $x$: $x^5 = 100$.
2. So $x = 100^{1/5} = 10^{0.4} = 2.512$.
3. In general $F_1/F_2 = 10^{-0.4(m_1 - m_2)}$, i.e. $m_1 - m_2 = -2.5\log_{10}(F_1/F_2)$.

> [!result] Result
> $m_1 - m_2 = -2.5\log_{10}(F_1/F_2)$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
