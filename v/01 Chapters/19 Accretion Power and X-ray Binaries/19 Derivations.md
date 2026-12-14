---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "derivations"
tags: ["oc/ch19", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] **Derivations** [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Derivations|◀ 18]] [[20 Derivations|20 ▶]]

# 19 · Derivations

> [!lede]
> Every derivation in chapter 19, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 19, strip: true})
```

## Eddington luminosity

> [!given] Start
> A source of luminosity $L$ and mass $M$ is surrounded by ionised hydrogen.

1. Photon momentum flux at $r$: $L/4\pi r^2c$.
2. Force on each electron: $F_\text{rad} = \sigma_TL/4\pi r^2c$.
3. Gravity on each proton (electrons and protons coupled): $F_g = GMm_p/r^2$.
4. Set $F_\text{rad} = F_g$; $r^2$ cancels.

> [!result] Result
> $L_E = 4\pi GMm_pc/\sigma_T$

## Disc temperature profile

> [!given] Start
> Gas accretes at rate $\dot m$ through a thin disc around mass $M$.

1. Moving from $R + dR$ to $R$ releases orbital energy $d(GM\dot m/2R) = GM\dot m\,dR/2R^2$.
2. Including the energy carried by viscous torques from inside raises this to $3GM\dot m\,dR/2R^2$ far from the inner edge.
3. It is radiated from both faces of the annulus, area $2\times2\pi R\,dR$.
4. $\sigma T^4 = 3GM\dot m/8\pi R^3$.

> [!result] Result
> $T = (3GM\dot m/8\pi\sigma R^3)^{1/4} \propto R^{-3/4}$

## Accretion efficiency of a neutron star

> [!given] Start
> A $1.4M_\odot$ neutron star has radius 10 km.

1. Energy per kg: $GM/R = 6.67\times10^{-11}\times2.8\times10^{30}/10^4$.
2. $= 1.9\times10^{16}$ J kg⁻¹.
3. Divide by $c^2 = 9\times10^{16}$ J kg⁻¹.
4. $\eta \approx 0.2$, about 30 times fusion.

> [!result] Result
> $\eta = GM/Rc^2 \approx 0.2$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
