---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 9
page: "questions"
tags: ["oc/ch09", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] [[09 Simple Notes|Simple]] [[09 Derivations|Derivations]] [[09 Flashcards|Flashcards]] **Questions** [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Practice Questions|◀ 8]] [[10 Practice Questions|10 ▶]]

# 9 · Practice Questions

> [!lede]
> 69 questions for chapter 9

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 9})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 9-1
> Calculate the angular resolution of an Earth-sized VLBI array (baseline $1.0\times10^7$ m) observing at 1.3 mm, in microarcseconds. [3]
>
> > [!mine]- Mark scheme
> > - $\theta \approx \lambda/B = 1.3\times10^{-3}/1.0\times10^7$ ✓
> > - $= 1.3\times10^{-10}$ rad ✓
> > - $\times206\,265\times10^6 \approx 27$ μas ✓
>
>
> ### Question 9-2
> Show that the optimum pinhole diameter is about $\sqrt{\lambda F}$ and evaluate it for $\lambda = 500$ nm and $F = 2$ m. [3]
>
> > [!mine]- Mark scheme
> > - geometric blur angle $D/F$ ✓
> > - diffraction blur $\lambda/D$; equal when $D^2 = \lambda F$ ✓
> > - $D = \sqrt{5\times10^{-7}\times2} = 1.0$ mm ✓
>
>
> ### Question 9-3
> Explain how a two-dish radio interferometer achieves high angular resolution, and state its main limitation. [4]
>
> > [!mine]- Mark scheme
> > - both dishes record the wave with phase and send to a correlator ✓
> > - path difference $B\Delta\theta$ gives constructive or destructive interference ✓
> > - resolution about $\lambda/B$, set by baseline not dish size ✓
> > - limitation: collecting area only that of the dishes (and fringe ambiguity needs many baselines) ✓
>
>
> ### Question 9-4
> Explain why X-ray telescopes are designed differently from optical telescopes. [4]
>
> > [!mine]- Mark scheme
> > - X-rays absorbed by atmosphere, so telescopes in space ✓
> > - X-rays penetrate mirrors at normal incidence ✓
> > - reflect only at grazing incidence, so nearly cylindrical paraboloid–hyperboloid shells ✓
> > - shells nested for area, polished atomically smooth ($\lambda/10$) ✓
>
>
> ### Question 9-5
> A cloud of dust at 50 K and an X-ray-emitting gas at $5\times10^7$ K are observed. Find the peak wavelength for each and name the waveband. [3]
>
> > [!mine]- Mark scheme
> > - $\lambda_\text{max} = 3\times10^6$ nm K $/T$ ✓
> > - dust: $6\times10^4$ nm = 60 μm, far-infrared ✓
> > - gas: 0.06 nm, X-ray ✓
>
>
> ### Question 9-6
> Calculate the resolution in arcseconds of a radio interferometer with a 10 000 km baseline observing at 1.3 mm. [2]
>
> > [!mine]- Mark scheme
> > - $\theta = \lambda/B = 1.3\times10^{-3}/10^7 = 1.3\times10^{-10}$ rad ✓
> > - $= 2.7\times10^{-5}$ arcsec (27 microarcseconds) ✓
>
>
> ### Question 9-7
> Explain why the James Webb Space Telescope works in the infrared and must be kept very cold. [3]
>
> > [!mine]- Mark scheme
> > - infrared sees through dust ✓
> > - redshifted light from distant galaxies arrives in the infrared ✓
> > - warm telescope glows in infrared, swamping faint sources, so it is shaded and cooled ✓
>
>
> ### Question 9-8
> Explain why different wavebands reveal different kinds of object. [4]
>
> > [!mine]- Model answer
> > For thermal emitters, Wien's law ties the peak wavelength to temperature, $\lambda_\text{max}T \approx 3\times10^6$ nm K. So cold dust (tens of K) shines in the far-infrared, stars in the optical and million-degree gas in X-rays. Each band preferentially shows matter at a particular temperature.
>
>
> ### Question 9-9
> Explain why ultraviolet, X-ray and gamma-ray astronomy must be done from space. [4]
>
> > [!mine]- Model answer
> > These photons are absorbed high in the atmosphere: ultraviolet by ozone below about 320 nm, and X-rays and gamma rays because they ionise atoms and break molecules. None reach the ground, so telescopes must fly above the atmosphere.
>
>
> ### Question 9-10
> Explain why there is an optimum size for a pinhole. [4]
>
> > [!mine]- Model answer
> > A large hole makes each point source a blurred disc the size of the hole, which improves as the hole shrinks. But a very small hole diffracts light by $\lambda/D$, which worsens as the hole shrinks. The two blurs balance when $D/F \sim \lambda/D$, giving $D \sim \sqrt{\lambda F}$.
>
>
> ### Question 9-11
> Explain why radio telescopes can be much larger than optical telescopes. [3]
>
> > [!mine]- Model answer
> > A mirror must match its ideal shape to about a tenth of a wavelength. At radio wavelengths of centimetres to metres this tolerance is centimetres, so huge dishes can be built from mesh or panels, while optical mirrors need accuracy of tens of nanometres.
>
>
> ### Question 9-12
> Explain why a single radio dish has poor angular resolution. [3]
>
> > [!mine]- Model answer
> > Resolution is about $\lambda/D$. Radio wavelengths are about a million times longer than optical, so even a 100 m dish at 21 cm resolves only about 9′, far worse than a small optical telescope.
>
>
> ### Question 9-13
> Explain how a two-element interferometer locates a source. [3]
>
> > [!mine]- Model answer
> > Both dishes record the wave with its phase. For a source at angle $\Delta\theta$ the wave travels an extra $B\Delta\theta$ to one dish. When this is a whole number of wavelengths the signals add; when it is half a wavelength they cancel. The correlator output therefore measures angle on a scale of $\lambda/B$.
>
>
> ### Question 9-14
> Explain why interferometers need many baselines. [4]
>
> > [!mine]- Model answer
> > A single pair produces fringes that repeat every $\lambda/B$, so sources at several angles give the same output, and it is sensitive only along one direction. Many pairs with different lengths and orientations give crossing fringe patterns that pin down the position and allow a true image.
>
>
> ### Question 9-15
> Explain why interferometers do not replace big single dishes entirely. [3]
>
> > [!mine]- Model answer
> > An interferometer achieves the angular resolution of a dish as wide as its longest baseline, but it collects only the radiation falling on its separate dishes, so its sensitivity is much less than such a giant dish would have.
>
>
> ### Question 9-16
> Explain why X-rays need grazing-incidence mirrors. [4]
>
> > [!mine]- Model answer
> > X-ray photons are so energetic that they penetrate or are absorbed by a mirror at normal incidence. They reflect from a smooth metal surface only when they strike it at a very shallow angle, about a degree, so X-ray mirrors are nearly cylindrical shells.
>
>
> ### Question 9-17
> Explain why infrared astronomy is best done from space. [3]
>
> > [!mine]- Model answer
> > The atmosphere absorbs much of the infrared through water vapour, and the warm atmosphere and telescope glow brightly at about 10 μm, swamping faint sources. In space a cooled telescope avoids both problems.
>
>
> ### Question 9-18
> Explain why the infrared is used to study star formation and the Galactic Centre. [4]
>
> > [!mine]- Model answer
> > These regions are buried in dust that absorbs and scatters visible light. Dust extinction falls roughly as $1/\lambda$, so infrared light escapes, and the warm dust itself glows in the infrared.
>
>
> ### Question 9-19
> Explain how very-high-energy gamma rays can be detected by ground telescopes. [4]
>
> > [!mine]- Model answer
> > A TeV gamma ray striking the upper atmosphere produces a cascade of electrons, positrons and photons (an air shower). The charged particles move faster than light in air and emit Cherenkov light, a brief blue flash that ground telescopes image to reconstruct the gamma ray's direction and energy.
>
>
> ### Question 9-20
> Explain why X-ray and gamma-ray astronomy must be done from space. [4]
>
> > [!mine]- Model answer
> > Earth's atmosphere absorbs high-energy photons high above the ground: the column of air is equivalent to about 10 m of water. Detectors must be carried above the atmosphere on rockets, balloons or satellites.
>
>
> ### Question 9-21
> Explain how radio interferometry achieves very high resolution. [4]
>
> > [!mine]- Model answer
> > Signals from widely separated dishes are combined, and their interference pattern behaves like a single telescope as large as the separation. Resolution becomes about $\lambda/B$, and with baselines across continents it reaches milliarcseconds or better.
>
>
> ### Question 9-22
> Explain why different wavelengths reveal different objects. [4]
>
> > [!mine]- Model answer
> > Each part of the spectrum is emitted mainly by matter at particular temperatures or by particular processes. Radio shows cold gas and synchrotron sources, infrared shows dust and cool stars, optical shows stars, and X-rays and gamma rays show million-degree gas and high-energy particles.
>
>
> ### Question 9-23
> Explain why infrared observations can see into dusty star-forming regions. [4]
>
> > [!mine]- Model answer
> > Dust grains absorb and scatter light with wavelengths comparable to or smaller than their size. Infrared wavelengths are longer than most grains, so they pass through dust clouds that block visible light.
>
>
> ### Question 9-24
> Explain why a pinhole camera gives poor images of faint objects. [4]
>
> > [!mine]- Model answer
> > A small pinhole gives a sharp image but lets in very little light, while a larger hole lets in more light but blurs the image. Mirrors and lenses avoid this trade-off by collecting light over a large area and focusing it.
>
>
> ### Question 9-25
> Explain why neutrino astronomy needs huge detectors. [4]
>
> > [!mine]- Model answer
> > Neutrinos interact so weakly that almost all pass straight through Earth. Only a tiny fraction interact in any detector, so enormous volumes of water or ice are needed to catch enough events.
>
>
> ### Question 9-26
> True or false? Far-infrared observations show cold dust. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 30–100 K.
>
>
> ### Question 9-27
> True or false? X-rays reach the ground at high mountain sites. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are absorbed high up.
>
>
> ### Question 9-28
> True or false? The atmosphere is transparent to most radio wavelengths from about 1 cm to 30 m. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The radio window.
>
>
> ### Question 9-29
> True or false? Non-thermal sources must be hot to emit X-rays. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Relativistic particles emit regardless of temperature.
>
>
> ### Question 9-30
> True or false? A smaller pinhole always gives a sharper image. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Diffraction eventually blurs it.
>
>
> ### Question 9-31
> True or false? A paraboloid focuses off-axis rays perfectly. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Coma appears.
>
>
> ### Question 9-32
> True or false? A mirror must be accurate to about a tenth of a wavelength. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\lambda/10$.
>
>
> ### Question 9-33
> True or false? FAST is a 500 m radio dish. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Completed in 2016.
>
>
> ### Question 9-34
> True or false? Radio signals are recorded with their phase. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Waves, not photon counts.
>
>
> ### Question 9-35
> True or false? Interferometer resolution depends on dish diameter. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It depends on baseline.
>
>
> ### Question 9-36
> True or false? An interferometer collects as much radiation as a dish the size of its baseline. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only the dishes' area.
>
>
> ### Question 9-37
> True or false? Earth's rotation helps fill in interferometer images. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Baselines rotate.
>
>
> ### Question 9-38
> True or false? X-rays reflect best at normal incidence. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only at grazing angles.
>
>
> ### Question 9-39
> True or false? Chandra's mirrors are coated with iridium. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Nested shells.
>
>
> ### Question 9-40
> True or false? Gamma rays can be focused with grazing mirrors. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They cannot be focused.
>
>
> ### Question 9-41
> True or false? Dust extinction increases at longer wavelengths. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It falls roughly as $1/\lambda$.
>
>
> ### Question 9-42
> True or false? Infrared telescopes need cooling. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Room temperature glows at 10 μm.
>
>
> ### Question 9-43
> True or false? Cherenkov light comes from particles faster than light in air. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Not faster than $c$ in vacuum.
>
>
> ### Question 9-44
> True or false? X-ray astronomy began in 1962. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Rocket flight; Sco X-1.
>
>
> ### Question 9-45
> True or false? Silicon CCDs work well at 5 μm. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Cut-off near 1 μm.
>
>
> ### Question 9-46
> True or false? The atmosphere is transparent to most ultraviolet light. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Ozone absorbs it.
>
>
> ### Question 9-47
> True or false? Radio telescopes can observe in daytime. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Sunlight barely affects most radio bands.
>
>
> ### Question 9-48
> True or false? The Event Horizon Telescope is an interferometer. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Dishes across Earth.
>
>
> ### Question 9-49
> True or false? X-rays can be focused by ordinary curved mirrors at normal incidence. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Grazing incidence only.
>
>
> ### Question 9-50
> True or false? Infrared telescopes work best when cold. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Less thermal glow.
>
>
> ### Question 9-51
> True or false? A longer baseline gives finer resolution. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\theta \approx \lambda/B$.
>
>
> ### Question 9-52
> True or false? Gamma rays are the lowest-energy photons. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are the highest.
>
>
> ### Question 9-53
> True or false? Cosmic rays are a type of light. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are charged particles.
>
>
> ### Question 9-54
> True or false? Spherical aberration was a flaw in Hubble's original mirror. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Fixed in 1993.
>
>
> ### Question 9-55
> True or false? Neutrinos from SN 1987A were detected on Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About two dozen events.
>
>
> ### Question 9-56
> Find the photon energy, in keV, of X-rays of wavelength 1.6 nm. [1]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda$; $hc = 1.24$ keV nm
> > $E = 1.24/1.6$
> > $E = 0.775$ keV
> > **Answer: 0.775 keV**
>
>
> ### Question 9-57
> Find the angular resolution of a 500 m radio dish observing at a wavelength of 0.013 m, in arcminutes. [2]
>
> > [!mine]- Worked answer
> > $\theta = 1.22\lambda/D$
> > $\theta = 1.22\times0.013/500 = 3.17\times10^{-5}$ rad
> > $\theta = 0.109$′
> > **Answer: 0.109 arcmin**
>
>
> ### Question 9-58
> An interferometer has a longest baseline of 36 km. Estimate its resolution at λ = 0.210 m, in arcseconds. [2]
>
> > [!mine]- Worked answer
> > $\theta \sim \lambda/B$
> > $\theta = 0.210/3.60\times10^{4} = 5.83\times10^{-6}$ rad
> > $\theta = 1.20$″
> > **Answer: 1.20 arcsec**
>
>
> ### Question 9-59
> Roughly how accurate must a mirror surface be to work well at 1.3 mm? [1]
>
> > [!mine]- Worked answer
> > Surface error $\lesssim \lambda/10$
> > $\delta = 1.30\times10^{-3}/10$
> > $\delta = 1.30\times10^{-4}$ m
> > **Answer: 1.30 × 10⁻⁴ m**
>
>
> ### Question 9-60
> Gas at 6000 K emits as a blackbody. At what wavelength does its emission peak (which band should you observe in)? [2]
>
> > [!mine]- Worked answer
> > $\lambda_\text{max} = 2.90\times10^{-3}/T$
> > $\lambda = 2.90\times10^{-3}/6000$
> > $\lambda = 4.83\times10^{-7}$ m
> > **Answer: 4.83 × 10⁻⁷ m**
>
>
> ### Question 9-61
> Estimate the optimal pinhole diameter for a pinhole camera with screen distance 3.3 m at a wavelength of 5.50 × 10⁻⁷ m. [2]
>
> > [!mine]- Worked answer
> > $D \sim \sqrt{\lambda F}$
> > $D = \sqrt{5.50\times10^{-7}\times3.3}$
> > $D = 1.35\times10^{-3}$ m $= 1.35$ mm
> > **Answer: 1.35 mm**
>
>
> ### Question 9-62
> Find the photon energy, in keV, of X-rays of wavelength 0.17 nm. [1]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda$; $hc = 1.24$ keV nm
> > $E = 1.24/0.17$
> > $E = 7.29$ keV
> > **Answer: 7.29 keV**
>
>
> ### Question 9-63
> Find the angular resolution of a 76 m radio dish observing at a wavelength of 0.06 m, in arcminutes. [2]
>
> > [!mine]- Worked answer
> > $\theta = 1.22\lambda/D$
> > $\theta = 1.22\times0.06/76 = 9.63\times10^{-4}$ rad
> > $\theta = 3.31$′
> > **Answer: 3.31 arcmin**
>
>
> ### Question 9-64
> An interferometer has a longest baseline of 10 000 km. Estimate its resolution at λ = 0.0600 m, in arcseconds. [2]
>
> > [!mine]- Worked answer
> > $\theta \sim \lambda/B$
> > $\theta = 0.0600/1.00\times10^{7} = 6.00\times10^{-9}$ rad
> > $\theta = 1.24\times10^{-3}$″
> > **Answer: 1.24 × 10⁻³ arcsec**
>
>
> ### Question 9-65
> Roughly how accurate must a mirror surface be to work well at 21 cm? [1]
>
> > [!mine]- Worked answer
> > Surface error $\lesssim \lambda/10$
> > $\delta = 0.210/10$
> > $\delta = 0.0210$ m
> > **Answer: 0.0210 m**
>
>
> ### Question 9-66
> Gas at 3000 K emits as a blackbody. At what wavelength does its emission peak (which band should you observe in)? [2]
>
> > [!mine]- Worked answer
> > $\lambda_\text{max} = 2.90\times10^{-3}/T$
> > $\lambda = 2.90\times10^{-3}/3000$
> > $\lambda = 9.66\times10^{-7}$ m
> > **Answer: 9.66 × 10⁻⁷ m**
>
>
> ### Question 9-67
> Estimate the optimal pinhole diameter for a pinhole camera with screen distance 0.8 m at a wavelength of 5.50 × 10⁻⁷ m. [2]
>
> > [!mine]- Worked answer
> > $D \sim \sqrt{\lambda F}$
> > $D = \sqrt{5.50\times10^{-7}\times0.8}$
> > $D = 6.63\times10^{-4}$ m $= 0.663$ mm
> > **Answer: 0.663 mm**
>
>
> ### Question 9-68
> Find the photon energy, in keV, of X-rays of wavelength 0.85 nm. [1]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda$; $hc = 1.24$ keV nm
> > $E = 1.24/0.85$
> > $E = 1.46$ keV
> > **Answer: 1.46 keV**
>
>
> ### Question 9-69
> Find the angular resolution of a 100 m radio dish observing at a wavelength of 0.21 m, in arcminutes. [2]
>
> > [!mine]- Worked answer
> > $\theta = 1.22\lambda/D$
> > $\theta = 1.22\times0.21/100 = 2.56\times10^{-3}$ rad
> > $\theta = 8.81$′
> > **Answer: 8.81 arcmin**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
