---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 10
page: "simple"
tags: ["oc/ch10", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] **Simple** [[10 Derivations|Derivations]] [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Simple Notes|◀ 9]] [[11 Simple Notes|11 ▶]]

# 10 · The Message in a Spectrum (simple)

> [!lede]
> Short notes for chapter 10: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 10, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 10, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 10})
```

> [!oneline] In one sentence
> Discrete energy levels give each element its line pattern; temperature (not composition) sets which lines are strong, giving OBAFGKM; shifts and widths give motion, temperature and pressure; thin nebulae show emission lines.

## Lines and quantum atoms (10.1–10.3)
- Classical atoms would collapse; quantised levels and a [[10 Definitions#Ground state|ground state]] keep them stable.
- $E_n = -13.6/n^2$ eV; Rydberg formula; Hα 656 nm.

**In plain words.** When sunlight is spread into a rainbow with a good spectrograph, it is crossed by thousands of dark lines, first mapped by Fraunhofer. Each line is a wavelength where atoms in the Sun's outer layers have absorbed light.

Matching these lines to laboratory spectra told us what the Sun is made of, without ever going there. The same trick works for every star and galaxy, so spectra are the main way astronomers measure composition, temperature, pressure and motion.

**In plain words.** Classical physics says an electron orbiting a nucleus should radiate continuously and spiral inwards in a fraction of a second, and atoms should give smeared-out spectra. Real atoms are stable and give sharp lines.

Quantum theory fixes this: electrons can only have certain energies, and they jump between them, emitting or absorbing photons of exactly the energy difference. Sharp lines are direct evidence for these quantised energy levels.

**In plain words.** For hydrogen the energy levels are $E_n = -13.6/n^2$ eV, so the wavelength of any line can be calculated from $1/\lambda = R(1/n_1^2 - 1/n_2^2)$. The Balmer series, ending on level 2, sits in visible light; Hα (3 to 2) at 656 nm is the famous red line.

Other atoms have more complicated ladders, but every line has a fixed laboratory wavelength. Comparing observed with laboratory wavelengths is what lets us measure Doppler shifts and redshifts.

## Spectral sequence (10.4)
- [[10 Definitions#Spectral class|OBAFGKM]], hot to cool; Sun G2 at 5800 K.
- Payne (1925): stars are ~75% H, ~24% He.

**In plain words.** Stars are sorted into spectral types O, B, A, F, G, K, M, from hottest (about 40 000 K) to coolest (about 3000 K), each split into 0–9. The Sun is G2. Cooler still are the brown-dwarf types L, T and Y.

Each type has a recognisable pattern: ionised helium in O stars, strong hydrogen in A stars, many metal lines in G stars like the Sun, and molecular bands such as titanium oxide in M stars. The sequence is a temperature sequence, not a composition sequence.

## Temperature and line strength (10.5)
- [[10 Definitions#Boltzmann equation|Boltzmann]] excitation and [[10 Definitions#Saha equation|Saha]] ionisation; Balmer lines peak in A stars.

**In plain words.** Most stars have nearly the same composition, so why do their spectra look so different? Temperature decides which energy levels are occupied and which atoms are ionised. The Boltzmann equation gives how many atoms sit in each level; the Saha equation gives how many are ionised.

Hydrogen Balmer lines are the classic example. They need hydrogen with electrons in level 2. Cool stars have almost all hydrogen in level 1, while very hot stars have most hydrogen ionised, so Balmer lines peak in between, in A stars at about 10 000 K.

## Line shapes (10.6)
- Equivalent width; Doppler shift $v/c$; thermal, pressure and natural broadening; Zeeman splitting.

**In plain words.** Spectral lines are not infinitely thin. Atoms moving randomly in hot gas Doppler-shift their light a little each way, widening the line (thermal broadening). Collisions in dense gas also widen lines (pressure broadening), and a spinning star broadens them further.

A shift of the whole line gives the star's motion along our line of sight: $\Delta\lambda/\lambda = v/c$. Narrow lines in giant stars, compared with wide lines in dwarfs of the same temperature, reveal their low surface gravity.

## Nebulae and photospheres (10.7–10.8)
- Low density → photons escape → emission lines and forbidden lines.
- [[10 Definitions#Photosphere|Photosphere]] at $\tau \approx 1$; limb darkening shows temperature rising inward.

**In plain words.** Glowing clouds of gas (nebulae) show bright emission lines instead of a continuous spectrum. Hot stars ionise them, and as electrons recombine they cascade down the levels, emitting lines like red Hα.

Nebulae also show "forbidden" lines, such as green [O III]. These transitions are so slow that in dense gas collisions knock the atom out of its excited state first. In the near-vacuum of space there are almost no collisions, so atoms have time to emit them.

**In plain words.** A star has no solid surface. The "surface" we see, the photosphere, is simply the depth from which light can escape, where the optical depth outwards is about 1. Below it the gas is opaque; above it the gas is thin enough to let light through.

Absorption lines form just above, in cooler layers. Looking at the edge of the Sun we look in at a slant and only see shallower, cooler layers, so the edge looks darker (limb darkening).

> [!why] Why it matters
> Nearly everything we know about a star's temperature, composition, motion and magnetic field is read from its spectrum.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 10})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 10, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
