---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "derivations"
tags: ["oc/ch20", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] **Derivations** [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Derivations|◀ 19]] [[21 Derivations|21 ▶]]

# 20 · Derivations

> [!lede]
> Every derivation in chapter 20, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 20, strip: true})
```

## Gyroradius of a relativistic particle

> [!given] Start
> A particle of charge $Ze$, momentum $p$ perpendicular to field $B$ moves in a circle.

1. Magnetic force provides centripetal force: $Zevb = \gamma mv^2/r$.
2. $r_g = \gamma mv/ZeB = p/ZeB$.
3. Ultra-relativistic: $p = E/c$.
4. $r_g = E/ZecB$.

> [!result] Result
> $r_g \approx E/ZecB$

## Power-law spectrum from shock acceleration

> [!given] Start
> Each cycle across a shock multiplies a particle's energy by $\beta$ and it stays for another cycle with probability $P$.

1. After $k$ cycles: $N = N_0P^k$, $E = E_0\beta^k$.
2. Eliminate $k$: $\ln(N/N_0)/\ln(E/E_0) = \ln P/\ln\beta$.
3. So $N(\geq E) = N_0(E/E_0)^{\ln P/\ln\beta}$.
4. For a strong shock $\ln P/\ln\beta = -1$, so $N(\geq E) \propto E^{-1}$.

> [!result] Result
> $N(E)\,dE \propto E^{-2}dE$

## Plasma frequency

> [!given] Start
> In a plasma, displace all electrons by $x$ relative to the ions.

1. A surface charge produces a field $E = n_eex/\varepsilon_0$.
2. Equation of motion: $m_e\ddot x = -eE = -(n_ee^2/\varepsilon_0)x$.
3. Simple harmonic motion with $\omega_p^2 = n_ee^2/\varepsilon_0m_e$.
4. Numerically $\nu_p = \omega_p/2\pi = 8.98\sqrt{n_e}$ Hz.

> [!result] Result
> $\omega_p = (n_ee^2/\varepsilon_0m_e)^{1/2}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
