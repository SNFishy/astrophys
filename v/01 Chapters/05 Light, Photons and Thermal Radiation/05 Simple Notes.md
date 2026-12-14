---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "simple"
tags: ["oc/ch05", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] **Simple** [[05 Derivations|Derivations]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Simple Notes|◀ 4]] [[06 Simple Notes|6 ▶]]

# 5 · Light, Photons and Thermal Radiation (simple)

> [!lede]
> Short notes for chapter 5: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 5, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 5})
```

> [!oneline] In one sentence
> Light is photons with $E = h\nu$; thermal emitters follow Planck's curve, with total flux $\sigma T^4$ and peak $\lambda_\text{max} = 2.9\times10^{-3}/T$; atoms make sharp lines; and dust or gas dims light as $e^{-\tau}$.

## Light and photons (5.1–5.2)
- $c = \nu\lambda$; [[05 Definitions#Photon|photon]] $E = h\nu = hc/\lambda$, $p = E/c$.
- Accelerating charges radiate; [[05 Definitions#Radiation pressure|radiation pressure]] $F/c$.

> [!why] Why it matters
> Converts between wavelength, frequency and energy in every chapter.

## Gas of particles (5.3)
- $\langle E\rangle = \tfrac32kT$; $P = nkT$; [[05 Definitions#Boltzmann factor|Boltzmann factor]] $e^{-E/kT}$.

> [!why] Why it matters
> Pressure balance inside stars uses the ideal gas law.

## Gas of photons (5.4)
- $n \propto T^3$, $u = aT^4$, $P = u/3$, flux $\sigma T^4$.
- [[05 Definitions#Stefan–Boltzmann law|Stefan–Boltzmann]] $L = 4\pi R^2\sigma T^4$.

> [!why] Why it matters
> The single most used equation for stars.

## Blackbody spectrum (5.5)
- [[05 Definitions#Wien's displacement law|Wien]] $\lambda_\text{max}T = 2.9\times10^{-3}$ m K.
- [[05 Definitions#Effective temperature|Effective temperature]] defined by $L = 4\pi R^2\sigma T_\text{eff}^4$.

> [!why] Why it matters
> Colour gives temperature.

## Atoms and spectra (5.6–5.7)
- Hydrogen $E_n = -13.6/n^2$ eV; Lyman, Balmer, Paschen series.
- [[05 Definitions#Kirchhoff's laws|Kirchhoff]]: continuous, emission, absorption.

> [!why] Why it matters
> Lines reveal composition, temperature and motion.

## Optical depth (5.8)
- $I = I_0e^{-\tau}$; [[05 Definitions#Optically thick|thick]] vs [[05 Definitions#Optically thin|thin]]; random walk $(R/\ell)^2$ steps.

> [!why] Why it matters
> Explains photospheres and why sunlight is old.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 5})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
