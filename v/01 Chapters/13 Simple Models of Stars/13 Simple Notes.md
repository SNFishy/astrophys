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

**In plain words.** If pressure suddenly vanished, a star would collapse under its own gravity. The free-fall time, about $1/\sqrt{G\rho}$, tells you how quickly: about half an hour for the Sun.

Since the Sun has been stable for billions of years, its pressure must balance gravity extremely precisely. The free-fall time also sets how fast gas clouds can collapse to form stars, around a million years for typical clouds.

## Hydrostatic balance (13.2)
- [[13 Definitions#Hydrostatic equilibrium|$dP/dr = -GM_r\rho/r^2$]]; $P_c \approx 2GM\bar\rho/R \approx 5\times10^{14}$ Pa.

**In plain words.** Hydrostatic equilibrium means every layer of a star is held up by the pressure of the gas beneath it pushing harder than the gas above. Mathematically, $dP/dr = -GM(r)\rho/r^2$: pressure falls outwards at exactly the rate needed to support the weight.

So pressure must be enormous at the centre. A rough estimate, $P_c \sim GM^2/R^4$, gives about $10^{15}$ Pa for the Sun, billions of times atmospheric pressure.

## Central temperature (13.3)
- $T_c \approx GM\bar m/kR \approx 1.2\times10^7$ K; [[13 Definitions#Mean molecular weight|$\mu$]] = 0.5 for ionised H.
- [[13 Definitions#Virial theorem|Virial theorem]]: contracting stars heat up.

**In plain words.** That central pressure comes from hot gas, $P = nkT$. Combining it with the pressure estimate gives a central temperature of about $kT \sim GMm_p/R$, roughly ten million kelvin for the Sun. This is the virial theorem at work: in a bound star, thermal energy is about half the size of the gravitational energy.

It also says that if a star loses energy it contracts and gets hotter inside, a key to how stars evolve and how fusion ignites.

## R ∝ M (13.4)
- Fusion thermostat fixes $T_c$.

**In plain words.** Every main-sequence star burns hydrogen, which needs a core temperature of about ten million kelvin. From the virial theorem, $T \propto M/R$. If $T$ is roughly fixed by the fusion "thermostat", then $M/R$ must be roughly constant, so $R \propto M$.

This simple argument explains why more massive main-sequence stars are bigger, approximately in proportion to their mass.

## Radiative diffusion (13.5)
- [[13 Definitions#Random walk|Random walk]]: $\sqrt N\ell$; escape time $R^2/\ell c \approx 50\,000$ yr.

**In plain words.** Energy made in the core must get out. In most of the Sun it travels as light, but the gas is so opaque that each photon moves only a tiny distance before being absorbed and re-emitted in a random direction. This random walk takes tens of thousands of years.

The rate depends on the opacity and on how steeply temperature falls outwards. Luminosity is roughly the energy stored in radiation divided by the time it takes to leak out.

## L ∝ M³ and convection (13.6–13.8)
- $L \sim acT_c^4R\ell \propto M^3$.
- Convective envelope in the Sun, convective cores in massive stars.

**In plain words.** Combining radiative diffusion with hydrostatic equilibrium gives a rough law $L \propto M^3$; observations give about $M^{3.5}$. Massive stars have hotter, larger interiors where radiation leaks out much faster.

Because fuel only grows in proportion to mass while luminosity grows as $M^{3.5}$, lifetime falls as $M^{-2.5}$. A 10 solar-mass star lives about 30 million years; a 0.5 solar-mass star lives far longer than the age of the Universe.

**In plain words.** When the temperature falls off too steeply for radiation to carry the energy, the gas starts to boil: hot blobs rise and cool blobs sink. This is convection. It happens in the cores of massive stars, where CNO burning is concentrated, and in the cool outer layers of Sun-like stars, where the opacity is high. The granulation on the Sun's surface is convection cells.

Full stellar models solve four equations together: hydrostatic equilibrium, mass, energy generation and energy transport. That is how computers build accurate stars.

**In plain words.** Stars range from about 0.08 to about 150 solar masses. Below 0.08, the core becomes degenerate before it is hot enough for hydrogen fusion, giving a brown dwarf. Above about 150, radiation pressure is so strong that outer layers blow away.

Most stars are near the low end. Small red dwarfs vastly outnumber massive blue stars, even though the massive ones dominate the light of young galaxies.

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
