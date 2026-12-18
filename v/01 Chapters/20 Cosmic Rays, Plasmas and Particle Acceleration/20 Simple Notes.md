---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "simple"
tags: ["oc/ch20", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] **Simple** [[20 Derivations|Derivations]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Simple Notes|◀ 19]] [[21 Simple Notes|21 ▶]]

# 20 · Cosmic Rays, Plasmas and Particle Acceleration (simple)

> [!lede]
> Short notes for chapter 20: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 20, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 20, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 20})
```

> [!oneline] In one sentence
> Cosmic rays (mostly protons, $E^{-2.7}$, up to $10^{20}$ eV) are trapped by frozen-in Galactic fields for $10^7$ yr, and diffusive shock acceleration at supernova remnants gives $E^{-2}$, steepened by escape.

## Cosmic rays (20.1)
- [[20 Definitions#Spallation|Spallation]] makes Li, Be, B; [[20 Definitions#Confinement time|confinement]] $\sim10^7$ yr; knee, ankle.

**In plain words.** Cosmic rays are not rays at all but charged particles, mostly protons, with some helium and heavier nuclei and a few electrons. They hit the Earth from all directions with energies ranging from modest up to over $10^{20}$ eV.

Their numbers fall as a steep power law with energy. Because they are charged, magnetic fields scramble their paths, so their arrival directions do not point back to where they came from.

## Magnetic motion (20.2)
- [[20 Definitions#Rigidity|Rigidity]] $pc/Ze$; $r_g \approx 0.1$ pc at $10^{15}$ eV in 1 nT; [[20 Definitions#Hillas criterion|Hillas criterion]].

**In plain words.** A charged particle in a magnetic field circles with a radius set by its momentum divided by charge and field. This gyroradius decides how well the field traps it.

In the Galaxy's weak field, even very energetic protons have gyroradii much smaller than the Galaxy, so they are confined and wander for millions of years. Only the most energetic particles have gyroradii large enough to escape.

## Plasmas (20.3)
- [[20 Definitions#Debye length|Debye length]], [[20 Definitions#Plasma frequency|plasma frequency]] $8.98\sqrt{n_e}$ Hz, [[20 Definitions#Flux freezing|flux freezing]], Alfvén waves.

**In plain words.** A plasma is an ionised gas where charges move freely. It conducts so well that magnetic field lines are effectively frozen into it: where the gas goes, the field goes.

This makes magnetic fields in space tough and long-lived. Plasmas also support waves, and particles can scatter off those waves, which matters a lot for how cosmic rays travel and gain energy.

## Propagation (20.4)
- Diffusion; escape $\propto E^{-0.6}$; supernovae supply about 10% of their energy.

**In plain words.** Cosmic rays diffuse through the Galaxy like a random walk, bouncing off magnetic irregularities. Clues to how long they stay come from light elements like lithium, beryllium and boron, which are rare in stars but common in cosmic rays.

These are made when heavier cosmic-ray nuclei smash into interstellar gas. The amount made tells us how much gas they crossed, which works out to a confinement time of about 10 million years.

## Shocks and acceleration (20.5–20.7)
- Compression ratio 4; [[20 Definitions#Diffusive shock acceleration|diffusive shock acceleration]] gives $p = (r+2)/(r-1) = 2$.
- [[20 Definitions#GZK cut-off|GZK cut-off]]; air showers; neutrinos.

**In plain words.** A shock forms when something moves faster than the sound speed in a gas, like a supernova blast wave. The gas cannot get out of the way smoothly, so it jumps abruptly to higher density, pressure and temperature.

For a strong shock the gas is compressed by at most a factor of four. Shocks are everywhere in astrophysics and are the main sites where particles are accelerated.

**In plain words.** In Fermi acceleration, a particle gains energy by bouncing back and forth across a shock, scattering off magnetic irregularities on each side. Each crossing gives a small fractional energy gain, and each time there is a chance it escapes.

The balance between gain and escape naturally produces a power-law energy spectrum. For a strong shock the predicted slope is close to what we see, which is why supernova remnants are thought to make most Galactic cosmic rays.

**In plain words.** The highest-energy cosmic rays carry the energy of a hard-hit tennis ball in a single nucleus. They are too energetic to be held by our Galaxy, so they probably come from other galaxies.

Above about $5\times10^{19}$ eV, protons lose energy by colliding with CMB photons (the GZK limit). So such particles must come from within roughly 100 Mpc, which narrows the search for their sources.

> [!why] Why it matters
> Cosmic rays carry as much energy as starlight in the Galaxy, and shock acceleration explains the power-law particle spectra behind synchrotron and gamma-ray sources everywhere.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 20})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 20, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
