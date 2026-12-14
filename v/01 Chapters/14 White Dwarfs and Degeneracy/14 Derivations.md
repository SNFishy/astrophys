---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "derivations"
tags: ["oc/ch14", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] **Derivations** [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Derivations|◀ 13]] [[15 Derivations|15 ▶]]

# 14 · Derivations

> [!lede]
> Every derivation in chapter 14, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 14, strip: true})
```

## Degeneracy pressure (non-relativistic)

> [!given] Start
> A cold gas of particles of mass $m$ at number density $n$.

1. Each particle is confined to a cell of size $\Delta x \sim n^{-1/3}$.
2. Uncertainty principle: $\Delta p \sim \hbar/\Delta x = \hbar n^{1/3}$.
3. Typical speed $v \sim \hbar n^{1/3}/m$.
4. Pressure $P \sim nm\langle v^2\rangle \sim nm(\hbar n^{1/3}/m)^2$.

> [!result] Result
> $P_\text{deg} \sim \dfrac{\hbar^2n^{5/3}}{m}$

## White dwarf mass–radius relation

> [!given] Start
> Hydrostatic balance gives $P_c \sim GM\rho/R$; electrons give $P \sim \hbar^2n_e^{5/3}/m_e$ with $n_e = \rho/2m_p$.

1. Equate: $\hbar^2(\rho/m_p)^{5/3}/m_e \sim GM\rho/R$ (dropping factors of 2).
2. Rearrange: $\hbar^2\rho^{2/3}/(m_em_p^{5/3}) \sim GM/R$.
3. Substitute $\rho \sim M/R^3$: $\rho^{2/3} \sim M^{2/3}/R^2$.
4. $\hbar^2M^{2/3}/(m_em_p^{5/3}R^2) \sim GM/R$, so $R \sim \hbar^2/(Gm_em_p^{5/3}M^{1/3})$.

> [!result] Result
> $R \propto M^{-1/3}$

## The Chandrasekhar mass

> [!given] Start
> For relativistic electrons $P \sim \hbar cn^{4/3}$, with $n \sim \rho/m_p$ and $\rho \sim M/R^3$.

1. Hydrostatic balance: $\hbar c(\rho/m_p)^{4/3} \sim GM\rho/R$.
2. So $\hbar c\rho^{1/3}/m_p^{4/3} \sim GM/R$.
3. With $\rho^{1/3} \sim M^{1/3}/R$: $\hbar cM^{1/3}/(m_p^{4/3}R) \sim GM/R$; the $R$ cancels.
4. Solve: $M^{2/3} \sim \hbar c/(Gm_p^{4/3})$, so $M \sim (\hbar c/G)^{3/2}/m_p^2 \approx 3.7\times10^{30}$ kg.

> [!result] Result
> $M_\text{Ch} \sim \left(\dfrac{\hbar c}{G}\right)^{3/2}\dfrac{1}{m_p^2} \approx 1.8\,M_\odot$ (exact 1.4 $M_\odot$)

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
