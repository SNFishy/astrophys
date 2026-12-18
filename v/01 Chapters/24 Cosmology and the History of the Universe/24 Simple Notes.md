---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 24
page: "simple"
tags: ["oc/ch24", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] **Simple** [[24 Derivations|Derivations]] [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Simple Notes|◀ 23]]

# 24 · Cosmology and the History of the Universe (simple)

> [!lede]
> Short notes for chapter 24: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 24, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 24, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 24})
```

> [!oneline] In one sentence
> Space expands as $a(t)$ with $1 + z = 1/a$ and $H^2 = 8\pi G\rho/3 - kc^2/a^2$; the flat Universe is 5% baryons, 26% dark matter and 69% dark energy, 13.8 Gyr old, with the CMB (2.725 K, $z \approx 1100$) and BBN ($Y = 0.25$) as fossils of its hot start.

## Expansion (24.1)
- [[24 Definitions#Cosmological principle|Cosmological principle]]; [[24 Definitions#Scale factor|scale factor]]; $H = \dot a/a$; [[24 Definitions#Cosmological redshift|$1 + z = 1/a$]].

**In plain words.** The cosmological principle says that, on large enough scales, the Universe looks the same everywhere and in every direction. It is supported by galaxy surveys and the very smooth microwave background.

With that, expansion can be described by a single number, the scale factor, which says how much distances have grown. Redshift measures it directly: light stretched by $1+z$ left when the Universe was that many times smaller.

## Dynamics (24.2–24.3)
- [[24 Definitions#Friedmann equation|Friedmann equation]]; [[24 Definitions#Critical density|$\rho_c$]] $= 3H^2/8\pi G$; $\rho_m \propto a^{-3}$, $\rho_r \propto a^{-4}$.
- [[24 Definitions#Dark energy|Dark energy]] from supernovae; $D_L = (1+z)D_C$, $D_A = D_C/(1+z)$.

**In plain words.** The Friedmann equation links the expansion rate to what the Universe contains. Think of it as an energy balance: the motion of expansion against the gravity of everything inside.

Matter, radiation and dark energy dilute at different rates as space grows, so each dominates at a different era: radiation first, then matter, now dark energy. Curvature depends on whether the total density matches the critical value; measurements show it is very close to flat.

**In plain words.** In 1998 distant Type Ia supernovae turned out fainter than expected, meaning the expansion is speeding up. Something with negative pressure is causing it, called dark energy, and it makes up about 70% of the Universe today.

Because space expands while light travels, "distance" has several meanings in cosmology. Luminosity distance, angular-diameter distance and comoving distance all differ at high redshift, and choosing the right one matters.

## CMB (24.4)
- [[24 Definitions#Recombination|Recombination]] at 3000 K, $z \approx 1100$; dipole; acoustic peaks show flatness.

**In plain words.** The cosmic microwave background is light left over from when the Universe was about 380,000 years old and cooled enough for atoms to form. Before that, photons were trapped by free electrons. Afterwards they streamed freely and have been stretching ever since, now at 2.7 K.

It is an almost perfect blackbody. Its tiny temperature ripples, one part in 100,000, record sound waves in the early plasma and pin down the age, contents and geometry of the Universe.

## BBN and inflation (24.5–24.6)
- $n/p \to 1/7$; $Y = 0.25$; D/H gives $\Omega_b$; [[24 Definitions#Inflation|inflation]] solves horizon and flatness.

**In plain words.** In the first few minutes the Universe was hot enough for nuclear fusion. Protons and neutrons combined, and nearly all neutrons ended up in helium-4, giving about 25% helium by mass, with traces of deuterium, helium-3 and lithium.

The amounts depend on the density of normal matter. Matching observed deuterium gives the same answer as the CMB, a strong test of the hot Big Bang and a reason we know most matter is dark.

**In plain words.** The simple Big Bang has puzzles. Why is the CMB the same temperature in regions that could never have been in contact? Why is space so flat? Inflation proposes a brief burst of extremely rapid expansion in the first tiny fraction of a second.

That stretched a small, uniform patch into our whole observable Universe and flattened it. Quantum fluctuations were stretched too, becoming the seeds of all later structure.

## Structure (24.7–24.8)
- Dark ages, first stars, [[24 Definitions#Reionisation|reionisation]] at $z \approx 6$–7, cosmic noon; open questions.

**In plain words.** After the CMB was released, there were no stars yet: the dark ages. Gravity slowly pulled dark matter and gas into clumps, and the first stars and galaxies lit up a few hundred million years later.

Their ultraviolet light re-ionised the hydrogen between galaxies, finishing about a billion years in. Galaxies then grew by merging and accreting gas, building the structures we see today.

**In plain words.** The standard model of cosmology fits the data well, but it leans on things we do not understand. We do not know what dark matter or dark energy are, or what drove inflation.

There are also tensions in the numbers, such as the Hubble constant measured nearby being higher than inferred from the CMB. Whether that hints at new physics or hidden errors is one of today's big open questions.

> [!why] Why it matters
> Cosmology ties together everything in this course, from nuclear physics to dark matter, into one history of the Universe that can be tested with precise numbers.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 24})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 24, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
