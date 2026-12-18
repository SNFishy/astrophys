---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "simple"
tags: ["oc/ch15", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] **Simple** [[15 Derivations|Derivations]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Simple Notes|◀ 14]] [[16 Simple Notes|16 ▶]]

# 15 · When Stars Grow Old (simple)

> [!lede]
> Short notes for chapter 15: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 15, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 15})
```

> [!oneline] In one sentence
> Cores climb $\rho_c \propto T_c^3/M^2$, pausing to burn H ($10^7$ K), He ($10^8$ K) and heavier fuels; light cores get stopped by degeneracy (brown or white dwarfs) while heavy ones burn to iron and collapse; the surface shows main sequence → red giant → horizontal branch → AGB → white dwarf.

## Star formation (15.1)
- [[15 Definitions#Jeans mass|Jeans mass]]; fragmentation; protostar on [[15 Definitions#Hayashi track|Hayashi track]].

**In plain words.** Stars are born in cold, dense clouds of molecular gas, at about 10–20 K. A cloud collapses if its gravity beats the gas pressure, which happens above the Jeans mass. Cold, dense clouds have small Jeans masses, so they collapse and break into many pieces, forming clusters of stars.

As a fragment collapses it spins faster and flattens into a disc around a central protostar, which heats up by contracting. When its core reaches about ten million kelvin, hydrogen fusion starts and a main-sequence star is born. The leftover disc can form planets.

## Core track (15.2–15.3)
- Slope 3 line; ignition lines; [[15 Definitions#Degeneracy boundary|degeneracy boundary]] slope 3/2 then 3; radiation zone limits stars to ~100 $M_\odot$.

**In plain words.** A useful way to follow a star's life is to track its core on a graph of density against temperature. As the core contracts it gets denser and hotter, and moves up the graph. When it reaches the temperature for a fuel to ignite, fusion stops the contraction for a while.

After each fuel runs out the core contracts again and heats further, until either the next fuel ignites or the core becomes degenerate and stops heating. The path depends mainly on the star's mass.

**In plain words.** Two zones on that graph matter. In the degenerate zone, electron degeneracy pressure takes over, so the core stops heating as it contracts. Low-mass stars enter it before igniting carbon, so they end as white dwarfs. In the radiation-dominated zone, radiation pressure becomes important, which only matters for very massive stars.

Whether a core hits the degenerate zone before reaching the next ignition temperature decides how far fusion goes.

## Fates (15.4)
- < 0.08 $M_\odot$ brown dwarf; ~1 $M_\odot$ white dwarf; > 8 $M_\odot$ iron core collapse.

**In plain words.** Mass decides fate. Below about 0.5 solar masses, stars never ignite helium and become helium white dwarfs (none has had time to yet). Between about 0.5 and 8 solar masses, stars burn helium and end as carbon–oxygen white dwarfs. Above about 8, the core burns all the way to iron, collapses, and explodes as a supernova, leaving a neutron star or black hole.

More massive stars also live shorter lives, from trillions of years for red dwarfs to a few million for the most massive stars.

## Sun-like evolution (15.5)
- [[15 Definitions#Red giant branch|Red giant]] (shell burning) → [[15 Definitions#Helium flash|helium flash]] → [[15 Definitions#Horizontal branch|horizontal branch]] → [[15 Definitions#Asymptotic giant branch|AGB]] → planetary nebula + white dwarf.

**In plain words.** When the Sun's core runs out of hydrogen, hydrogen keeps burning in a shell around it. The core contracts and heats, the envelope swells, and the Sun becomes a red giant hundreds of times bigger. Then helium ignites in the core, explosively in a "helium flash" because the core is degenerate.

Later, with helium also exhausted in the core, both helium and hydrogen burn in shells (the asymptotic giant branch). Strong winds strip the envelope, making a planetary nebula, and the core becomes a white dwarf.

## Massive stars and clusters (15.6–15.7)
- Onion-skin shells; Si burning lasts a day.
- [[15 Definitions#Main-sequence turn-off|Turn-off]] age $10\text{ Gyr}(M_\text{TO}/M_\odot)^{-2.5}$.

**In plain words.** Massive stars burn through fuels quickly: hydrogen, then helium, carbon, neon, oxygen and silicon, each faster than the last. The final silicon burning takes about a day. Older fuels keep burning in shells, so the star builds an onion-skin structure with iron at the centre.

Iron cannot release energy by fusion, so once the iron core is too massive to be supported it collapses. Massive stars also lose a lot of mass in winds, which affects what they leave behind.

**In plain words.** All stars in a cluster formed at about the same time and distance, but with different masses. Over time the most massive stars leave the main sequence first, so the main sequence "peels off" from the top. The point where it turns off tells you which masses have just used up their hydrogen, and so the cluster's age.

Young open clusters still have blue stars; old globular clusters turn off below the Sun's mass, showing ages of about 12 billion years.

> [!why] Why it matters
> Stellar evolution explains the HR diagram, the ages of clusters and the origin of white dwarfs, neutron stars, black holes and the chemical elements.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 15})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
