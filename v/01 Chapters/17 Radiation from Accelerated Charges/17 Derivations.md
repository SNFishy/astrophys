---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "derivations"
tags: ["oc/ch17", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] **Derivations** [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Derivations|◀ 16]] [[18 Derivations|18 ▶]]

# 17 · Derivations

> [!lede]
> Every derivation in chapter 17, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 17, strip: true})
```

## Larmor's formula

> [!given] Start
> The radiation field of an accelerated charge is $E_\theta = qa\sin\theta/4\pi\varepsilon_0c^2r$.

1. Poynting flux: $S = E_\theta^2/\mu_0c = \dfrac{q^2a^2\sin^2\theta}{16\pi^2\varepsilon_0c^3r^2}$ (using $\mu_0 = 1/\varepsilon_0c^2$).
2. Integrate over a sphere: $P = \int S\,2\pi r^2\sin\theta\,d\theta$.
3. $P = \dfrac{q^2a^2}{8\pi\varepsilon_0c^3}\int_0^\pi\sin^3\theta\,d\theta$.
4. $\int_0^\pi\sin^3\theta\,d\theta = 4/3$.

> [!result] Result
> $P = \dfrac{q^2a^2}{6\pi\varepsilon_0c^3}$

## Ionisation loss rate

> [!given] Start
> Each passing encounter gives an electron momentum $\Delta p = ze^2/2\pi\varepsilon_0bv$.

1. Energy transferred: $\Delta E = \Delta p^2/2m_e = z^2e^4/8\pi^2\varepsilon_0^2b^2v^2m_e$.
2. Electrons with collision parameters $b$ to $b + db$ in length $dx$: $n_e2\pi b\,db\,dx$.
3. $-dE = \int\Delta E\,n_e2\pi b\,db\,dx = \dfrac{z^2e^4n_e}{4\pi\varepsilon_0^2v^2m_e}\int\dfrac{db}{b}\,dx$.
4. Integrate between $b_\text{min}$ and $b_\text{max}$.

> [!result] Result
> $-\dfrac{dE}{dx} = \dfrac{z^2e^4n_e}{4\pi\varepsilon_0^2m_ev^2}\ln\dfrac{b_\text{max}}{b_\text{min}}$

## Cooling time of hot gas

> [!given] Start
> A plasma of electron and ion densities $n_e = n_i = n$ at temperature $T$ radiates by bremsstrahlung.

1. Thermal energy density: $u = \tfrac32(n_e + n_i)kT = 3nkT$.
2. Loss rate: $\varepsilon = 1.4\times10^{-40}T^{1/2}n^2\bar g$ W m⁻³.
3. $t_\text{cool} = u/\varepsilon = 3kT^{1/2}/(1.4\times10^{-40}n\bar g)$.
4. So $t_\text{cool} \propto T^{1/2}/n$: dense gas cools fast; $n = 10^3$ m⁻³, $T = 10^8$ K gives about $10^{11}$ yr.

> [!result] Result
> $t_\text{cool} \propto T^{1/2}/n$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
