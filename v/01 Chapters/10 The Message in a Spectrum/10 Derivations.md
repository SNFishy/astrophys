---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 10
page: "derivations"
tags: ["oc/ch10", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] [[10 Simple Notes|Simple]] **Derivations** [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Derivations|◀ 9]] [[11 Derivations|11 ▶]]

# 10 · Derivations

> [!lede]
> Every derivation in chapter 10, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 10, strip: true})
```

## Wavelength of Hα from the energy levels

> [!given] Start
> Hydrogen energy levels are $E_n = -13.6\text{ eV}/n^2$.

1. $E_3 = -13.6/9 = -1.51$ eV; $E_2 = -13.6/4 = -3.40$ eV.
2. Energy difference: $\Delta E = 1.89$ eV.
3. Convert to joules: $1.89\times1.60\times10^{-19} = 3.02\times10^{-19}$ J.
4. $\lambda = hc/\Delta E = 6.63\times10^{-34}\times3.00\times10^8/3.02\times10^{-19}$.

> [!result] Result
> $\lambda = 656$ nm

## Rydberg formula from the energy levels

> [!given] Start
> $E_n = -13.6\text{ eV}/n^2$ and $E = hc/\lambda$.

1. A drop from $n_2$ to $n_1$ releases $\Delta E = 13.6\text{ eV}(1/n_1^2 - 1/n_2^2)$.
2. $1/\lambda = \Delta E/hc$.
3. So $1/\lambda = (13.6\text{ eV}/hc)(1/n_1^2 - 1/n_2^2)$.
4. $13.6\text{ eV}/hc = 2.18\times10^{-18}/(6.63\times10^{-34}\times3.00\times10^8) = 1.097\times10^7$ m⁻¹ $= R_H$.

> [!result] Result
> $\dfrac1\lambda = R_H\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$

## Thermal line broadening

> [!given] Start
> Atoms of mass $m$ in gas at temperature $T$ emit a line at rest wavelength $\lambda_0$.

1. Typical line-of-sight speed is about $v_\text{th} = \sqrt{2kT/m}$.
2. Each atom's line is Doppler-shifted by $\Delta\lambda = \lambda_0v/c$.
3. The spread of velocities spreads the line by about $\lambda_0v_\text{th}/c$.
4. Hydrogen at $10^4$ K: $v_\text{th} = 12.9$ km s⁻¹, so $\Delta\lambda \approx 656\times12.9/3\times10^5 = 0.028$ nm.

> [!result] Result
> $\dfrac{\Delta\lambda}{\lambda} \approx \dfrac1c\sqrt{\dfrac{2kT}{m}}$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
