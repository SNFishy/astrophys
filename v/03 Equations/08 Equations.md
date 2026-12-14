---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 8
page: "eqns"
tags: ["oc/ch08", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] [[08 Simple Notes|Simple]] [[08 Derivations|Derivations]] [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] **Eqns** [[07 Equations|◀ 7]] [[09 Equations|9 ▶]]

# 8 · Equations

> [!hero] Chapter 8: Optical Telescopes and Detectors

> [!lede]
> Chapter 8: Optical Telescopes and Detectors

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Photon detection rate
$$ N = \Phi\,A\,\eta\,t $$
where $\Phi$ = photon flux (photons m⁻² s⁻¹), $A$ = collecting area, $\eta$ = efficiency, $t$ = exposure time.
Use it to count detected photons. Proxima with the eye: 0.2 photons.

### Light-gathering power
$$ \text{LGP} = \left(\frac{D_o}{D_p}\right)^2 $$
where $D_o$ = objective diameter, $D_p$ = pupil diameter.
Use it to compare collecting areas. 5 m vs 1 m: 25.

### Limiting magnitude gain
$$ \Delta m = 5\log_{10}\frac{D_o}{D_p} $$
where $D_o$, $D_p$ = diameters compared.
Use it to estimate how much fainter a telescope reaches. 10 m vs 7 mm: about 16 mag.

### Poisson distribution
$$ P(k) = \frac{N^ke^{-N}}{k!}, \qquad \sigma = \sqrt N $$
where $N$ = expected count, $k$ = observed count.
Use it for random photon counts. $N = 100$: $\sigma = 10$.

### Signal-to-noise ratio
$$ \frac{S}{N} = \frac{N}{\sqrt{N + N_\text{sky}}} \;\le\; \sqrt N $$
where $N$ = source photons, $N_\text{sky}$ = background photons.
Use it to judge measurement precision. 400 photons, no sky: 20.

### Rayleigh criterion
$$ \theta_\text{min} = 1.22\,\frac{\lambda}{D} $$
where $\lambda$ = wavelength, $D$ = aperture; $\theta$ in radians.
Use it for diffraction-limited resolution. Hubble at 500 nm: 0.05″.

### Angular magnification
$$ M = \frac{f_o}{f_e} $$
where $f_o$ = objective focal length, $f_e$ = eyepiece focal length.
Use it for visual telescopes. 1200 mm and 25 mm: 48.

### Plate scale
$$ I = \frac{206\,265''}{f_o} $$
where $f_o$ = focal length (arcsec per unit of $f_o$'s length unit).
Use it to convert pixels to arcseconds. $f_o = 10^4$ mm: 20.6″ mm⁻¹.

### Grating equation
$$ d\sin\theta = n\lambda $$
where $d$ = groove spacing, $\theta$ = diffraction angle, $n$ = order.
Use it for spectrograph geometry. 500 mm⁻¹, 600 nm: 17.5°.

### Spectral resolving power
$$ R = \frac{\lambda}{\Delta\lambda}, \qquad \Delta v \approx \frac{c}{R} $$
where $\Delta\lambda$ = smallest resolvable wavelength difference.
Use it for velocity precision. $R = 10^5$: 3 km s⁻¹.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
