---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "simple"
tags: ["oc/ch16", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] **Simple** [[16 Derivations|Derivations]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Simple Notes|◀ 15]] [[17 Simple Notes|17 ▶]]

# 16 · Supernovae, Neutron Stars and Pulsars (simple)

> [!lede]
> Short notes for chapter 16: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 16, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 16, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 16})
```

> [!oneline] In one sentence
> Iron cores over 1.4 $M_\odot$ collapse in half a second to 10 km neutron stars, releasing $\sim GM^2/R \approx 10^{46}$ J (99% neutrinos); spin and field are amplified by $R^{-2}$ to make pulsars, whose spin-down power $4\pi^2I\dot P/P^3$ lights nebulae.

## SN 1987A (16.1–16.2)
- 20 $M_\odot$ star; 25 neutrinos; $10^{44}$ J in light vs $10^{46}$ J in neutrinos.
- [[16 Definitions#Neutronisation|Neutronisation]] $p + e^- \to n + \nu_e$.

**In plain words.** In 1987 a star exploded in the Large Magellanic Cloud, the nearest supernova seen since telescopes were invented. Its progenitor star had been catalogued beforehand, a blue supergiant of about 20 solar masses.

Crucially, about two dozen neutrinos were caught in underground detectors a few hours before the light brightened. That confirmed the theory that a core-collapse supernova is driven by a burst of neutrinos from a newly formed neutron star.

**In plain words.** When a massive star's iron core passes about 1.4 solar masses it collapses in under a second, from Earth-size to about 20 km. Electrons are pushed into protons to make neutrons and neutrinos. The collapse stops suddenly when the core reaches nuclear density, and infalling matter rebounds.

The gravitational energy released, about $10^{46}$ J, comes out mostly as neutrinos. Only about 1% needs to be absorbed by the surrounding layers to blast them outwards, creating the explosion we see.

## Neutron stars (16.3)
- 10 km, 1.4–2 $M_\odot$, nuclear density; maximum mass 2–3 $M_\odot$.

**In plain words.** A neutron star is what remains: about 1.4 solar masses squeezed into a ball about 20 km across, with the density of an atomic nucleus, about $10^{17}$ kg m⁻³. A teaspoon would weigh about a billion tonnes.

Neutron degeneracy pressure and nuclear forces hold it up. There is a maximum mass, about 2–3 solar masses, above which nothing can stop collapse to a black hole.

## Remnants (16.4)
- Shock, explosive nucleosynthesis, Ni → Co → Fe light curve; Cas A, Crab.

**In plain words.** The explosion throws the star's layers into space at thousands of km per second, creating an expanding supernova remnant that glows for thousands of years in radio, light and X-rays as it sweeps up gas.

The ejected material is rich in elements made by fusion and in the explosion itself, including oxygen, silicon, calcium, iron and many heavier elements. Mixed into new clouds, it becomes part of later stars and planets, including the atoms in our bodies.

## Pulsars (16.5–16.7)
- [[16 Definitions#Lighthouse model|Lighthouse model]]; $\omega \propto R^{-2}$, $B \propto R^{-2}$.
- [[16 Definitions#Spin-down power|$\dot E = 4\pi^2I\dot P/P^3$]]; age $P/2\dot P$; $B \approx 3.2\times10^{15}\sqrt{P\dot P}$ T.

**In plain words.** Pulsars were discovered in 1967 as radio sources ticking with perfectly regular pulses. They are spinning neutron stars that beam radiation from their magnetic poles. Because the magnetic axis is tilted from the spin axis, the beams sweep round like a lighthouse, and we see a pulse each time one crosses Earth.

Periods range from about a millisecond to several seconds. The regularity makes pulsars superb clocks.

**In plain words.** Collapse explains both the fast spin and the strong magnetic field. Angular momentum is conserved, so shrinking from a radius of hundreds of thousands of km to 10 km makes the core spin enormously faster, like a skater pulling in their arms.

Magnetic flux is also conserved, so squeezing the field lines into a tiny area multiplies the field strength by billions, giving about $10^8$ T. Only a neutron star could spin this fast without flying apart.

**In plain words.** A spinning, magnetised neutron star acts like a dynamo, radiating energy and accelerating particles. That energy comes from its rotation, so it gradually slows down. Measuring the period and how fast it increases gives the energy loss rate.

The Crab pulsar, left by the supernova of 1054, loses energy at a rate that exactly matches the power needed to light up the surrounding Crab Nebula with synchrotron radiation.

## Types (16.8)
- Ia: exploding white dwarf, standard candle. II/Ib/Ic: core collapse.

**In plain words.** Supernovae are classified by their spectra. Type II show hydrogen lines: core collapse of massive stars that kept their hydrogen envelopes. Types Ib and Ic lack hydrogen (and Ic lacks helium): massive stars that lost their outer layers before collapsing.

Type Ia also lack hydrogen but are different: a white dwarf exploding by runaway carbon fusion, leaving no remnant. Their similar peak brightness makes them standard candles for cosmology.

> [!why] Why it matters
> Supernovae make and spread heavy elements, leave neutron stars and black holes, and Type Ia explosions measure the expansion of the Universe.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 16})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 16, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
