---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "simple"
tags: ["oc/ch14", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] **Simple** [[14 Derivations|Derivations]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Simple Notes|◀ 13]] [[15 Simple Notes|15 ▶]]

# 14 · White Dwarfs and Degeneracy (simple)

> [!lede]
> Short notes for chapter 14: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 14, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 14})
```

> [!oneline] In one sentence
> Dead cores are held up by electron degeneracy pressure ($\hbar^2n^{5/3}/m_e$, independent of $T$), giving Earth-sized white dwarfs that shrink as mass grows ($R \propto M^{-1/3}$) up to the $1.4\,M_\odot$ Chandrasekhar limit.

## No power source (14.1)
- [[14 Definitions#Pauli exclusion principle|Pauli]] forbids electrons sharing states.

## Degeneracy pressure (14.2)
- $\Delta p \sim \hbar n^{1/3}$ → [[14 Definitions#Degeneracy pressure|$P \sim \hbar^2n^{5/3}/m$]]; electrons dominate; $T$-independent.

## Mass–radius (14.3–14.4)
- $R \propto M^{-1/3}$; $1\,M_\odot$ → 5800 km.
- Density 2 t cm⁻³; $g \approx 4\times10^6$ m s⁻²; gravitational redshift.

## Formation (14.5)
- Helium core heats on contraction (negative heat capacity) → red giant → [[14 Definitions#Planetary nebula|planetary nebula]] → C–O white dwarf → cooling.

## Chandrasekhar limit (14.6)
- Relativistic $P \sim \hbar cn^{4/3}$; $R$ cancels; [[14 Definitions#Chandrasekhar limit|$M_\text{Ch} \approx 1.4\,M_\odot$]].

> [!why] Why it matters
> Degeneracy pressure decides the fate of every star: below 1.4 solar masses a gentle white dwarf, above it collapse.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 14})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
