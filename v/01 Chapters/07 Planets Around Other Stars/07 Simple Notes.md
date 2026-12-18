---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "simple"
tags: ["oc/ch07", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] **Simple** [[07 Derivations|Derivations]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Simple Notes|◀ 6]] [[08 Simple Notes|8 ▶]]

# 7 · Planets Around Other Stars (simple)

> [!lede]
> Short notes for chapter 7: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 7, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 7})
```

> [!oneline] In one sentence
> Doppler wobble gives $P$, $e$ and $m_p\sin I$; transits give $(R_p/R_\star)^2$ and, with $\sin I \approx 1$, the true mass and density; the planets found are biased to big, close-in ones.

## Seeing exoplanets (7.1)
- Earth twin is $\sim10^{-10}$ as bright as its star; [[07 Definitions#Direct imaging|direct imaging]] only for young, hot, wide planets.

**In plain words.** Seeing a planet around another star is like spotting a firefly next to a lighthouse from hundreds of kilometres away. In visible light an Earth-like planet is about ten billion times fainter than its star, and it sits a tiny fraction of an arcsecond away from it.

So most exoplanets are found indirectly, by the effects they have on their star: a wobble, a dimming, or a brief brightening. Direct images are possible only for large, young, hot planets far from their stars, using special optics that block the starlight.

## Doppler method (7.2)
- $K \approx (2\pi G/P)^{1/3}m_p\sin I/m_\star^{2/3}$; Earth 9 cm s⁻¹, Jupiter 12.5 m s⁻¹.
- Gives [[07 Definitions#Minimum mass|minimum mass]] and eccentricity.

**In plain words.** A planet and its star both orbit their shared centre of mass, so the star makes a small circle too. When the star moves towards us its spectrum shifts to the blue, and away from us to the red. Measuring this regular wobble with very precise spectrographs gives the planet's period, and its size gives the planet's mass.

The signal is small: Jupiter moves the Sun at about 13 m s⁻¹, Earth only about 9 cm s⁻¹. Because we only see the motion along our line of sight, we get $M\sin i$, a minimum mass, unless we know the orbit's tilt.

## Transits (7.3)
- Depth $(R_p/R_\star)^2$: Earth 84 ppm, Jupiter 1%.
- [[07 Definitions#Transit probability|Probability]] $R_\star/a$; duration 13 h for Earth.
- Transit + Doppler = true mass, radius, density.

**In plain words.** If a planet's orbit is lined up edge-on to us, it passes in front of its star once per orbit and blocks a small fraction of the light. The dip has depth $(R_p/R_*)^2$, so it gives the planet's size: Jupiter dims the Sun by 1%, Earth by just 0.008%.

Repeated dips give the period, and Kepler's third law then gives the orbit size. Space telescopes such as Kepler and TESS found thousands of planets this way. Light passing through the planet's atmosphere during transit can even reveal its gases.

## Microlensing and astrometry (7.4)
- Lensing spike from a planet; astrometric wobble $\alpha = (m_p/m_\star)(a/d)$.

**In plain words.** Microlensing uses gravity as a lens. When a star passes almost exactly in front of a more distant one, its gravity bends and focuses the background light, brightening it for a few weeks. A planet around the lensing star can add a short extra spike. It finds planets far from their stars, but each event happens only once.

Astrometry measures the star's sideways wobble on the sky rather than its speed. It needs extremely precise positions, which the Gaia satellite provides.

## Surprises (7.5–7.6)
- Expected circular, coplanar, rocky-in giants-out.
- Found [[07 Definitions#Hot Jupiter|hot Jupiters]], compact multis, high eccentricities; explained by migration and selection effects.
- Close-in orbits circularised by tides.

**In plain words.** Before 1995, astronomers expected other planetary systems to look like ours: small rocky planets close in, giants far out, all on near-circular orbits. That expectation came from how we thought our Solar System formed, with giants growing beyond the snow line.

It also set what surveys looked for and how long they ran. So the first discoveries were a real surprise.

**In plain words.** The first planet found around a Sun-like star, 51 Pegasi b, was a Jupiter-mass planet orbiting in just four days, much closer than Mercury. These "hot Jupiters" showed that giant planets can migrate inwards after forming.

Since then we have found eccentric giants, planets around binary stars, and above all lots of "super-Earths" and "mini-Neptunes", sizes between Earth and Neptune that our Solar System does not have at all. Our system turns out to be just one of many possible arrangements, and some of the most common types are missing from it.

## Habitable zone (7.7)
- Liquid water; distance $\propto\sqrt L$.

**In plain words.** The habitable zone is the range of distances from a star where a planet with an atmosphere like Earth's could have liquid water on its surface. Too close and water boils away; too far and it freezes.

Because the flux a planet receives is $L/4\pi d^2$, the zone sits at a distance proportional to $\sqrt{L}$. Around dim red dwarfs it is very close in, where planets may be tidally locked and blasted by flares. Being in the zone does not mean a planet has life, only that liquid water is possible.

> [!why] Why it matters
> These methods turned planets from a single example (our Solar System) into a population of thousands.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 7})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
