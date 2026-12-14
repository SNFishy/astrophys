---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 2
page: "simple"
tags: ["oc/ch02", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] **Simple** [[02 Derivations|Derivations]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Simple Notes|◀ 1]] [[03 Simple Notes|3 ▶]]

# 2 · Mapping the Sky: Positions, Distances and Brightness (simple)

> [!lede]
> Short notes for chapter 2: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 2, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 2, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 2})
```

> [!oneline] In one sentence
> Angles give positions, a ladder of methods gives distances, and fluxes or magnitudes give brightness, with 5 magnitudes = ×100 and bigger numbers meaning fainter.

## Positions on the sky (2.1)
- [[02 Definitions#Celestial sphere|Celestial sphere]]: [[02 Definitions#Right ascension|RA]] (hours) and [[02 Definitions#Declination|Dec]] (degrees).
- $1'' = 4.85\times10^{-6}$ rad; small angle $\alpha = S/d$.

> [!why] Why it matters
> Angles in radians appear in parallax, resolution and size calculations.

## Resolution (2.2)
- [[02 Definitions#Diffraction limit|Diffraction limit]] $\theta = 1.22\lambda/D$; atmosphere adds [[02 Definitions#Seeing|seeing]] of about 1″.

> [!why] Why it matters
> Sets how small an angle (and parallax) can be measured.

## Flux and luminosity (2.3)
- $F = L/4\pi d^2$; [[02 Definitions#Standard candle|standard candle]] gives $d = \sqrt{L/4\pi F}$.

> [!why] Why it matters
> The basis of every brightness-based distance.

## Magnitudes (2.4)
- $m_1 - m_2 = -2.5\log(F_1/F_2)$; bigger $m$ = fainter.
- [[02 Definitions#Absolute magnitude|Absolute magnitude]] is $m$ at 10 pc; [[02 Definitions#Distance modulus|distance modulus]] $m - M = 5\log(d/10\,\text{pc})$.

> [!why] Why it matters
> Exam questions use magnitudes constantly.

## Colour and dust (2.5)
- $B-V$ measures temperature; dust causes [[02 Definitions#Extinction|extinction]] and [[02 Definitions#Interstellar reddening|reddening]].

> [!why] Why it matters
> Uncorrected dust makes stars look farther and cooler.

## Motions (2.6)
- Doppler gives $v_r$; [[02 Definitions#Proper motion|proper motion]] gives $v_t = 4.74\mu d$.

> [!why] Why it matters
> Needed for binary stars, exoplanets and galaxy dynamics.

## Distance ladder (2.7)
- Radar → parallax → main-sequence fitting → Cepheids → Tully–Fisher → SN Ia → Hubble's law.
- $d(\text{pc}) = 1/p('')$.

> [!why] Why it matters
> Every distance in astronomy rests on the rungs below it.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 2})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 2, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
