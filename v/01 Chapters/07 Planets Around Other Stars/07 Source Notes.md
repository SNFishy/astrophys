---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "source"
tags: ["oc/ch07", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> **Source** [[07 Simple Notes|Simple]] [[07 Derivations|Derivations]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Source Notes|◀ 6]] [[08 Source Notes|8 ▶]]

# 7 · Planets Around Other Stars

> [!lede]
> The full notes for chapter 7, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 7, strip: true})
```

> [!hero] Chapter 7 · Source Notes
> Written for this site in plain words from Winn lecture 14; Norton §2.13, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 7})
```

## Contents
[[#7.1 Why exoplanets are hard to see|7.1]] · [[#7.2 The Doppler (radial velocity) method|7.2]] · [[#7.3 The transit method|7.3]] · [[#7.4 Microlensing and astrometry|7.4]] · [[#7.5 Expectations from the Solar System|7.5]] · [[#7.6 What we found instead|7.6]] · [[#7.7 The habitable zone|7.7]]

## 7.1 Why exoplanets are hard to see

> [!sec]- Read 7.1
> - An **exoplanet** (extrasolar planet) orbits a star other than the Sun. The first around a Sun-like star, 51 Pegasi b, was found in 1995.
> - **Direct imaging** means photographing the planet as a separate point of light. It is very hard: an Earth twin reflects only about $10^{-10}$ of its star's light and sits a fraction of an arcsecond from it.
> - Direct imaging works best for young, hot, massive planets far from their star, observed in the **infrared** where the contrast is less extreme.
> - So most exoplanets are found **indirectly**, through their effect on the star: the Doppler wobble, transits, microlensing and astrometry.


## 7.2 The Doppler (radial velocity) method

> [!sec]- Read 7.2
> - Star (mass $m_\star$) and planet (mass $m_p$) both orbit their **centre of mass**: $m_\star a_\star = m_pa_p$.
> - The star's spectrum shows absorption lines that shift back and forth as it moves towards and away from us; the planet is too faint to see in the spectrum.
> - For a circular orbit, the star's **radial velocity amplitude** is $K = \dfrac{2\pi a_\star\sin I}{P}$, where $I$ is the orbital inclination ($I = 90°$ is edge-on).
> - Using the centre of mass and Kepler's third law with $m_\star \gg m_p$:
>   $K \approx \left(\dfrac{2\pi G}{P}\right)^{1/3}\dfrac{m_p\sin I}{m_\star^{2/3}}$.
> - If the star's mass is known (from its spectral type), $K$ and $P$ give $m_p\sin I$: the **minimum mass**, because $\sin I \le 1$.
> - The shape of the velocity curve gives the **eccentricity**: a sine wave for a circular orbit, a skewed curve for an eccentric one.
> - Scale: Earth around the Sun makes $K \approx 9$ cm s⁻¹, a fractional wavelength shift of $3\times10^{-10}$, not yet detectable. Jupiter makes about 12.5 m s⁻¹, and a hot Jupiter with a 4-day orbit about 60 m s⁻¹. Present spectrographs reach about 1 m s⁻¹.
> - $K \propto m_pP^{-1/3}$, so massive planets on short orbits are easiest.


## 7.3 The transit method

> [!sec]- Read 7.3
> - When a planet crosses (**transits**) the face of its star, it blocks a fraction of the light equal to the area ratio:
>   $\dfrac{\Delta F}{F} = \left(\dfrac{R_p}{R_\star}\right)^2$.
> - Earth across the Sun: $8.4\times10^{-5}$ (84 parts per million). Jupiter: about 1%.
> - Ground-based telescopes struggle with ppm precision because of the atmosphere, so Earth-sized planets come mostly from space telescopes: **Kepler** (2009–2013, several hundred thousand stars) and **TESS** (launched 2018, brighter, nearer stars).
> - **Transit probability**: a planet's shadow sweeps a band of angular width $2R_\star/a$ across the sky; the chance that we sit in that band is
>   $p \approx \dfrac{R_\star}{a}$.
>   For Earth, $1/215 \approx 0.5\%$. For a hot Jupiter at 0.05 AU, about 9%.
> - **Maximum duration**: the time to cross the star's diameter at the orbital speed, $t \approx 2R_\star/v_p$. For Earth this is 13 hours. It scales as $P^{1/3}\rho_\star^{-1/3}$.
> - If a planet transits, the orbit is nearly **edge-on**, so $\sin I \approx 1$. Adding Doppler measurements then gives the **true mass**, and with the radius from the transit, the planet's **mean density** and likely composition.
> - Extra information: when the planet passes behind the star (**secondary eclipse**) the dip measures the planet's own glow; starlight filtered through the planet's atmosphere during transit (**transmission spectroscopy**) reveals atmospheric molecules.


## 7.4 Microlensing and astrometry

> [!sec]- Read 7.4
> - **Gravitational microlensing**: when a foreground star passes almost exactly in front of a background star, its gravity bends and focuses the background light, which brightens and fades over weeks. A planet around the lens can add a short extra **spike**, whose size and duration reveal the planet's mass and separation.
> - Microlensing finds planets at a few AU, even around faint stars, but each event happens only once.
> - **Astrometry** measures the star's tiny side-to-side wobble on the sky: angular amplitude $\alpha = a_\star/d = (m_p/m_\star)(a/d)$. Jupiter moves the Sun 0.005 AU, which seen from 10 pc is about 0.5 milliarcseconds.


## 7.5 Expectations from the Solar System

> [!sec]- Read 7.5
> Before 1995, theories were built only on the Solar System, which shows three patterns:
> 1. Planetary orbits are nearly **circular**.
> 2. Orbits are **coplanar**, within a few degrees of one plane. Both 1 and 2 point to formation in a flat, rotating disc.
> 3. **Small rocky planets lie close in and giants further out**, beyond the **snow line**. This led to the **core accretion** theory: every planet starts as a solid core, and only cores beyond the snow line (where ices add solid mass) grow big enough to capture hydrogen gas.
> - Core accretion therefore predicted giant planets on wide, decades-long orbits, hard to detect.


## 7.6 What we found instead

> [!sec]- Read 7.6
> - **Hot Jupiters**: Jupiter-sized planets with periods of a few days, orbiting at under 0.1 AU, with equilibrium temperatures over 1000 K. They occur around only about 0.5% of Sun-like stars, but they dominated early discoveries because they are the easiest to detect.
> - **Selection effects**: the detected sample is biased towards big planets on short orbits (large $K$, deep transits, high transit probability, quick to confirm). Few detections beyond 1 AU reflect detection limits, not rarity.
> - The most common detected planets are between Earth and Neptune in size (**super-Earths** and **mini-Neptunes**), with periods under a year, often in **compact multi-planet systems** such as Kepler-11, with six planets inside the orbit Venus would have. Such systems occur around about 30% of Sun-like stars and were not predicted.
> - **High eccentricities**: Doppler-detected planets have eccentricities up to about 0.9, unlike the near-circular Solar System orbits.
> - Explanations include **migration**: after forming, planets can move inwards through interactions with the gas disc, close encounters with other planets, or perturbations from passing stars. Some theorists question whether the snow line is essential.
> - **Tidal circularisation**: planets on the closest orbits tend to have circular orbits. Tidal stretching varies around an eccentric orbit; friction turns orbital energy into heat while angular momentum is conserved, and the orbit becomes circular.


## 7.7 The habitable zone

> [!sec]- Read 7.7
> - The **habitable zone** is the range of orbital distances where a planet's surface could hold liquid water.
> - From $T_\text{eq} \propto L^{1/4}a^{-1/2}$, the distance for a given temperature scales as $a \propto \sqrt{L}$: around 1 AU for the Sun, much closer for dim red dwarfs.
> - Planets in the habitable zones of red dwarfs orbit within weeks and are more likely to transit, making them prime targets.

## Key Terms

[[07 Definitions#Exoplanet|exoplanet]], [[07 Definitions#Direct imaging|direct imaging]], [[07 Definitions#Contrast ratio|contrast ratio]], [[07 Definitions#Radial velocity method|radial velocity method]], [[07 Definitions#Radial velocity|radial velocity]], [[07 Definitions#Radial velocity amplitude|radial velocity amplitude]], [[07 Definitions#Centre of mass|centre of mass]], [[07 Definitions#Orbital inclination|orbital inclination]], [[07 Definitions#Minimum mass|minimum mass]], [[07 Definitions#Transit|transit]], [[07 Definitions#Transit depth|transit depth]], [[07 Definitions#Transit probability|transit probability]], [[07 Definitions#Transit duration|transit duration]], [[07 Definitions#Light curve|light curve]], [[07 Definitions#Secondary eclipse|secondary eclipse]], [[07 Definitions#Transmission spectroscopy|transmission spectroscopy]], [[07 Definitions#Gravitational microlensing|gravitational microlensing]], [[07 Definitions#Astrometry|astrometry]], [[07 Definitions#Kepler mission|kepler mission]], [[07 Definitions#TESS|TESS]], [[07 Definitions#Hot Jupiter|hot jupiter]], [[07 Definitions#Super-Earth|super-earth]], [[07 Definitions#Mini-Neptune|mini-neptune]], [[07 Definitions#Compact multi-planet system|compact multi-planet system]], [[07 Definitions#Selection effect|selection effect]], [[07 Definitions#Core accretion|core accretion]], [[07 Definitions#Snow line|snow line]], [[07 Definitions#Planetary migration|planetary migration]], [[07 Definitions#Tidal circularisation|tidal circularisation]], [[07 Definitions#Habitable zone|habitable zone]], [[07 Definitions#Brown dwarf|brown dwarf]]

## Summary

Exoplanets are far too faint to see directly, so we find them by their effects on the star: the Doppler wobble gives the period, eccentricity and minimum mass $m_p\sin I$, a transit dip $(R_p/R_\star)^2$ gives the radius, and together they give the density; the planets found so far, like hot Jupiters and compact multi-planet systems, look nothing like the Solar System.

---
Worked problems are in [[07 Practice Questions]] and the chapter paper is [[07 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 7})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
