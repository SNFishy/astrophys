---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 9
page: "source"
tags: ["oc/ch09", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> **Source** [[09 Simple Notes|Simple]] [[09 Derivations|Derivations]] [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Source Notes|◀ 8]] [[10 Source Notes|10 ▶]]

# 9 · Telescopes Across the Spectrum

> [!lede]
> The full notes for chapter 9, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 9, strip: true})
```

> [!hero] Chapter 9 · Source Notes
> Written for this site in plain words from Winn lecture 11; Norton §2.14.2; Longair chapter 1, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 9, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 9})
```

## Contents
[[#9.1 Three cultures of astronomy|9.1]] · [[#9.2 What the atmosphere lets through|9.2]] · [[#9.3 Making images: pinholes, mirrors and aberrations|9.3]] · [[#9.4 Radio astronomy|9.4]] · [[#9.5 Interferometry|9.5]] · [[#9.6 Infrared and submillimetre astronomy|9.6]] · [[#9.7 X-ray astronomy|9.7]] · [[#9.8 Gamma-ray astronomy|9.8]] · [[#9.9 Beyond light|9.9]]

## 9.1 Three cultures of astronomy

> [!sec]- Read 9.1
> - Observational astronomy splits into three broad cultures with their own technology and jargon: **radio** (long wavelengths), **optical** (infrared, visible and ultraviolet) and **X-ray/gamma-ray** (short wavelengths, high energies).
> - Each waveband is roughly a **temperature map** of the Universe through Wien's law, $\lambda_\text{max}T \approx 3\times10^6$ nm K (equivalently the peak frequency is about $6\times10^{10}\,(T/\text{K})$ Hz):
>   - far-infrared shows cold dust at 30–100 K;
>   - optical shows stars at 3000–10 000 K;
>   - X-rays show gas at $10^7$–$10^8$ K.
> - **Non-thermal** sources, such as relativistic electrons spiralling in magnetic fields, do not follow a Maxwellian distribution and can emit in any band regardless of temperature. Radio galaxies, quasars and many X-ray and gamma-ray sources are non-thermal.


## 9.2 What the atmosphere lets through

> [!sec]- Read 9.2
> - The atmosphere is transparent in two main **windows**: the **optical** (about 320 nm to 1 μm, plus near-infrared windows) and the **radio** (about 1 cm to 30 m).
> - **Ultraviolet** below about 320 nm is absorbed by **ozone**; X-rays and gamma rays are absorbed high in the atmosphere because they ionise atoms and break molecules. This protects life but means UV, X-ray and gamma-ray astronomy needs rockets and satellites, starting in the 1960s.
> - **Infrared** is absorbed mainly by **water vapour** and CO₂, leaving narrow windows (J, H, K, L, M, N, Q bands at about 1.2, 1.65, 2.2, 3.5, 5, 10 and 20 μm) and submillimetre windows at 350, 450, 650 and 850 μm. Infrared telescopes go to high, dry sites, aircraft or space.
> - Long radio waves (below about 10 MHz) are reflected by the **ionosphere**.


## 9.3 Making images: pinholes, mirrors and aberrations

> [!sec]- Read 9.3
> - An image maps the **direction** of incoming photons to **position** on a detector.
> - A **pinhole camera** does this with no optics. A big hole blurs the image to the hole's size; a tiny hole blurs it by diffraction ($\lambda/D$). The sharpest image comes when the geometric blur $D/F$ equals $\lambda/D$, so the best hole size is $D \sim \sqrt{\lambda F}$.
> - Pinholes let through little light, so they are useless for faint optical sources but useful for **gamma rays and hard X-rays**, which cannot be reflected. A **coded-aperture mask** (a pattern of many holes in a dense metal like tungsten) casts overlapping shadows that a computer decodes into an image.
> - A **paraboloid** mirror brings all rays parallel to its axis to one **focus**. Off-axis rays land beside the focus, at a displacement proportional to their angle, which makes an image. But off-axis images are smeared into comet shapes (**coma**).
> - No single mirror can be free of all **aberrations** (shown by Maxwell and by Abbe). Designers use a primary plus a curved **secondary** (and sometimes tertiary) mirror, with hyperbolic or elliptical shapes, to cancel the worst aberrations.
> - A mirror must match its ideal shape to about **$\lambda/10$**.


## 9.4 Radio astronomy

> [!sec]- Read 9.4
> - Karl **Jansky** first detected cosmic radio static in 1931; Grote **Reber** mapped the radio sky with a home-built dish.
> - Long wavelengths make it easy to build huge dishes: surface accuracy of $\lambda/10$ is centimetres at metre wavelengths. Arecibo was 305 m; China's FAST (2016) is 500 m.
> - A single dish measures the power from the direction it points; maps are made by scanning across the sky.
> - At radio wavelengths the **wave** nature dominates: signals are amplified and recorded with their **phase**, like ocean waves rather than photon counts, so Poisson photon noise is not the limit.
> - Single dishes have poor resolution: a 100 m dish at 21 cm resolves only about 9′.


## 9.5 Interferometry

> [!sec]- Read 9.5
> - Two dishes separated by a **baseline** $B$ both record a wave from the same source and send it, with its phase, to a **correlator**.
> - A source straight overhead reaches both in phase (constructive). A source at small angle $\Delta\theta$ has an extra path $B\Delta\theta$. When $B\Delta\theta = \lambda/2$ the signals cancel. So the pair can distinguish positions differing by about $\lambda/2B$; the resolution is of order $\lambda/B$.
> - One pair gives a pattern of **fringes** on the sky, ambiguous every $\lambda/B$. Many pairs with different baseline lengths and directions break the ambiguity and allow a full image (**aperture synthesis**), helped by Earth's rotation turning each baseline.
> - The **Very Large Array** has 27 dishes spread up to 36 km: at 21 cm this resolves about 1″. **Very long baseline interferometry** (VLBI) uses continents-wide baselines for milliarcsecond resolution; at 1.3 mm an Earth-sized array reaches tens of microarcseconds, enough to image the shadow of a black hole.
> - The catch: an interferometer has the resolution of a giant dish but only the **collecting area** of its separate dishes.
> - Optical interferometers also exist but are harder because phases must be kept to fractions of a micron.


## 9.6 Infrared and submillimetre astronomy

> [!sec]- Read 9.6
> - Dust extinction falls roughly as $1/\lambda$, so the infrared sees through dust into star-forming clouds and the Galactic Centre.
> - Infrared shows cool objects: protostars, brown dwarfs, dusty galaxies and the redshifted light of the earliest galaxies.
> - Everything at room temperature glows at about 10 μm, including the telescope and the sky, so detectors and often the telescope must be **cooled**, and the best results come from space (for example the James Webb Space Telescope).
> - Silicon CCDs stop working beyond about 1 μm (silicon's band gap), so infrared needs other detector materials.


## 9.7 X-ray astronomy

> [!sec]- Read 9.7
> - X-ray photons (about 0.1–100 keV, wavelengths 10–0.01 nm) penetrate ordinary mirrors. Bruno **Rossi** and Riccardo **Giacconi** launched the first rocket X-ray detector in 1962 and found the bright source Scorpius X-1 and an X-ray background.
> - X-rays reflect off metals only at **grazing incidence** (angles of about a degree), like a stone skipping on water. **Grazing-incidence** mirrors are nearly cylindrical shells; a paraboloid followed by a hyperboloid (a **Wolter** design) forms images. Shells are **nested** to increase area.
> - Mirrors must be smooth to $\lambda/10$ at nanometre wavelengths: atomically smooth.
> - **Chandra** (launched 1999) has iridium-coated glass mirrors and gives the sharpest X-ray images, about 0.5″. X-ray detectors count individual photons and record each one's energy and arrival time.
> - The X-ray sky shows hot, violent objects: neutron stars and black holes accreting from companions, supernova remnants, hot gas in galaxy clusters and active galactic nuclei.


## 9.8 Gamma-ray astronomy

> [!sec]- Read 9.8
> - Gamma rays (above about 100 keV) cannot be focused at all. Methods: coded masks, **Compton scattering** telescopes, and **pair-production** telescopes in which a gamma ray converts to an electron–positron pair whose tracks point back to the source.
> - At very high energies (TeV), gamma rays hitting the atmosphere make particle **air showers** whose faint blue **Cherenkov light** is seen by ground telescopes, using the atmosphere as the detector.
> - Gamma-ray sources include pulsars, blazars, gamma-ray bursts and cosmic-ray interactions with interstellar gas.


## 9.9 Beyond light

> [!sec]- Read 9.9
> - **Cosmic rays** (high-energy charged particles), **neutrinos** (from the Sun and supernova 1987A) and **gravitational waves** (since 2015) are non-electromagnetic messengers that complete the picture: **multi-messenger astronomy**.

## Key Terms

[[09 Definitions#Waveband|waveband]], [[09 Definitions#Thermal radiation|thermal radiation]], [[09 Definitions#Non-thermal radiation|non-thermal radiation]], [[09 Definitions#Atmospheric window|atmospheric window]], [[09 Definitions#Ozone cut-off|ozone cut-off]], [[09 Definitions#Ionosphere|ionosphere]], [[09 Definitions#Pinhole camera|pinhole camera]], [[09 Definitions#Coded-aperture mask|coded-aperture mask]], [[09 Definitions#Paraboloid|paraboloid]], [[09 Definitions#Focal point|focal point]], [[09 Definitions#Aberration|aberration]], [[09 Definitions#Coma|coma]], [[09 Definitions#Secondary mirror|secondary mirror]], [[09 Definitions#Radio telescope|radio telescope]], [[09 Definitions#Correlator|correlator]], [[09 Definitions#Baseline|baseline]], [[09 Definitions#Interferometry|interferometry]], [[09 Definitions#Fringes|fringes]], [[09 Definitions#Aperture synthesis|aperture synthesis]], [[09 Definitions#Very long baseline interferometry|very long baseline interferometry]], [[09 Definitions#Very Large Array|very large array]], [[09 Definitions#Dust extinction|dust extinction]], [[09 Definitions#Grazing incidence|grazing incidence]], [[09 Definitions#Wolter telescope|wolter telescope]], [[09 Definitions#Nested mirrors|nested mirrors]], [[09 Definitions#Chandra X-ray Observatory|chandra x-ray observatory]], [[09 Definitions#Pair-production telescope|pair-production telescope]], [[09 Definitions#Cherenkov radiation|cherenkov radiation]], [[09 Definitions#Air shower|air shower]], [[09 Definitions#Multi-messenger astronomy|multi-messenger astronomy]], [[09 Definitions#Scorpius X-1|scorpius x-1]]

## Summary

Each waveband shows a different temperature of Universe ($\lambda_\text{max}T \approx 3\times10^{6}$ nm K); the atmosphere lets through only optical, some infrared and radio, so the rest needs space; radio dishes can be huge and linked by interferometry to resolve $\lambda/B$, while X-rays need grazing-incidence mirrors and gamma rays need coded masks or particle detectors.

---
Worked problems are in [[09 Practice Questions]] and the chapter paper is [[09 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 9})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 9, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
