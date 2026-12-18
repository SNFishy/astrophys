---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "simple"
tags: ["oc/ch19", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] **Simple** [[19 Derivations|Derivations]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Simple Notes|◀ 18]] [[20 Simple Notes|20 ▶]]

# 19 · Accretion Power and X-ray Binaries (simple)

> [!lede]
> Short notes for chapter 19: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 19, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 19, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 19})
```

> [!oneline] In one sentence
> Accretion releases $\eta\dot mc^2$ with $\eta \approx GM/Rc^2$ (0.1–0.4 for neutron stars and black holes), capped at $L_E = 1.26\times10^{31}M/M_\odot$ W; discs heat to $T \propto R^{-3/4}$, X-rays near compact objects, and the mass function $PK^3/2\pi G$ weighs the hidden star.

## Efficiency (19.1)
- [[19 Definitions#Accretion efficiency|Efficiency]] $GM/Rc^2$; [[19 Definitions#Innermost stable circular orbit|ISCO]] $6GM/c^2$ gives 5.7%.

**In plain words.** Matter falling onto a compact object releases gravitational energy, which is turned into heat and radiation. The efficiency depends on how compact the object is: about $GM/Rc^2$.

For a white dwarf that is tiny, but for a neutron star it is around 10%, and near a black hole even more. Nuclear fusion manages only 0.7%, so accretion onto compact objects is the most efficient common power source in the Universe.

## Eddington limit (19.2–19.3)
- [[19 Definitions#Eddington luminosity|$L_E$]] $= 4\pi GMm_pc/\sigma_T$; neutron-star surfaces radiate X-rays at $\sim10^7$ K.

**In plain words.** Radiation pushes outward on infalling gas, because photons scatter off electrons. At a certain luminosity this push exactly balances gravity. That is the Eddington luminosity, and it is proportional to the mass.

Above it, radiation blows the gas away and shuts off the supply. So the brightness of a steadily accreting source gives a lower limit to its mass, which is a powerful tool for quasars and X-ray binaries.

**In plain words.** You can estimate the temperature of accreting gas two ways. If the energy is radiated as a blackbody from the surface, you get the luminosity spread over the area, giving millions of degrees for a neutron star.

If instead the gas is heated in a shock and does not have time to cool, each particle keeps its share of the gravitational energy, giving a much higher temperature. Real sources sit between these limits, and both put the emission in X-rays.

## Discs (19.4)
- Angular momentum removed by [[19 Definitions#Viscosity|viscosity]]; $T \propto R^{-3/4}$; [[19 Definitions#Multi-colour blackbody|multi-colour blackbody]].

**In plain words.** Gas almost always has some sideways motion, so it cannot fall straight in. It settles into a flat, spinning disc. To move inward, gas must lose angular momentum, which friction-like viscosity carries outward.

As gas spirals in it heats up, so the disc is hottest at the centre. Each ring radiates nearly like a blackbody at its own temperature, and adding them gives the disc's broad spectrum.

## Binaries and X-ray binaries (19.5–19.6)
- [[19 Definitions#Roche lobe|Roche lobe]] overflow through $L_1$; CVs, novae.
- HMXBs (wind-fed, pulsars), LMXBs (bursts, millisecond pulsars), black-hole states, microquasars.

**In plain words.** In a close binary each star has a teardrop-shaped region of gravitational control, its Roche lobe. If one star swells to fill its lobe, gas spills through the inner point onto its companion.

Mass transfer changes the orbit. Moving mass from the heavier star to the lighter one shrinks the orbit, which can make the transfer run away. Moving it the other way widens the orbit and keeps transfer gentle.

**In plain words.** X-ray binaries are pairs where a neutron star or black hole accretes from a companion. With a massive companion, gas is captured from its strong wind; with a low-mass companion, it flows through Roche-lobe overflow into a disc.

Neutron stars with strong fields channel gas to their poles, giving X-ray pulsars. Others show bursts when accreted helium ignites on the surface. Black holes show neither, which helps tell them apart.

## Weighing (19.7–19.8)
- [[19 Definitions#Mass function|Mass function]] $> 3M_\odot$ ⇒ black hole; Bondi accretion.

**In plain words.** Kepler's laws turn a binary's orbit into masses. Measuring the visible star's period and velocity gives the mass function, which is a strict lower limit on the unseen companion's mass.

If that minimum is above about 3 solar masses, the companion is too heavy to be a neutron star, so it must be a black hole. This is how the first stellar black holes, such as Cygnus X-1, were identified.

**In plain words.** If gas has almost no spin, it can fall in from all directions. An object moving through gas gathers material from a region where its gravity beats the gas's thermal and bulk motion; this is Bondi–Hoyle accretion.

The accretion rate grows as mass squared and drops steeply with speed. Spherical flow tends to be inefficient at radiating, since gas falls in fast without time to release its heat.

> [!why] Why it matters
> Accretion is the brightest engine in astrophysics, powering X-ray binaries and quasars, and the mass function gave the first proof that black holes exist.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 19})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 19, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
