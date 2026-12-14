---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 8
page: "source"
tags: ["oc/ch08", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> **Source** [[08 Simple Notes|Simple]] [[08 Derivations|Derivations]] [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Source Notes|◀ 7]] [[09 Source Notes|9 ▶]]

# 8 · Optical Telescopes and Detectors

> [!lede]
> The full notes for chapter 8, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 8, strip: true})
```

> [!hero] Chapter 8 · Source Notes
> Written for this site in plain words from Winn lecture 10; Norton §2.14.1, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 8})
```

## Contents
[[#8.1 What telescopes are for|8.1]] · [[#8.2 Collecting light|8.2]] · [[#8.3 Photon counting and Poisson noise|8.3]] · [[#8.4 Angular resolution|8.4]] · [[#8.5 Telescope optics|8.5]] · [[#8.6 Spectral resolution|8.6]] · [[#8.7 Temporal resolution|8.7]] · [[#8.8 Magnitudes from a telescope|8.8]]

## 8.1 What telescopes are for

> [!sec]- Read 8.1
> - Magnification is the least important job of a research telescope. The main jobs are to **collect more light** and to improve **angular resolution** (direction), **spectral resolution** (wavelength) and **temporal resolution** (arrival time). A fourth photon property, **polarisation** (the direction the electric field oscillates), can also be measured.
> - Think of starlight as a gentle rain of photons; a telescope is a bigger bucket.


## 8.2 Collecting light

> [!sec]- Read 8.2
> - Proxima Centauri, the nearest star, delivers about 100 photons cm⁻² s⁻¹ in visible light. The eye's pupil (about 0.2 cm²), its detection efficiency (about 10%) and its integration time (about 0.1 s) give $100\times0.2\times0.1\times0.1 = 0.2$ photons detected, so Proxima is invisible to the naked eye.
> - A telescope improves every factor: much larger area, a detector such as a **CCD** with **quantum efficiency** near 90%, and exposures as long as needed.
> - The **light-gathering power** relative to the eye is the area ratio $(D_o/D_p)^2$, where $D_o$ is the objective diameter and $D_p$ the pupil diameter. A 5 m telescope gathers 25 times more than a 1 m.
> - Gain in limiting magnitude: $\Delta m = 5\log_{10}(D_o/D_p)$. A 10 m telescope versus a 7 mm pupil gains about 16 magnitudes before even counting longer exposures.
> - The largest telescopes have doubled in size roughly every 40 years, from Galileo's small lenses to today's 10 m mirrors, with 25–40 m telescopes under construction.
> - Large telescopes use **mirrors** (reflectors) rather than lenses (refractors): mirrors can be supported from behind, need only one optical surface, and do not suffer **chromatic aberration** (different colours focusing at different points).


## 8.3 Photon counting and Poisson noise

> [!sec]- Read 8.3
> - Photons arrive at random times with a fixed average rate, like radioactive decays. The count in a fixed time follows the **Poisson distribution**: $P(k) = \dfrac{N^ke^{-N}}{k!}$, where $N$ is the expected number.
> - Its mean is $N$ and its standard deviation is $\sigma = \sqrt N$. About 68% of measurements fall within $\pm\sigma$.
> - **Signal-to-noise ratio** (best case): $S/N = N/\sqrt N = \sqrt N$. Counting 100 photons gives 10% precision; 25 photons gives 20%.
> - Light from the sky glow and unresolved neighbours adds **sky noise**: $S/N = \dfrac{N}{\sqrt{N + N_\text{sky}}}$.
> - To improve $S/N$: expose longer ($S/N \propto \sqrt t$), use a wider wavelength range, use a more efficient detector, build a bigger telescope ($N \propto D^2$), or sharpen the image to reduce $N_\text{sky}$.
> - For a source-limited observation the time to reach a given $S/N$ scales as $1/D^2$.


## 8.4 Angular resolution

> [!sec]- Read 8.4
> - Because light is a wave, a telescope cannot focus a point source to a point. The image is a **point spread function** (PSF), a central peak with faint rings (the **Airy pattern**).
> - **Rayleigh criterion**: two equal stars are just resolved when the first minimum of one falls on the peak of the other, at
>   $\theta_\text{min} = 1.22\,\dfrac{\lambda}{D}$ (in radians).
> - Examples at 0.5 μm: the eye (5 mm) gives $1.2\times10^{-4}$ rad ≈ 25″; the 2.4 m Hubble 0.05″; a 10 m telescope 0.013″.
> - **Seeing**: turbulence in the air (temperature and density fluctuations) blurs images to about 0.5–1″ even on the best mountain sites. Ground telescopes larger than about 10–20 cm are therefore usually **seeing-limited**, not diffraction-limited.
> - Two cures: put the telescope in **space** (Hubble), or use **adaptive optics**: a camera watches a bright guide star (or laser star), a computer works out the distortion, and actuators bend a deformable mirror by fractions of a micron hundreds of times a second to undo it.
> - Sharper images also improve $S/N$ by reducing the sky light mixed with the star.


## 8.5 Telescope optics

> [!sec]- Read 8.5
> - **Angular magnification** (visual use): $M = f_o/f_e$, the ratio of objective to eyepiece focal lengths.
> - **Field of view**: $\theta = D_\text{stop}/f_o$ for an eyepiece field stop, or detector size over focal length for a camera. Longer $f_o$ gives more magnification but a smaller field.
> - **Plate (image) scale**: $I = 206\,265/f_o$ arcsec per unit length (with $f_o$ in the same unit). A 10 m focal length gives about 20.6″ per mm.
> - **Focal ratio** $f/D$ sets how bright an extended image is per unit area; "fast" low-$f$ systems give wide, bright fields.


## 8.6 Spectral resolution

> [!sec]- Read 8.6
> - Our eyes see colour but cannot measure it. Telescopes sort photons by wavelength.
> - **Filters** pass a band of wavelengths (for example U, B, V, R); comparing fluxes through two filters gives a **colour index**.
> - A **spectrograph** spreads light out by wavelength. A **slit** isolates one object so that neighbouring spectra do not overlap.
> - Dispersion uses a **prism** or, more often, a **diffraction grating**: closely spaced grooves whose reflections interfere so that each wavelength leaves at its own angle, $d\sin\theta = n\lambda$, with $d$ the groove spacing and $n$ the order.
> - Example: 500 lines per mm ($d = 2$ μm), first order: 400 nm leaves at 11.5° and 600 nm at 17.5°. Second order doubles $\sin\theta$ and spreads the spectrum more.
> - **Spectral resolving power** $R = \lambda/\Delta\lambda$. The smallest measurable velocity shift is about $c/R$: $R = 10^5$ gives about 3 km s⁻¹ (and much better by fitting many lines). A grating's resolving power is $R = nN$ for $N$ illuminated grooves.


## 8.7 Temporal resolution

> [!sec]- Read 8.7
> - The eye integrates for about 20–100 ms. Cameras choose their exposure: microseconds to catch pulsars and flares, or hours to build up faint signals.
> - Fast photometry led to discoveries of many rapidly varying sources.


## 8.8 Magnitudes from a telescope

> [!sec]- Read 8.8
> - Apparent magnitude $m = -2.5\log_{10}(F/F_0)$ with $F_0$ the flux of Vega. Five magnitudes is a factor of 100 in flux; one magnitude is a factor of 2.512.
> - Colour index, e.g. $B - V$ or $m_B - m_R$: a larger value means redder.
> - Absolute magnitude $M$ is the apparent magnitude at 10 pc: $m - M = 5\log_{10}(d/10\text{ pc})$.

## Key Terms

[[08 Definitions#Aperture|aperture]], [[08 Definitions#Light-gathering power|light-gathering power]], [[08 Definitions#Reflector|reflector]], [[08 Definitions#Refractor|refractor]], [[08 Definitions#Chromatic aberration|chromatic aberration]], [[08 Definitions#Charge-coupled device|charge-coupled device]], [[08 Definitions#Quantum efficiency|quantum efficiency]], [[08 Definitions#Poisson distribution|poisson distribution]], [[08 Definitions#Poisson noise|poisson noise]], [[08 Definitions#Signal-to-noise ratio|signal-to-noise ratio]], [[08 Definitions#Sky noise|sky noise]], [[08 Definitions#Point spread function|point spread function]], [[08 Definitions#Airy pattern|airy pattern]], [[08 Definitions#Diffraction limit|diffraction limit]], [[08 Definitions#Rayleigh criterion|rayleigh criterion]], [[08 Definitions#Seeing|seeing]], [[08 Definitions#Seeing-limited|seeing-limited]], [[08 Definitions#Adaptive optics|adaptive optics]], [[08 Definitions#Guide star|guide star]], [[08 Definitions#Angular magnification|angular magnification]], [[08 Definitions#Field of view|field of view]], [[08 Definitions#Plate scale|plate scale]], [[08 Definitions#Focal length|focal length]], [[08 Definitions#Focal ratio|focal ratio]], [[08 Definitions#Filter|filter]], [[08 Definitions#Spectrograph|spectrograph]], [[08 Definitions#Slit|slit]], [[08 Definitions#Diffraction grating|diffraction grating]], [[08 Definitions#Diffraction order|diffraction order]], [[08 Definitions#Spectral resolving power|spectral resolving power]], [[08 Definitions#Temporal resolution|temporal resolution]], [[08 Definitions#Polarisation|polarisation]], [[08 Definitions#Photometry|photometry]]

## Summary

A telescope is a machine for measuring photons: a bigger aperture collects more of them (beating Poisson noise, $S/N = \sqrt N$), gives finer angular resolution ($1.22\lambda/D$, if the atmosphere allows), and feeds spectrographs and fast cameras that measure each photon's wavelength and arrival time.

---
Worked problems are in [[08 Practice Questions]] and the chapter paper is [[08 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 8})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
