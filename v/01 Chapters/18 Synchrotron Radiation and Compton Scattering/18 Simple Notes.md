---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "simple"
tags: ["oc/ch18", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] **Simple** [[18 Derivations|Derivations]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Simple Notes|◀ 17]] [[19 Simple Notes|19 ▶]]

# 18 · Synchrotron Radiation and Compton Scattering (simple)

> [!lede]
> Short notes for chapter 18: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 18, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 18})
```

> [!oneline] In one sentence
> Electrons with Lorentz factor $\gamma$ in field $B$ radiate synchrotron at $1.06\times10^{-14}B^2\gamma^2$ W near $\nu_c = 4.2\times10^{10}\gamma^2B$ Hz, a power law $E^{-p}$ giving $S_\nu \propto \nu^{-(p-1)/2}$; inverse Compton boosts photons by $\gamma^2$ with $P_\text{IC}/P_\text{sync} = u_\text{rad}/u_\text{mag}$.

## Gyration (18.1)
- [[18 Definitions#Gyrofrequency|Gyrofrequency]] 28 GHz per tesla; [[18 Definitions#Cyclotron radiation|cyclotron]] line at low energy.

## Synchrotron power and spectrum (18.2–18.3)
- Loss $\tfrac43\sigma_Tcu_\text{mag}\gamma^2$; lifetime $\approx 7.7/B^2\gamma$ s.
- [[18 Definitions#Critical frequency|Critical frequency]] $\propto\gamma^2B$; [[18 Definitions#Spectral index|spectral index]] $\alpha = (p-1)/2$.

## Polarisation, absorption, energy (18.4–18.5)
- Up to 70% polarised; [[18 Definitions#Faraday rotation|Faraday rotation]] $\propto\lambda^2$.
- Self-absorbed $\nu^{5/2}$; $T_b \lesssim 10^{12}$ K; [[18 Definitions#Equipartition|equipartition]] minimum energy.

## Scattering (18.6–18.8)
- [[18 Definitions#Thomson cross-section|Thomson cross-section]] $6.65\times10^{-29}$ m²; [[18 Definitions#Inverse Compton scattering|inverse Compton]] boost $\tfrac43\gamma^2$.
- SSC; [[18 Definitions#Sunyaev–Zeldovich effect|SZ effect]] $\Delta T/T = -2y$.

## Other processes (18.9)
- Cherenkov light, pair production, 511 keV line, pion-decay gamma rays.

> [!why] Why it matters
> Almost all radio astronomy of galaxies and much of X-ray and gamma-ray astronomy is synchrotron and inverse Compton emission from relativistic electrons.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 18})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
