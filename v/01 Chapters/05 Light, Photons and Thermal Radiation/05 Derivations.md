---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "derivations"
tags: ["oc/ch05", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] [[05 Simple Notes|Simple]] **Derivations** [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Derivations|◀ 4]] [[06 Derivations|6 ▶]]

# 5 · Derivations

> [!lede]
> Every derivation in chapter 5, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 5, strip: true})
```

## Pressure of an ideal gas (one-dimensional model)

> [!given] Start
> Particles of mass $m$ and speed $v$ move back and forth; number density $n$, half moving each way.

1. A particle bouncing off a wall changes momentum by $2mv$.
2. In time $\Delta t$, particles within $v\Delta t$ of area $\Delta A$ and moving towards it hit it: $\tfrac12nv\Delta t\Delta A$ of them.
3. Momentum delivered: $2mv\times\tfrac12nv\Delta t\Delta A = nmv^2\Delta t\Delta A$.
4. Pressure = momentum per time per area: $P = nmv^2 = 2n\langle\tfrac12mv^2\rangle$.
5. In one dimension $\langle\tfrac12mv^2\rangle = \tfrac12kT$, so $P = nkT$ (the same holds in 3D).

> [!result] Result
> $P = nkT$

## Luminosity of a spherical blackbody

> [!given] Start
> A star of radius $R$ radiates as a blackbody at temperature $T$.

1. Each square metre emits flux $\sigma T^4$ (Stefan–Boltzmann).
2. The surface area is $4\pi R^2$.
3. Total power: $L = 4\pi R^2\sigma T^4$.
4. Ratio form: $\dfrac{L}{L_\odot} = \left(\dfrac{R}{R_\odot}\right)^2\left(\dfrac{T}{T_\odot}\right)^4$.

> [!result] Result
> $L = 4\pi R^2\sigma T^4$

## Photon escape time by random walk

> [!given] Start
> A photon takes steps of length $\ell$ in random directions inside a star of radius $R$.

1. After $N$ steps the net displacement is about $\sqrt N\ell$.
2. To escape, $\sqrt N\ell \approx R$, so $N \approx (R/\ell)^2$.
3. Total path $N\ell = R^2/\ell$; time $t \approx R^2/(\ell c)$.
4. Sun, $\ell \approx 1$ cm: $t \approx (7\times10^8)^2/(0.01\times3\times10^8) \approx 1.6\times10^{11}$ s ≈ 5000 yr (longer with smaller $\ell$).

> [!result] Result
> $t \approx \dfrac{R^2}{\ell c}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
