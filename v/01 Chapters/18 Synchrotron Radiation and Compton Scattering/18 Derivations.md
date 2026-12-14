---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "derivations"
tags: ["oc/ch18", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] **Derivations** [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Derivations|◀ 17]] [[19 Derivations|19 ▶]]

# 18 · Derivations

> [!lede]
> Every derivation in chapter 18, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 18, strip: true})
```

## Synchrotron loss rate

> [!given] Start
> Averaged over pitch angles, the loss rate is $-dE/dt = \tfrac43\sigma_Tc\,u_\text{mag}\gamma^2$.

1. Magnetic energy density: $u_\text{mag} = B^2/2\mu_0$.
2. $\tfrac43\sigma_Tc = \tfrac43\times6.65\times10^{-29}\times3.00\times10^8 = 2.66\times10^{-20}$ m³ s⁻¹.
3. Divide by $2\mu_0 = 2.51\times10^{-6}$ H m⁻¹.
4. $2.66\times10^{-20}/2.51\times10^{-6} = 1.06\times10^{-14}$.

> [!result] Result
> $-dE/dt = 1.06\times10^{-14}B^2\gamma^2$ W

## Synchrotron spectral index

> [!given] Start
> Electrons have $N(E)\,dE = \kappa E^{-p}dE$ and each radiates its power $P \propto B^2E^2$ near $\nu = CBE^2$.

1. Energy radiated in $d\nu$ comes from electrons in $dE$: $J_\nu\,d\nu = P(E)N(E)\,dE$.
2. $E = (\nu/CB)^{1/2}$, so $dE = \tfrac12(CB)^{-1/2}\nu^{-1/2}d\nu$.
3. $J_\nu \propto B^2E^2\cdot\kappa E^{-p}\cdot B^{-1/2}\nu^{-1/2}$.
4. Substitute $E \propto (\nu/B)^{1/2}$: $J_\nu \propto \kappa B^{(p+1)/2}\nu^{-(p-1)/2}$.

> [!result] Result
> $\alpha = (p-1)/2$

## Inverse Compton energy boost

> [!given] Start
> A photon of energy $\varepsilon_0$ meets an electron with Lorentz factor $\gamma \gg 1$.

1. In the electron's rest frame the photon has energy $\varepsilon' \approx \gamma\varepsilon_0$ (Doppler shift).
2. If $\varepsilon' \ll m_ec^2$, Thomson scattering leaves its energy nearly unchanged.
3. Transforming back to the lab frame multiplies by another factor $\sim\gamma$.
4. Averaging over angles gives the factor $\tfrac43$.

> [!result] Result
> $\langle\varepsilon_1\rangle = \tfrac43\gamma^2\varepsilon_0$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
