---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "derivations"
tags: ["oc/ch16", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] **Derivations** [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Derivations|◀ 15]] [[17 Derivations|17 ▶]]

# 16 · Derivations

> [!lede]
> Every derivation in chapter 16, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 16, strip: true})
```

## Spin-up during collapse

> [!given] Start
> A core of mass $M$, radius $R_i$ and angular velocity $\omega_i$ collapses to radius $R_f$ with no mass loss or torque.

1. Angular momentum $L = I\omega = kMR^2\omega$ is conserved.
2. $kMR_i^2\omega_i = kMR_f^2\omega_f$.
3. $\omega_f = \omega_i(R_i/R_f)^2$, i.e. $P_f = P_i(R_f/R_i)^2$.
4. $R_i = 10^4$ km, $R_f = 10$ km: factor $10^6$; a 1-day period becomes 86 ms.

> [!result] Result
> $P_f = P_i\left(\dfrac{R_f}{R_i}\right)^2$

## Pulsar spin-down power

> [!given] Start
> A pulsar of moment of inertia $I$ has period $P$ increasing at rate $\dot P$.

1. Rotational energy $E = \tfrac12I\omega^2$ with $\omega = 2\pi/P$, so $E = 2\pi^2I/P^2$.
2. Differentiate: $dE/dt = 2\pi^2I\times(-2)P^{-3}\dot P = -4\pi^2I\dot P/P^3$.
3. Energy is lost, so the spin-down power is $4\pi^2I\dot P/P^3$.
4. Crab: $4\pi^2\times1.2\times10^{38}\times4.2\times10^{-13}/(0.033)^3 \approx 5\times10^{31}$ W.

> [!result] Result
> $\dot E = \dfrac{4\pi^2I\dot P}{P^3}$

## Characteristic age

> [!given] Start
> For magnetic dipole braking, $\dot P P = $ constant.

1. Write $P\,dP = C\,dt$ with $C = P\dot P$.
2. Integrate from birth period $P_0$ to now: $\tfrac12(P^2 - P_0^2) = Ct$.
3. If $P_0 \ll P$: $t = P^2/2C = P^2/(2P\dot P)$.
4. So $t = P/2\dot P$.

> [!result] Result
> $\tau = \dfrac{P}{2\dot P}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
