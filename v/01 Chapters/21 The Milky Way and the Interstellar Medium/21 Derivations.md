---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 21
page: "derivations"
tags: ["oc/ch21", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 21"]]})
```

> [!tabs]
> [[21 Source Notes|Source]] [[21 Simple Notes|Simple]] **Derivations** [[21 Flashcards|Flashcards]] [[21 Practice Questions|Questions]] [[21 Exam Paper|Paper]] [[21 Definitions|Defs]] [[21 Equations|Eqns]] [[20 Derivations|◀ 20]] [[22 Derivations|22 ▶]]

# 21 · Derivations

> [!lede]
> Every derivation in chapter 21, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 21, strip: true})
```

## Virial mass estimate

> [!given] Start
> A bound system of mass $M$, size $R$ and velocity dispersion $\sigma_v$ is in a steady state.

1. Virial theorem: $2\langle E_k\rangle + \langle E_g\rangle = 0$.
2. Kinetic energy: $E_k \approx \tfrac12M\sigma_v^2$.
3. Potential energy: $E_g \approx -GM^2/R$.
4. $M\sigma_v^2 = GM^2/R$.

> [!result] Result
> $M \approx \sigma_v^2R/G$

## Mean free path of a star

> [!given] Start
> Stars of radius $R_\odot$ have number density $n = 1$ pc⁻³.

1. Collision if centres pass within $2R_\odot$: $\sigma = 4\pi R_\odot^2$.
2. $\sigma = 4\pi(2.26\times10^{-8}\text{ pc})^2 = 6.4\times10^{-15}$ pc².
3. $\ell = 1/n\sigma$.
4. $\ell \approx 1.6\times10^{14}$ pc, about $10^{10}$ times the Galaxy's size.

> [!result] Result
> $\ell \approx 2\times10^{14}$ pc

## Strömgren radius

> [!given] Start
> A star emits $Q$ ionising photons per second into hydrogen of density $n$.

1. Recombinations per unit volume per second: $n_en_p\alpha_B = n^2\alpha_B$.
2. Total recombinations in a sphere: $\tfrac43\pi R^3n^2\alpha_B$.
3. In equilibrium every ionising photon balances one recombination: $Q = \tfrac43\pi R_S^3n^2\alpha_B$.
4. Rearrange for $R_S$.

> [!result] Result
> $R_S = (3Q/4\pi n^2\alpha_B)^{1/3}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
