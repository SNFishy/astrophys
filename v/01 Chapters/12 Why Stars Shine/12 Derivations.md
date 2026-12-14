---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "derivations"
tags: ["oc/ch12", "oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] [[12 Simple Notes|Simple]] **Derivations** [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Derivations|◀ 11]] [[13 Derivations|13 ▶]]

# 12 · Derivations

> [!lede]
> Every derivation in chapter 12, step by step. Practise putting the steps in order in [[Build the Derivation]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 12, strip: true})
```

## Energy available from hydrogen fusion

> [!given] Start
> Fusing hydrogen to helium releases about 7 MeV per nucleon.

1. Energy per kilogram: $7\times10^6\times1.60\times10^{-19}/1.67\times10^{-27} = 6.7\times10^{14}$ J kg⁻¹.
2. Sun's output so far: $3.8\times10^{26}\times1.45\times10^{17}\text{ s} = 5.5\times10^{43}$ J.
3. Mass of hydrogen needed: $5.5\times10^{43}/6.7\times10^{14} = 8.2\times10^{28}$ kg.
4. Compare with $M_\odot = 2\times10^{30}$ kg.

> [!result] Result
> Only about 4% of the Sun's mass is needed.

## Tunnelling energy estimate

> [!given] Start
> Protons must approach within about one de Broglie wavelength, $\lambda_d = h/\sqrt{2m_pE}$.

1. The Coulomb energy at that separation must not exceed $E$: $E \gtrsim \eta e^2/\lambda_d$.
2. Substitute: $E \gtrsim \eta e^2\sqrt{2m_pE}/h$.
3. Square and divide by $E$: $E \gtrsim 2m_p(\eta e^2)^2/h^2$.
4. With $\eta e^2 = 2.31\times10^{-28}$ J m: $E \approx 4\times10^{-16}$ J ≈ 2.5 keV.

> [!result] Result
> $E \gtrsim 2m_p\left(\dfrac{\eta e^2}{h}\right)^2 \approx 2.5$ keV

## Kelvin–Helmholtz timescale

> [!given] Start
> A star of mass $M$, radius $R$ shines at luminosity $L$ by contracting.

1. Gravitational binding energy is of order $GM^2/R$.
2. By the virial theorem about half is radiated; order of magnitude $E \sim GM^2/R$.
3. Time to radiate it: $t \sim E/L = GM^2/RL$.
4. Sun: $6.67\times10^{-11}\times(2\times10^{30})^2/(7\times10^8\times3.8\times10^{26}) \approx 10^{15}$ s.

> [!result] Result
> $t_\text{KH} \approx 3\times10^7$ yr

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
