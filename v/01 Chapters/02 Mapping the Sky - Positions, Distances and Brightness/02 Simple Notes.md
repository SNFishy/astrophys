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

**In plain words.** We see the sky as the inside of a giant sphere with Earth at the centre. That is not true, since stars are at very different distances, but it is a handy way to give each star a position, like a map. Positions are measured in angles: right ascension (like longitude) and declination (like latitude).

Angles in astronomy are tiny, so we use arcminutes (1/60 of a degree) and arcseconds (1/3600 of a degree). For small angles there is a simple rule: angular size in radians = real size ÷ distance. This "small-angle formula" turns up everywhere, from the size of the Moon to the parallax of stars.

> [!why] Why it matters
> Angles in radians appear in parallax, resolution and size calculations.

## Resolution (2.2)
- [[02 Definitions#Diffraction limit|Diffraction limit]] $\theta = 1.22\lambda/D$; atmosphere adds [[02 Definitions#Seeing|seeing]] of about 1″.

**In plain words.** Angular resolution is the smallest angle between two points that you can still see as separate. Light spreads out (diffracts) as it passes through a telescope's opening, so even a perfect telescope blurs a point into a small disc. The limit is about $1.22\lambda/D$, so bigger telescopes and shorter wavelengths give sharper images.

On the ground, the atmosphere's turbulence ("seeing") usually blurs things to about 1 arcsecond, which is worse than a large telescope's diffraction limit. That is one reason for space telescopes and adaptive optics.

> [!why] Why it matters
> Sets how small an angle (and parallax) can be measured.

## Flux and luminosity (2.3)
- $F = L/4\pi d^2$; [[02 Definitions#Standard candle|standard candle]] gives $d = \sqrt{L/4\pi F}$.

**In plain words.** Luminosity $L$ is the total power a star gives out, in watts. It is a property of the star itself. Flux $F$ is how much of that power lands on each square metre where you are. Imagine the light spreading out over a growing sphere: at distance $d$ it is shared over $4\pi d^2$, so $F = L/4\pi d^2$.

This inverse-square law is the bridge between what you measure (flux) and what you want (luminosity). If you know one and the distance, you get the other. Double the distance and the star looks four times fainter.

> [!why] Why it matters
> The basis of every brightness-based distance.

## Magnitudes (2.4)
- $m_1 - m_2 = -2.5\log(F_1/F_2)$; bigger $m$ = fainter.
- [[02 Definitions#Absolute magnitude|Absolute magnitude]] is $m$ at 10 pc; [[02 Definitions#Distance modulus|distance modulus]] $m - M = 5\log(d/10\,\text{pc})$.

**In plain words.** The magnitude scale is a logarithmic, backwards way of describing brightness, inherited from ancient Greek star catalogues. Smaller numbers mean brighter. A difference of 5 magnitudes is exactly a factor of 100 in flux, so 1 magnitude is a factor of about 2.512.

Apparent magnitude $m$ is how bright a star looks. Absolute magnitude $M$ is how bright it would look from 10 pc, so it measures luminosity. Their difference, the distance modulus $m - M = 5\log_{10}(d/10\text{ pc})$, gives the distance. Practise moving between flux ratios and magnitude differences, because it comes up constantly.

> [!why] Why it matters
> Exam questions use magnitudes constantly.

## Colour and dust (2.5)
- $B-V$ measures temperature; dust causes [[02 Definitions#Extinction|extinction]] and [[02 Definitions#Interstellar reddening|reddening]].

**In plain words.** A star's colour tells you its temperature: hot stars are blue-white, cool stars orange-red. Astronomers measure colour by comparing brightness through two filters, such as blue (B) and visual (V). The colour index B − V is small or negative for hot stars and large for cool ones.

Dust between the stars complicates this. It dims starlight (extinction) and, because it blocks blue light more than red, it also reddens it. A distant star can look fainter and cooler than it really is, so careful work corrects for dust.

> [!why] Why it matters
> Uncorrected dust makes stars look farther and cooler.

## Motions (2.6)
- Doppler gives $v_r$; [[02 Definitions#Proper motion|proper motion]] gives $v_t = 4.74\mu d$.

**In plain words.** Stars move. The part of a star's motion towards or away from us shows up as a Doppler shift in its spectrum: lines shift to longer wavelengths (redshift) if it is moving away and shorter (blueshift) if it is approaching, with $\Delta\lambda/\lambda = v/c$.

The part across the sky shows up as proper motion, a slow change in position measured in arcseconds per year. Multiply proper motion by distance to get the sideways speed. Combine the two speeds with Pythagoras to get the star's full velocity through space.

> [!why] Why it matters
> Needed for binary stars, exoplanets and galaxy dynamics.

## Distance ladder (2.7)
- Radar → parallax → main-sequence fitting → Cepheids → Tully–Fisher → SN Ia → Hubble's law.
- $d(\text{pc}) = 1/p('')$.

**In plain words.** Distances are the hardest thing to measure in astronomy, so we build a "ladder". The first rung is parallax: as Earth goes round the Sun, nearby stars appear to shift slightly against distant ones. The shift angle $p$ in arcseconds gives the distance in parsecs as $d = 1/p$.

Parallax only works for fairly nearby stars. Those stars calibrate "standard candles" whose luminosity we can work out, such as Cepheid variables, whose pulsation period tells you their luminosity. Cepheids then calibrate even brighter candles, such as type Ia supernovae, which reach across the Universe. Every rung depends on the one below, so errors carry upwards.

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
