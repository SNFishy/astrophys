---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "simple"
tags: ["oc/ch06", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] **Simple** [[06 Derivations|Derivations]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Simple Notes|◀ 5]] [[07 Simple Notes|7 ▶]]

# 6 · Planets of the Solar System (simple)

> [!lede]
> Short notes for chapter 6: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 6, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 6})
```

> [!oneline] In one sentence
> Balance sunlight in against $\sigma T^4$ out to get $T_\text{eq} = 280\text{ K}/\sqrt{a}$; a greenhouse layer multiplies it by $2^{1/4}$; and a planet keeps a gas only if $v_\text{esc} > 10\,v_\text{th}$.

## Four planets (6.1)
- Mercury airless, Venus hot with thick CO₂, Earth temperate, Jupiter a hydrogen giant.

## Equilibrium temperature (6.2)
- [[06 Definitions#Radiative equilibrium|Radiative equilibrium]]: $(1-A)F\pi R^2 = 4\pi R^2\sigma T^4$.
- $T_\text{eq} = T_\odot\sqrt{R_\odot/2a}\,(1-A)^{1/4} \approx 280\text{ K}/\sqrt{a/\text{AU}}$; independent of planet size.

## Airless worlds (6.3)
- No heat transport: sub-solar $T = \sqrt2\,T_\text{eq}$; use perihelion for the maximum.

## Greenhouse effect (6.4)
- Visible passes; infrared absorbed by molecular vibrations.
- One opaque layer: $T_s = 2^{1/4}T_\text{eq}$. Venus: [[06 Definitions#Runaway greenhouse|runaway greenhouse]].

## Keeping an atmosphere (6.5)
- $v_\text{th} = \sqrt{2kT/m}$, $v_\text{esc} = \sqrt{2GM/R}$; need $v_\text{esc} > 10\,v_\text{th}$.
- Minimum mass kept: Earth 4, Venus 11, Mercury 66, Jupiter < 1 (in $m_p$).

## Interiors (6.6–6.7)
- Density reveals composition; [[06 Definitions#Differentiation|differentiation]] makes iron cores.
- Giants: metallic hydrogen, heat excess, banded winds.

## Scale height and formation (6.8–6.9)
- $H = kT/\bar mg$ ≈ 8.5 km on Earth.
- Giants form beyond about 3 AU where cores can hold hydrogen and ice helps them grow.

> [!why] Why it matters
> The same balance of absorbed and emitted power gives the temperature of any planet, exoplanet or dust grain.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 6})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
