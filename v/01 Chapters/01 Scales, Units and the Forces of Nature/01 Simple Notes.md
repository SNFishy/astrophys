---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "simple"
tags: ["oc/ch01", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] **Simple** [[01 Derivations|Derivations]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Simple Notes|2 ▶]]

# 1 · Scales, Units and the Forces of Nature (simple)

> [!lede]
> Short notes for chapter 1: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 1, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 1})
```

> [!oneline] In one sentence
> Pick units that keep numbers near 1, think in powers of ten and power laws, and remember four forces act, with gravity winning on large scales because charges cancel and masses do not.

## Astrophysics and astronomy (1.1)
- Astronomy observes; astrophysics explains with physics.
- Began with Newton; named after photography and spectroscopy arrived.

> [!why] Why it matters
> Sets the approach of the whole course: physics laws applied to the sky.

## Units for each scale (1.2)
- [[01 Definitions#Earth radius|R⊕]] → [[01 Definitions#Solar radius|R☉]] (×109) → [[01 Definitions#Astronomical unit|AU]] (×215) → [[01 Definitions#Parsec|pc]] (×206 265) → kpc → Mpc → Gpc.
- 1 pc ≈ 3.26 ly ≈ $3.1\times10^{16}$ m.
- Nearest star 1.3 pc; galaxies 10–20 kpc wide; a few Mpc apart.

> [!why] Why it matters
> Unit conversions appear in almost every calculation.

## Powers of ten and logs (1.3)
- Multiply → add powers; divide → subtract.
- $\log(ab) = \log a + \log b$; $\log a^n = n\log a$.
- An [[01 Definitions#Order of magnitude|order of magnitude]] is a factor of 10.

> [!why] Why it matters
> Lets you estimate quickly and check answers.

## Power laws (1.4)
- Straight line on a log–log plot ⇒ [[01 Definitions#Power law|power law]] $y\propto x^a$; slope = $a$.
- Radius–mass: rocks $R\propto M^{1/3}$; gas planets $\sim M^{1/2}$; giant planets and brown dwarfs flat; stars $R \propto M$.

> [!why] Why it matters
> Scaling laws let you compare objects without full calculations.

## Units and dimensions (1.5)
- Every term in an equation must have the same [[01 Definitions#Dimensional analysis|dimensions]].
- $1\text{ eV} = 1.6\times10^{-19}$ J.

> [!why] Why it matters
> Catches algebra errors and suggests the form of an answer.

## Zooming in (1.6–1.7)
- Atom $10^{-10}$ m; nucleus $10^{-15}$ m; proton 1836 × electron mass.
- [[01 Definitions#Uncertainty principle|Uncertainty principle]] $\Delta x\Delta p \gtrsim \hbar/2$ keeps atoms from collapsing.

> [!why] Why it matters
> The same quantum ideas give degeneracy pressure in white dwarfs and neutron stars.

## Four forces (1.8–1.9)
- Gravity and EM: long range, $1/r^2$. Strong and weak: femtometre range or less.
- $F_e/F_g \approx 10^{36}$ for two protons, but charges cancel and mass does not, so gravity rules large scales.

> [!why] Why it matters
> Explains which force controls which object.

## Uncertainties (1.10)
- Random vs systematic; mean uncertainty $\sigma/\sqrt N$; counting uncertainty $\sqrt N$.

> [!why] Why it matters
> Every measured astronomical quantity has an error bar.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 1})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
