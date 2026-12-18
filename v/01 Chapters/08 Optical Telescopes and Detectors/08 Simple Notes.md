---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 8
page: "simple"
tags: ["oc/ch08", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] **Simple** [[08 Derivations|Derivations]] [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Simple Notes|◀ 7]] [[09 Simple Notes|9 ▶]]

# 8 · Optical Telescopes and Detectors (simple)

> [!lede]
> Short notes for chapter 8: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 8, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 8})
```

> [!oneline] In one sentence
> Big telescopes collect more photons ($S/N = \sqrt N$), resolve finer detail ($1.22\lambda/D$) if they beat the 1″ seeing, and feed spectrographs ($R = \lambda/\Delta\lambda$) and fast cameras.

## Purpose (8.1)
- Light, direction, wavelength, time and polarisation, not magnification.

**In plain words.** A research telescope is not really about magnification. Its two main jobs are to collect as much light as possible, so faint things can be seen, and to separate fine detail. Both get better with a bigger main mirror.

It also feeds instruments: cameras that make images, spectrographs that split light into wavelengths, and fast detectors that time changes. Each is a way of turning a few photons into physics.

## Collecting light (8.2)
- [[08 Definitions#Light-gathering power|Light-gathering power]] $(D_o/D_p)^2$; gain $5\log(D_o/D_p)$ magnitudes.
- Mirrors beat lenses: no chromatic aberration.

**In plain words.** The light a telescope collects is proportional to the area of its mirror, $\pi D^2/4$. Double the diameter and you collect four times as much light, so you can reach fainter objects or finish the same observation in a quarter of the time.

That is why telescopes keep getting bigger, from the 2.4 m Hubble to 8–10 m ground telescopes and the coming 39 m Extremely Large Telescope. Modern detectors (CCDs) record most of the photons that arrive, so mirror size really does decide sensitivity.

## Poisson noise (8.3)
- $\sigma = \sqrt N$, so $S/N = \sqrt N$, or $N/\sqrt{N + N_\text{sky}}$.

**In plain words.** Photons arrive at random, like raindrops on a roof. If you expect $N$ photons in an exposure, the actual number scatters by about $\sqrt N$. So your signal-to-noise ratio is about $N/\sqrt N = \sqrt N$.

To double the signal-to-noise you need four times as many photons: four times the exposure, or a mirror twice as wide. Sky glow and detector noise add their own random photons, making faint objects harder still.

## Resolution (8.4)
- [[08 Definitions#Rayleigh criterion|Rayleigh]] $1.22\lambda/D$; [[08 Definitions#Seeing|seeing]] ≈ 1″; fixes: space or [[08 Definitions#Adaptive optics|adaptive optics]].

**In plain words.** Even a perfect mirror cannot focus a star to a point, because light diffracts through the opening. The image is a small disc with faint rings, and two stars closer than about $1.22\lambda/D$ radians blur together.

On the ground, turbulent air ("seeing") usually blurs images to about 1 arcsecond, much worse than a big mirror's diffraction limit. Space telescopes avoid this, and adaptive optics uses a fast-bending mirror to undo the turbulence in real time.

## Optics (8.5)
- $M = f_o/f_e$; field $D/f_o$; plate scale $206265/f_o$.

**In plain words.** Early telescopes used lenses (refractors), but lenses bring different colours to slightly different focuses (chromatic aberration), absorb light and sag when large. Mirrors (reflectors) reflect all colours the same way and can be supported from behind, so every large telescope today uses mirrors.

The focal ratio, focal length divided by diameter, controls how big and how bright the image is. Curved mirrors must be shaped very precisely to avoid blur such as spherical aberration.

## Spectroscopy (8.6)
- Grating $d\sin\theta = n\lambda$; $R = \lambda/\Delta\lambda$; velocity precision $c/R$.

**In plain words.** A spectrograph spreads light out by wavelength, using a prism or, more often, a diffraction grating. Its resolving power $R = \lambda/\Delta\lambda$ says how finely it can separate wavelengths; for a grating $R = nN$, the order times the number of lines lit up.

High resolution lets you measure tiny Doppler shifts (for exoplanets) or the shapes of lines. The cost is light: spreading the light thinly over many pixels means you need longer exposures or bigger telescopes.

## Timing and magnitudes (8.7–8.8)
- Exposure from μs to hours; $m = -2.5\log(F/F_\text{Vega})$.

**In plain words.** Some objects change quickly: pulsars flash many times a second, flares rise in minutes, eclipses last hours. Temporal resolution is how finely you can time these changes, and it needs detectors that read out quickly and enough photons in each short slice.

Timing is powerful because a source cannot vary much faster than light can cross it. A flicker in a day means the source is less than a light-day across.

**In plain words.** To turn counts on a detector into a magnitude, you compare with stars of known brightness, or use the telescope's known sensitivity. The instrumental magnitude is $-2.5\log_{10}$ of the count rate, plus a "zero point" that fixes the scale.

Corrections are needed for the atmosphere (more air near the horizon dims stars more) and for the filter used. With this, you can measure apparent magnitudes and then, with distances, luminosities.

> [!why] Why it matters
> Every number in astrophysics comes from counting photons, and the noise and resolution limits here set what we can measure.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 8})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
