---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 8
page: "questions"
tags: ["oc/ch08", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] [[08 Simple Notes|Simple]] [[08 Derivations|Derivations]] [[08 Flashcards|Flashcards]] **Questions** [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Practice Questions|◀ 7]] [[09 Practice Questions|9 ▶]]

# 8 · Practice Questions

> [!lede]
> 69 questions for chapter 8

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 8})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 8-1
> A star gives 50 photons per second on a detector while the sky adds 150 photons per second in the same aperture. How long must you expose for S/N = 20? [4]
>
> > [!mine]- Mark scheme
> > - $S/N = Nt/\sqrt{(N + N_\text{sky})t}$ ✓
> > - $= 50t/\sqrt{200t} = 3.54\sqrt t$ ✓
> > - $\sqrt t = 20/3.54 = 5.66$ ✓
> > - $t \approx 32$ s ✓
>
>
> ### Question 8-2
> Calculate the diffraction limit of the James Webb Space Telescope (6.5 m) at 2 μm, and compare it with ground-based seeing of 0.8″. [3]
>
> > [!mine]- Mark scheme
> > - $\theta = 1.22\times2\times10^{-6}/6.5 = 3.75\times10^{-7}$ rad ✓
> > - $\times206\,265 = 0.077''$ ✓
> > - about 10 times sharper than 0.8″ seeing ✓
>
>
> ### Question 8-3
> Describe how adaptive optics corrects atmospheric seeing. [4]
>
> > [!mine]- Mark scheme
> > - turbulence distorts the wavefront, blurring star images to ~1″ ✓
> > - a wavefront sensor measures a guide star (natural or laser) ✓
> > - a computer calculates the correction ✓
> > - actuators reshape a deformable mirror within milliseconds to cancel the distortion ✓
>
>
> ### Question 8-4
> A grating with 600 lines per mm is used in first order. Find the angular separation of 500 nm and 650 nm light. [3]
>
> > [!mine]- Mark scheme
> > - $d = 1/600$ mm $= 1.67$ μm ✓
> > - $\theta_{500} = \sin^{-1}(0.300) = 17.5°$; $\theta_{650} = \sin^{-1}(0.390) = 23.0°$ ✓
> > - separation ≈ 5.5° ✓
>
>
> ### Question 8-5
> Explain why astronomers build ever larger telescopes. Give two reasons. [4]
>
> > [!mine]- Mark scheme
> > - collecting area $\propto D^2$ ✓
> > - more photons gives higher S/N ($\sqrt N$) and fainter limits ✓
> > - finer diffraction limit $1.22\lambda/D$ ✓
> > - needs space or adaptive optics to beat seeing ✓
>
>
> ### Question 8-6
> A star gives 400 photons per second in a detector. How long an exposure gives a signal-to-noise ratio of 100 (photon noise only)? [2]
>
> > [!mine]- Mark scheme
> > - S/N $= \sqrt{N} = 100$, so $N = 10^4$ ✓
> > - $t = 10^4/400 = 25$ s ✓
>
>
> ### Question 8-7
> Calculate the diffraction limit of a 2.4 m telescope at 550 nm in arcseconds. [2]
>
> > [!mine]- Mark scheme
> > - $\theta = 1.22\lambda/D = 2.8\times10^{-7}$ rad ✓
> > - $= 0.058$ arcsec ✓
>
>
> ### Question 8-8
> Explain why Proxima Centauri is invisible to the naked eye even though about 100 photons per cm² per second arrive from it. [4]
>
> > [!mine]- Model answer
> > The eye's pupil is only about 0.2 cm², it detects only about 10% of photons and it integrates for only about 0.1 s. Multiplying gives about 0.2 photons per integration, too few to register.
>
>
> ### Question 8-9
> Explain why there is a limit to how precisely we can measure a star's brightness from a given number of photons. [4]
>
> > [!mine]- Model answer
> > Photons arrive at random, so the number collected in a fixed time follows a Poisson distribution with spread $\sqrt N$. Even with perfect equipment the fractional uncertainty is at least $1/\sqrt N$.
>
>
> ### Question 8-10
> Explain why a bigger telescope gives a better signal-to-noise ratio. [2]
>
> > [!mine]- Model answer
> > Collecting area scales as $D^2$, so a bigger telescope collects more photons $N$ in the same time. Since $S/N = \sqrt N$ in the best case, $S/N$ grows in proportion to $D$.
>
>
> ### Question 8-11
> Explain why sharper images improve the signal-to-noise ratio of faint sources. [3]
>
> > [!mine]- Model answer
> > Sky glow and neighbouring stars add photons and their Poisson noise. A smaller image means less sky area mixed with the star, so $N_\text{sky}$ drops and $N/\sqrt{N + N_\text{sky}}$ rises.
>
>
> ### Question 8-12
> Explain why a telescope cannot focus a star to a perfect point. [4]
>
> > [!mine]- Model answer
> > Light is a wave, and diffraction by the finite aperture spreads the image into an Airy pattern with angular width about $1.22\lambda/D$. Only an infinitely large aperture would give a point.
>
>
> ### Question 8-13
> Explain why a 10 m ground telescope does not normally reach its diffraction limit. [3]
>
> > [!mine]- Model answer
> > Turbulent cells of air with different temperatures and refractive indices distort the wavefront, blurring images to about 0.5–1″, far larger than the 0.013″ diffraction limit.
>
>
> ### Question 8-14
> Explain how adaptive optics restores sharp images. [4]
>
> > [!mine]- Model answer
> > A sensor watches a bright guide star, which should be a point. A computer measures how the atmosphere distorts its image and drives actuators to reshape a deformable mirror within milliseconds, cancelling the distortion before it reaches the camera.
>
>
> ### Question 8-15
> Explain why large telescopes are reflectors rather than refractors. [3]
>
> > [!mine]- Model answer
> > A big lens can only be supported at its edge and sags; light must pass through glass of perfect quality, and different colours focus at different points. A mirror can be supported from behind, needs only one precise surface and reflects all colours to the same focus.
>
>
> ### Question 8-16
> Explain why a spectrograph needs a slit. [3]
>
> > [!mine]- Model answer
> > Without a slit each star in the field would make its own spectrum, and neighbouring spectra would overlap and confuse each other. The slit admits only the target's light and also defines the spectral resolution.
>
>
> ### Question 8-17
> Explain how a diffraction grating disperses light. [4]
>
> > [!mine]- Model answer
> > Light reflected from many equally spaced grooves interferes constructively only where the path difference between neighbouring grooves is a whole number of wavelengths, $d\sin\theta = n\lambda$. So each wavelength emerges at its own angle.
>
>
> ### Question 8-18
> Explain why high spectral resolving power is needed to detect exoplanets by the Doppler method. [4]
>
> > [!mine]- Model answer
> > A planet makes its star's lines shift by only metres per second, a fractional shift of about $10^{-8}$. Measuring this needs very sharp spectral lines ($R$ of order $10^5$), stable instruments and averaging over thousands of lines.
>
>
> ### Question 8-19
> Explain the trade-off between magnification and field of view. [3]
>
> > [!mine]- Model answer
> > Both depend on the objective focal length. A longer $f_o$ gives larger magnification $f_o/f_e$ but the field of view $D_\text{stop}/f_o$ shrinks, so you see a smaller patch of sky in more detail.
>
>
> ### Question 8-20
> Explain why astronomers build ever larger telescopes. [4]
>
> > [!mine]- Model answer
> > A larger aperture collects more photons, with collecting area rising as $D^2$, so fainter objects can be detected with useful signal-to-noise. Its diffraction limit $1.22\lambda/D$ is also smaller, so it can resolve finer detail if seeing is corrected.
>
>
> ### Question 8-21
> Explain why photon noise limits faint observations. [5]
>
> > [!mine]- Model answer
> > Photons arrive randomly, so counts follow Poisson statistics with uncertainty $\sqrt{N}$. For few photons the relative uncertainty $1/\sqrt{N}$ is large, so faint sources need long exposures or large telescopes.
>
>
> ### Question 8-22
> Explain why telescopes are placed on mountains or in space. [5]
>
> > [!mine]- Model answer
> > The atmosphere blurs images through turbulence, absorbs many wavelengths and glows. High dry sites reduce water vapour and turbulence; space removes the atmosphere entirely, giving diffraction-limited images and access to all wavelengths.
>
>
> ### Question 8-23
> Explain why reflecting telescopes replaced refractors for large instruments. [4]
>
> > [!mine]- Model answer
> > A mirror reflects all colours equally, avoiding chromatic aberration, and can be supported across its whole back. Large lenses sag under their own weight, absorb light and must be flawless throughout, so the largest telescopes all use mirrors.
>
>
> ### Question 8-24
> Explain why a spectrograph needs more light than an imager for the same object. [4]
>
> > [!mine]- Model answer
> > A spectrograph spreads the light from each point over many pixels according to wavelength. Each pixel receives only a small fraction of the light, so longer exposures or larger telescopes are needed to reach the same signal-to-noise.
>
>
> ### Question 8-25
> Explain how time resolution helps astrophysics. [4]
>
> > [!mine]- Model answer
> > Measuring how brightness changes quickly reveals sizes and processes: a source cannot vary much faster than light crosses it, so rapid variation implies a small source, and periodic signals reveal rotation and orbits, as for pulsars and binaries.
>
>
> ### Question 8-26
> True or false? The main purpose of a research telescope is magnification. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Collecting light and resolution matter most.
>
>
> ### Question 8-27
> True or false? Poisson noise can be removed with perfect equipment. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is fundamental.
>
>
> ### Question 8-28
> True or false? S/N grows as the square root of the number of photons. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $N/\sqrt N$.
>
>
> ### Question 8-29
> True or false? Doubling a telescope's diameter quadruples its light grasp. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Area $\propto D^2$.
>
>
> ### Question 8-30
> True or false? Diffraction resolution improves with larger apertures. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\theta \propto 1/D$.
>
>
> ### Question 8-31
> True or false? Diffraction resolution is better at longer wavelengths. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $\theta \propto \lambda$, so worse.
>
>
> ### Question 8-32
> True or false? Seeing at the best sites is about 0.01″. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 0.5–1″.
>
>
> ### Question 8-33
> True or false? Hubble avoids seeing by being above the atmosphere. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Space telescope.
>
>
> ### Question 8-34
> True or false? Adaptive optics uses a flexible mirror. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Deformed in real time.
>
>
> ### Question 8-35
> True or false? Refractors suffer from chromatic aberration. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Lenses bend colours differently.
>
>
> ### Question 8-36
> True or false? Longer focal length gives a wider field of view. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Narrower field.
>
>
> ### Question 8-37
> True or false? A diffraction grating sends all wavelengths to the same angle. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Angle depends on wavelength.
>
>
> ### Question 8-38
> True or false? Higher spectral resolving power allows smaller velocity shifts to be measured. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\Delta v \approx c/R$.
>
>
> ### Question 8-39
> True or false? CCDs detect a larger fraction of photons than the eye. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 90% vs 10%.
>
>
> ### Question 8-40
> True or false? Sky background increases the S/N of a measurement. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It adds noise.
>
>
> ### Question 8-41
> True or false? Short exposures can reveal millisecond variability. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Temporal resolution.
>
>
> ### Question 8-42
> True or false? The Poisson standard deviation equals the mean. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It equals the square root of the mean.
>
>
> ### Question 8-43
> True or false? Five magnitudes corresponds to a factor of 100 in flux. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** By definition.
>
>
> ### Question 8-44
> True or false? Vega defines magnitude zero. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The reference flux.
>
>
> ### Question 8-45
> True or false? Sharper images help faint sources by reducing sky noise. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Less sky in the aperture.
>
>
> ### Question 8-46
> True or false? A 10 m telescope collects 4 times as much light as a 5 m telescope. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Area ∝ $D^2$.
>
>
> ### Question 8-47
> True or false? Magnification is the main purpose of a research telescope. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Collecting light and resolving detail matter most.
>
>
> ### Question 8-48
> True or false? Seeing is worse at sea level than on high mountains. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** More turbulent air above.
>
>
> ### Question 8-49
> True or false? Signal-to-noise for a photon-limited source grows linearly with exposure time. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It grows as $\sqrt{t}$.
>
>
> ### Question 8-50
> True or false? CCDs have quantum efficiencies above 80%. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Far better than film.
>
>
> ### Question 8-51
> True or false? Chromatic aberration affects mirrors. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only lenses.
>
>
> ### Question 8-52
> True or false? The Hubble Space Telescope avoids atmospheric seeing. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It orbits above the air.
>
>
> ### Question 8-53
> True or false? A higher-order grating spectrum has higher resolving power. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $R = nN$.
>
>
> ### Question 8-54
> True or false? Diffraction makes a point star look like a small disc with rings. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The Airy pattern.
>
>
> ### Question 8-55
> True or false? Faster detectors allow better temporal resolution. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Needed for pulsars.
>
>
> ### Question 8-56
> How many times more light does a 2.4 m telescope collect than one of 0.007 m aperture? [1]
>
> > [!mine]- Worked answer
> > Light $\propto$ area $\propto D^2$
> > $(D_1/D_2)^2 = (2.4/0.007)^2$
> > $= 1.18\times10^{5}$
> > **Answer: 1.18 × 10⁵**
>
>
> ### Question 8-57
> Find the diffraction-limited angular resolution of a 0.3 m telescope at 400 nm, in arcseconds. [2]
>
> > [!mine]- Worked answer
> > $\theta = 1.22\lambda/D$
> > $\theta = 1.22\times4.00\times10^{-7}/0.3 = 1.63\times10^{-6}$ rad
> > $\theta = 0.336$″
> > **Answer: 0.336 arcsec**
>
>
> ### Question 8-58
> The dark-adapted eye has a 7 mm pupil and can see stars to magnitude 6. Estimate the limiting magnitude through a 10 m telescope. [2]
>
> > [!mine]- Worked answer
> > $\Delta m = 5\log_{10}(D_o/D_p)$
> > $\Delta m = 5\log_{10}(10/0.007) = 15.8$
> > Limit $\approx 6 + 15.8 = 21.8$
> > **Answer: 21.8**
>
>
> ### Question 8-59
> A 96 s exposure of a faint star gives a signal-to-noise ratio of 3.8. If the noise is photon noise, how long an exposure is needed for S/N = 10? [2]
>
> > [!mine]- Worked answer
> > $S/N = \sqrt N \propto \sqrt t$
> > $t_2 = t_1(S_2/S_1)^2 = 96\times(10/3.8)^2$
> > $t_2 = 665$ s
> > **Answer: 665 s**
>
>
> ### Question 8-60
> Light of wavelength 550 nm from a star reaches Earth with flux 4.50 × 10⁻¹⁴ W m⁻². How many photons per second enter a 8 m telescope? [3]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda = 3.61\times10^{-19}$ J
> > Power collected $= F\pi(D/2)^2 = 2.26\times10^{-12}$ W
> > $N = 2.26\times10^{-12}/3.61\times10^{-19} = 6.26\times10^{6}$ s⁻¹
> > **Answer: 6.26 × 10⁶ s⁻¹**
>
>
> ### Question 8-61
> A telescope has focal length 57600 mm. What angle on the sky does one 9 μm pixel cover? [2]
>
> > [!mine]- Worked answer
> > Plate scale $= 206\,265''/f$
> > $= 206\,265/57600 = 3.58$″ per mm
> > pixel $= 0.009$ mm $\Rightarrow 0.0322$″
> > **Answer: 0.0322 arcsec**
>
>
> ### Question 8-62
> A spectrograph has resolving power $R = 2,000$. What is the smallest velocity difference it can resolve? [1]
>
> > [!mine]- Worked answer
> > $\Delta v \approx c/R$
> > $\Delta v = 3.00\times10^{5}/2000$
> > $\Delta v = 150$ km s⁻¹
> > **Answer: 150 km s⁻¹**
>
>
> ### Question 8-63
> How many times more light does a 8.2 m telescope collect than one of 0.1 m aperture? [1]
>
> > [!mine]- Worked answer
> > Light $\propto$ area $\propto D^2$
> > $(D_1/D_2)^2 = (8.2/0.1)^2$
> > $= 6720$
> > **Answer: 6720**
>
>
> ### Question 8-64
> Find the diffraction-limited angular resolution of a 6.5 m telescope at 2200 nm, in arcseconds. [2]
>
> > [!mine]- Worked answer
> > $\theta = 1.22\lambda/D$
> > $\theta = 1.22\times2.20\times10^{-6}/6.5 = 4.13\times10^{-7}$ rad
> > $\theta = 0.0852$″
> > **Answer: 0.0852 arcsec**
>
>
> ### Question 8-65
> The dark-adapted eye has a 7 mm pupil and can see stars to magnitude 6. Estimate the limiting magnitude through a 1 m telescope. [2]
>
> > [!mine]- Worked answer
> > $\Delta m = 5\log_{10}(D_o/D_p)$
> > $\Delta m = 5\log_{10}(1/0.007) = 10.8$
> > Limit $\approx 6 + 10.8 = 16.8$
> > **Answer: 16.8**
>
>
> ### Question 8-66
> A 57 s exposure of a faint star gives a signal-to-noise ratio of 4.1. If the noise is photon noise, how long an exposure is needed for S/N = 10? [2]
>
> > [!mine]- Worked answer
> > $S/N = \sqrt N \propto \sqrt t$
> > $t_2 = t_1(S_2/S_1)^2 = 57\times(10/4.1)^2$
> > $t_2 = 339$ s
> > **Answer: 339 s**
>
>
> ### Question 8-67
> Light of wavelength 550 nm from a star reaches Earth with flux 1.30 × 10⁻¹⁴ W m⁻². How many photons per second enter a 1 m telescope? [3]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda = 3.61\times10^{-19}$ J
> > Power collected $= F\pi(D/2)^2 = 1.02\times10^{-14}$ W
> > $N = 1.02\times10^{-14}/3.61\times10^{-19} = 2.83\times10^{4}$ s⁻¹
> > **Answer: 2.83 × 10⁴ s⁻¹**
>
>
> ### Question 8-68
> A telescope has focal length 2000 mm. What angle on the sky does one 13.5 μm pixel cover? [2]
>
> > [!mine]- Worked answer
> > Plate scale $= 206\,265''/f$
> > $= 206\,265/2000 = 103$″ per mm
> > pixel $= 0.0135$ mm $\Rightarrow 1.39$″
> > **Answer: 1.39 arcsec**
>
>
> ### Question 8-69
> A spectrograph has resolving power $R = 50,000$. What is the smallest velocity difference it can resolve? [1]
>
> > [!mine]- Worked answer
> > $\Delta v \approx c/R$
> > $\Delta v = 3.00\times10^{5}/50000$
> > $\Delta v = 6.00$ km s⁻¹
> > **Answer: 6.00 km s⁻¹**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
