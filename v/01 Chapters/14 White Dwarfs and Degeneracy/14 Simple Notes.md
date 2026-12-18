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

**In plain words.** When a star like the Sun runs out of fuel, it can no longer make heat to keep its gas pressure up. Normally that would mean collapse, contracting and heating forever. Yet white dwarfs, the leftover cores of such stars, sit stable for billions of years with no fuel at all.

Something other than heat must be holding them up. That something is quantum mechanics.

## Degeneracy pressure (14.2)
- $\Delta p \sim \hbar n^{1/3}$ → [[14 Definitions#Degeneracy pressure|$P \sim \hbar^2n^{5/3}/m$]]; electrons dominate; $T$-independent.

**In plain words.** Electrons are fermions: no two can share the same state. When you squeeze them very close together, most low-energy states are already taken, so electrons are forced into higher and higher momentum states. Their motion creates a pressure, degeneracy pressure, that exists even at absolute zero.

It depends on density, not temperature: roughly $P \propto \rho^{5/3}$. Because it comes from the exclusion principle and the uncertainty principle, cooling the star does nothing to weaken it.

## Mass–radius (14.3–14.4)
- $R \propto M^{-1/3}$; $1\,M_\odot$ → 5800 km.
- Density 2 t cm⁻³; $g \approx 4\times10^6$ m s⁻²; gravitational redshift.

**In plain words.** Balance degeneracy pressure against gravity and you get a strange result: more massive white dwarfs are smaller, with $R \propto M^{-1/3}$. Adding mass increases gravity, so the star must squeeze its electrons harder to push back, and it shrinks.

A typical white dwarf has about 0.6 solar masses packed into a ball the size of Earth.

**In plain words.** White dwarfs are extreme. Their density is about $10^9$ kg m⁻³, so a teaspoonful would weigh several tonnes. Surface gravity is about 100 000 times Earth's.

They start very hot, over 100 000 K, but they are so small that they radiate little power. They slowly cool over billions of years, fading from white to red. The coolest ones show the age of the oldest parts of the Galaxy.

## Formation (14.5)
- Helium core heats on contraction (negative heat capacity) → red giant → [[14 Definitions#Planetary nebula|planetary nebula]] → C–O white dwarf → cooling.

**In plain words.** Stars below about eight solar masses end as white dwarfs. After their red-giant phases, the carbon–oxygen core is too small to get hot enough for further fusion. The star sheds its outer layers in winds and as a glowing planetary nebula, and the hot core is left exposed.

The Sun will do this in about 5 billion years, leaving a white dwarf of about 0.5–0.6 solar masses.

## Chandrasekhar limit (14.6)
- Relativistic $P \sim \hbar cn^{4/3}$; $R$ cancels; [[14 Definitions#Chandrasekhar limit|$M_\text{Ch} \approx 1.4\,M_\odot$]].

**In plain words.** In heavier white dwarfs, the electrons are squeezed so hard that they move close to the speed of light. Then degeneracy pressure stiffens more slowly with density, $P \propto \rho^{4/3}$, and it can no longer keep up with gravity as the star shrinks.

Above about 1.4 solar masses, the Chandrasekhar limit, no white dwarf can exist. A white dwarf pushed over the limit by gaining mass from a companion ignites runaway carbon fusion and explodes as a type Ia supernova.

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
