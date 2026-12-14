---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "simple"
tags: ["oc/ch13", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] **Simple** [[13 Derivations|Derivations]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Simple Notes|◀ 12]] [[14 Simple Notes|14 ▶]]

# 13 · Simple Models of Stars (simple)

> [!lede]
> Short notes for chapter 13: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 13, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 13})
```

> [!oneline] In one sentence
> Pressure stops a half-hour collapse; hydrostatic balance gives $P_c \sim 2GM\bar\rho/R$ and $T_c \sim GM\bar m/kR \approx 10^7$ K; fusion fixes $T_c$, so $R \propto M$; radiation diffuses out in $R^2/\ell c$, giving $L \propto M^3$.

## Free fall (13.1)
- [[13 Definitions#Free-fall time|Free-fall time]] $\tfrac\pi2\sqrt{R^3/2GM}$ ≈ 30 min for the Sun.

## Hydrostatic balance (13.2)
- [[13 Definitions#Hydrostatic equilibrium|$dP/dr = -GM_r\rho/r^2$]]; $P_c \approx 2GM\bar\rho/R \approx 5\times10^{14}$ Pa.

## Central temperature (13.3)
- $T_c \approx GM\bar m/kR \approx 1.2\times10^7$ K; [[13 Definitions#Mean molecular weight|$\mu$]] = 0.5 for ionised H.
- [[13 Definitions#Virial theorem|Virial theorem]]: contracting stars heat up.

## R ∝ M (13.4)
- Fusion thermostat fixes $T_c$.

## Radiative diffusion (13.5)
- [[13 Definitions#Random walk|Random walk]]: $\sqrt N\ell$; escape time $R^2/\ell c \approx 50\,000$ yr.

## L ∝ M³ and convection (13.6–13.8)
- $L \sim acT_c^4R\ell \propto M^3$.
- Convective envelope in the Sun, convective cores in massive stars.

> [!why] Why it matters
> These order-of-magnitude arguments explain the main sequence's key trends without a computer, and show which physics controls a star.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 13})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
