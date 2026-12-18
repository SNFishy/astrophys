---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 2
page: "questions"
tags: ["oc/ch02", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] [[02 Simple Notes|Simple]] [[02 Derivations|Derivations]] [[02 Flashcards|Flashcards]] **Questions** [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Practice Questions|◀ 1]] [[03 Practice Questions|3 ▶]]

# 2 · Practice Questions

> [!lede]
> 70 questions for chapter 2

> [!about]- How this page works
> 56 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 2})
```

> [!list]- Show all 70 questions as one long list (for searching or printing)
> ### Question 2-1
> Explain how trigonometric parallax is used to measure the distance to a nearby star, and why the method has a maximum range. [4]
>
> > [!mine]- Mark scheme
> > - the star is observed six months apart as Earth moves round its orbit ✓
> > - it shifts against distant background stars; parallax $p$ is half the shift ✓
> > - $d = 1\,\text{AU}/p$, i.e. $d$(pc) = $1/p$(″) ✓
> > - at large distance $p$ becomes too small to measure (Gaia about $10^{-4}$″, ~10 kpc) ✓
>
>
> ### Question 2-2
> A Cepheid in a distant galaxy has apparent magnitude 24.0. Its period implies absolute magnitude −4.0. Find the distance, ignoring extinction. [3]
>
> > [!mine]- Mark scheme
> > - $m - M = 28.0$ ✓
> > - $d = 10^{(m - M + 5)/5}$ pc ✓
> > - $d = 10^{6.6}$ pc = $4.0$ Mpc ✓
>
>
> ### Question 2-3
> Describe the distance ladder from the Solar System to distant galaxies. [5]
>
> > [!mine]- Mark scheme
> > - radar ranging for the Solar System / the AU ✓
> > - parallax for nearby stars, calibrated by the AU ✓
> > - Cepheids (calibrated by parallax) to about 50 Mpc ✓
> > - Type Ia supernovae (calibrated by Cepheids) to Gpc ✓
> > - Hubble's law relates redshift to distance for the most distant galaxies ✓
>
>
> ### Question 2-4
> Explain how interstellar dust affects the apparent magnitude and colour of a star, and how this is corrected. [4]
>
> > [!mine]- Mark scheme
> > - dust absorbs/scatters light so the star appears fainter (extinction $A$) ✓
> > - blue light scattered more so the star appears redder ✓
> > - colour excess $E(B-V)$ measured from observed minus intrinsic colour ✓
> > - $A_V \approx 3.1E(B-V)$ subtracted in $m - M - A = 5\log(d/10)$ ✓
>
>
> ### Question 2-5
> Two stars have the same luminosity. Star A has apparent magnitude 3 and star B has apparent magnitude 8. Find the ratio of their distances. [3]
>
> > [!mine]- Mark scheme
> > - flux ratio $F_A/F_B = 10^{0.4\times5} = 100$ ✓
> > - flux $\propto 1/d^2$ ✓
> > - $d_B/d_A = 10$ ✓
>
>
> ### Question 2-6
> Explain why a measured radial velocity is not the full velocity of a star and how the rest is found. [3]
>
> > [!mine]- Mark scheme
> > - Doppler shift only measures motion along the line of sight ✓
> > - transverse velocity from proper motion and distance, $v_t = 4.74\mu d$ ✓
> > - space velocity $v = \sqrt{v_r^2 + v_t^2}$ ✓
>
>
> ### Question 2-7
> A star has apparent magnitude 12.0 and absolute magnitude 2.0. Calculate its distance. [2]
>
> > [!mine]- Mark scheme
> > - $m - M = 5\log_{10}(d/10\,\text{pc})$, so $\log_{10}(d/10) = 2$ ✓
> > - $d = 1000$ pc ✓
>
>
> ### Question 2-8
> Two stars have a flux ratio of 40. Calculate their magnitude difference. [2]
>
> > [!mine]- Mark scheme
> > - $\Delta m = 2.5\log_{10}(40)$ ✓
> > - $= 4.0$ ✓
>
>
> ### Question 2-9
> Explain why the magnitude scale runs "backwards". [4]
>
> > [!mine]- Model answer
> > It descends from Hipparchus's ranking, in which the brightest stars were "first magnitude" and the faintest visible "sixth". Pogson kept this order when he defined it logarithmically, so a brighter star has a smaller, even negative, magnitude.
>
>
> ### Question 2-10
> Explain why the magnitude scale is logarithmic. [4]
>
> > [!mine]- Model answer
> > The eye responds roughly logarithmically, so equal steps in magnitude looked like equal steps in brightness, which are actually equal ratios of flux. Pogson fixed 5 magnitudes as a factor of 100, so each magnitude is a factor 2.512, which also compresses the huge range of stellar fluxes.
>
>
> ### Question 2-11
> Explain how parallax gives a star's distance. [4]
>
> > [!mine]- Model answer
> > As Earth moves round its 1 AU orbit, a nearby star is viewed from different positions and appears to shift against distant background stars. The parallax angle $p$ is half the yearly shift, and from the triangle $d = 1\,\text{AU}/p$, which in parsecs is $1/p$ with $p$ in arcseconds.
>
>
> ### Question 2-12
> Explain why parallax only works out to about 10 kpc. [4]
>
> > [!mine]- Model answer
> > Parallax angles fall as $1/d$, and beyond a few kpc they become smaller than about $10^{-4}$″, below what even Gaia can measure because of diffraction, detector noise and calibration. More distant objects need other methods.
>
>
> ### Question 2-13
> Explain why Cepheid variables are useful standard candles. [4]
>
> > [!mine]- Model answer
> > Their pulsation period is linked tightly to their average luminosity (Leavitt's law), and the period is easy to measure from the light curve regardless of distance. Once nearby Cepheids are calibrated by parallax, a measured period gives $L$, and the flux then gives $d$. They are luminous enough to see in other galaxies.
>
>
> ### Question 2-14
> Explain why Type Ia supernovae can measure distances to gigaparsecs. [4]
>
> > [!mine]- Model answer
> > They are thermonuclear explosions of white dwarfs reaching about $5\times10^9\,L_\odot$, so they are visible across the Universe. Their peak luminosities are nearly standard, and the remaining differences correlate with how fast they fade, so the light curve gives the luminosity to a few per cent. They are calibrated in galaxies with Cepheids.
>
>
> ### Question 2-15
> Explain how interstellar dust affects distance measurements. [4]
>
> > [!mine]- Model answer
> > Dust absorbs and scatters starlight, making stars look fainter (extinction) and redder (reddening). If ignored, the extra dimming makes a star seem farther away than it is. Measuring the colour excess $E(B-V)$ gives $A_V \approx 3.1E(B-V)$, which can be subtracted in the distance modulus.
>
>
> ### Question 2-16
> Explain why we need several different distance methods. [4]
>
> > [!mine]- Model answer
> > No single method works at all distances: radar needs a strong echo, parallax needs a measurable angle, Cepheids must be resolved individually, and supernovae are rare. Overlapping methods are calibrated against each other, building a ladder from the Solar System to the edge of the observable Universe.
>
>
> ### Question 2-17
> Explain how the Doppler effect gives only part of a star's velocity. [3]
>
> > [!mine]- Model answer
> > The Doppler shift depends only on motion along the line of sight, giving the radial velocity. Motion across the sky does not shift the lines, so the transverse velocity must come from proper motion and distance, $v_t = 4.74\mu d$.
>
>
> ### Question 2-18
> Explain why the colour index measures temperature independently of distance. [4]
>
> > [!mine]- Model answer
> > A colour index is a difference of two magnitudes, i.e. a ratio of fluxes in two wavebands. Distance dims both by the same factor, so the ratio, and the colour, depends only on the shape of the spectrum, set by temperature (apart from dust reddening).
>
>
> ### Question 2-19
> Explain why the diffraction limit improves with telescope diameter. [3]
>
> > [!mine]- Model answer
> > A plane wave from a slightly different direction only looks different across the aperture once the tilt puts a crest at one edge and a trough at the other. A wider aperture needs a smaller tilt for this, so it can separate smaller angles: $\theta \approx 1.22\lambda/D$.
>
>
> ### Question 2-20
> Explain why distance and luminosity cannot both be found from flux alone. [3]
>
> > [!mine]- Model answer
> > Flux is $L/4\pi d^2$, one equation with two unknowns. A faint flux could come from a luminous, distant source or a dim, nearby one, so either $L$ (standard candle) or $d$ (parallax) must be known independently.
>
>
> ### Question 2-21
> Explain why parallax can only measure distances to relatively nearby stars. [4]
>
> > [!mine]- Model answer
> > Parallax angles shrink as $1/d$. Beyond a few kiloparsecs even the best space astrometry cannot measure such tiny angles accurately, so other methods calibrated on parallax are needed for greater distances.
>
>
> ### Question 2-22
> Explain why the magnitude scale runs backwards. [4]
>
> > [!mine]- Model answer
> > Historically the brightest stars were called first magnitude and fainter ones second, third and so on. The modern logarithmic definition keeps this order, so a smaller (or more negative) magnitude means a brighter object.
>
>
> ### Question 2-23
> Explain how a "standard candle" gives a distance. [4]
>
> > [!mine]- Model answer
> > A standard candle is an object whose luminosity is known, for example a Cepheid from its period or a type Ia supernova. Measuring its flux and using $F = L/4\pi d^2$, or the distance modulus, gives the distance.
>
>
> ### Question 2-24
> Explain why the distance ladder needs several rungs. [5]
>
> > [!mine]- Model answer
> > Each method works only over a limited range of distances. Parallax calibrates nearby stars, which calibrate Cepheids, which calibrate brighter indicators such as type Ia supernovae, so each rung is calibrated by the one below.
>
>
> ### Question 2-25
> Explain why extinction makes stars look redder as well as fainter. [4]
>
> > [!mine]- Model answer
> > Dust grains are about the size of visible wavelengths and scatter and absorb blue light more strongly than red. More of the blue light is removed along the line of sight, so the light that reaches us is reddened as well as dimmed.
>
>
> ### Question 2-26
> Explain why a star's space velocity needs two different measurements. [4]
>
> > [!mine]- Model answer
> > The radial velocity along the line of sight comes from the Doppler shift of spectral lines. The transverse velocity across the sky comes from proper motion multiplied by distance. Combining them by Pythagoras gives the full space velocity.
>
>
> ### Question 2-27
> True or false? A star of magnitude −1 is brighter than one of magnitude +2. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Smaller magnitude means brighter.
>
>
> ### Question 2-28
> True or false? A difference of 5 magnitudes is a factor of 5 in flux. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is a factor of 100.
>
>
> ### Question 2-29
> True or false? Absolute magnitude is the apparent magnitude at 10 pc. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It measures luminosity.
>
>
> ### Question 2-30
> True or false? A star with parallax 0.5″ is 2 pc away. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $d = 1/p$.
>
>
> ### Question 2-31
> True or false? Parallax can measure distances to other galaxies. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It works to about 10 kpc.
>
>
> ### Question 2-32
> True or false? Cepheids with longer periods are more luminous. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Leavitt's law.
>
>
> ### Question 2-33
> True or false? Type Ia supernovae are exploding white dwarfs. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Thermonuclear explosions.
>
>
> ### Question 2-34
> True or false? The diffraction limit gets worse for bigger telescopes. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It improves as $1/D$.
>
>
> ### Question 2-35
> True or false? Dust makes stars look bluer. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It reddens them.
>
>
> ### Question 2-36
> True or false? A redshift means the source is moving towards us. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is receding.
>
>
> ### Question 2-37
> True or false? Proper motion is measured in arcseconds per year. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It is an angular rate.
>
>
> ### Question 2-38
> True or false? Radar ranging fixed the value of the AU precisely. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** To a few parts in $10^{10}$.
>
>
> ### Question 2-39
> True or false? Flux is the total power emitted by a star. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** That is luminosity; flux is per unit area received.
>
>
> ### Question 2-40
> True or false? Declination is measured in hours. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Right ascension is; declination is in degrees.
>
>
> ### Question 2-41
> True or false? The Doppler shift gives the velocity across the sky. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It gives the radial (line-of-sight) velocity.
>
>
> ### Question 2-42
> True or false? 1 pc is about 3.26 light-years. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $3.09\times10^{16}$ m.
>
>
> ### Question 2-43
> True or false? The colour index depends on the distance to the star. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Distance cancels in the flux ratio.
>
>
> ### Question 2-44
> True or false? Hubble's law is the top rung of the distance ladder. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $v = H_0d$.
>
>
> ### Question 2-45
> True or false? Seeing blurs ground-based images to about 1″. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Atmospheric turbulence.
>
>
> ### Question 2-46
> True or false? The Sun's absolute visual magnitude is about +4.8. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Apparent −26.7.
>
>
> ### Question 2-47
> True or false? One parsec is the distance at which 1 AU subtends 1 arcsecond. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** That is its definition.
>
>
> ### Question 2-48
> True or false? A magnitude 1 star is fainter than a magnitude 6 star. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Smaller magnitude means brighter.
>
>
> ### Question 2-49
> True or false? Flux is measured in watts per square metre. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Power per unit area.
>
>
> ### Question 2-50
> True or false? Luminosity depends on the observer's distance. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Luminosity is intrinsic; flux depends on distance.
>
>
> ### Question 2-51
> True or false? Absolute magnitude is the apparent magnitude at 10 pc. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The standard distance.
>
>
> ### Question 2-52
> True or false? Redshift of spectral lines shows a star is moving towards us. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Redshift means moving away.
>
>
> ### Question 2-53
> True or false? The Gaia satellite measures parallaxes. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** For over a billion stars.
>
>
> ### Question 2-54
> True or false? Extinction affects all wavelengths equally. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Blue is affected more.
>
>
> ### Question 2-55
> True or false? Cepheid variables have a period–luminosity relation. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Longer period, more luminous.
>
>
> ### Question 2-56
> True or false? Bigger telescopes resolve finer detail. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Resolution ∝ λ/D.
>
>
> ### Question 2-57
> What angle, in arcminutes, does the Andromeda galaxy's disc subtend? (diameter 5.68 × 10²⁰ m, distance 2.41 × 10²² m) [2]
>
> > [!mine]- Worked answer
> > Small-angle formula: $\theta = D/d$ (radians)
> > $\theta = 5.68\times10^{20}/2.41\times10^{22} = 0.0236$ rad
> > $\theta = 0.0236\times206\,265/60 = 81.1$ arcmin
> > **Answer: 81.1 arcmin**
>
>
> ### Question 2-58
> A star has a parallax of 0.11 arcseconds. Find its distance in light years. [2]
>
> > [!mine]- Worked answer
> > $d = 1/p = 1/0.11 = 9.09$ pc
> > $d = 9.09\times3.26 = 29.6$ ly
> > **Answer: 29.6 ly**
>
>
> ### Question 2-59
> Two stars differ by 3.9 magnitudes. What is the ratio of their fluxes? [2]
>
> > [!mine]- Worked answer
> > $F_1/F_2 = 10^{0.4(m_2 - m_1)}$
> > $F_1/F_2 = 10^{0.4\times3.9}$
> > $F_1/F_2 = 36.3$
> > **Answer: 36.3**
>
>
> ### Question 2-60
> A star of absolute magnitude 4.8 has apparent magnitude 20.9. Ignoring extinction, how far away is it? [2]
>
> > [!mine]- Worked answer
> > $m - M = 5\log_{10}(d/10\text{ pc})$
> > $\log_{10}(d/10) = (20.9 - (4.8))/5 = 3.22$
> > $d = 10\times10^{3.22} = 1.66\times10^{4}$ pc
> > **Answer: 1.66 × 10⁴ pc**
>
>
> ### Question 2-61
> A star at 3.6 pc has apparent magnitude 3.6. What is its absolute magnitude? [2]
>
> > [!mine]- Worked answer
> > $M = m - 5\log_{10}(d/10\text{ pc})$
> > $M = 3.6 - 5\log_{10}(3.6/10)$
> > $M = 5.82$
> > **Answer: 5.82**
>
>
> ### Question 2-62
> A radar pulse is bounced off Venus at closest approach, at a distance of 4.14 × 10¹⁰ m. How long after sending does the echo return? [2]
>
> > [!mine]- Worked answer
> > The pulse travels there and back: $t = 2d/c$
> > $t = 2\times4.14\times10^{10}/3.00\times10^{8}$
> > $t = 276$ s
> > **Answer: 276 s**
>
>
> ### Question 2-63
> A star at 4.6 pc has proper motion 2.3″ per year and radial velocity -21 km s⁻¹. Find its space velocity. [3]
>
> > [!mine]- Worked answer
> > $v_t = 4.74\mu d$
> > $v_t = 4.74\times2.3\times4.6 = 50.1$ km s⁻¹
> > $v = \sqrt{v_t^2 + v_r^2} = 54.4$ km s⁻¹
> > **Answer: 54.4 km s⁻¹**
>
>
> ### Question 2-64
> A star with $M = 0.6$ is seen at $m = 14.6$ behind 3.4 magnitudes of dust extinction. Find its true distance. [3]
>
> > [!mine]- Worked answer
> > $m - M = 5\log_{10}(d/10) + A$
> > $5\log_{10}(d/10) = 14.6 - (0.6) - 3.4 = 10.6$
> > $d = 1320$ pc (ignoring dust would give 6310 pc)
> > **Answer: 1320 pc**
>
>
> ### Question 2-65
> Hβ (rest wavelength 486.1 nm) is observed at 486.022 nm in a star's spectrum. Find the star's radial velocity (positive = receding). [2]
>
> > [!mine]- Worked answer
> > $v_r = c\Delta\lambda/\lambda_0$
> > $\Delta\lambda = -0.078$ nm
> > $v_r = 3.00\times10^{5}\times-0.078/486.1 = -48.0$ km s⁻¹
> > **Answer: -48.0 km s⁻¹**
>
>
> ### Question 2-66
> What angle, in arcminutes, does the Moon subtend? (diameter 3.47 × 10⁶ m, distance 3.84 × 10⁸ m) [2]
>
> > [!mine]- Worked answer
> > Small-angle formula: $\theta = D/d$ (radians)
> > $\theta = 3.47\times10^{6}/3.84\times10^{8} = 9.04\times10^{-3}$ rad
> > $\theta = 9.04\times10^{-3}\times206\,265/60 = 31.1$ arcmin
> > **Answer: 31.1 arcmin**
>
>
> ### Question 2-67
> A star has a parallax of 0.092 arcseconds. Find its distance in light years. [2]
>
> > [!mine]- Worked answer
> > $d = 1/p = 1/0.092 = 10.9$ pc
> > $d = 10.9\times3.26 = 35.4$ ly
> > **Answer: 35.4 ly**
>
>
> ### Question 2-68
> Two stars differ by 9.3 magnitudes. What is the ratio of their fluxes? [2]
>
> > [!mine]- Worked answer
> > $F_1/F_2 = 10^{0.4(m_2 - m_1)}$
> > $F_1/F_2 = 10^{0.4\times9.3}$
> > $F_1/F_2 = 5250$
> > **Answer: 5250**
>
>
> ### Question 2-69
> A star of absolute magnitude -1.2 has apparent magnitude 7.3. Ignoring extinction, how far away is it? [2]
>
> > [!mine]- Worked answer
> > $m - M = 5\log_{10}(d/10\text{ pc})$
> > $\log_{10}(d/10) = (7.3 - (-1.2))/5 = 1.70$
> > $d = 10\times10^{1.70} = 501$ pc
> > **Answer: 501 pc**
>
>
> ### Question 2-70
> A star at 340 pc has apparent magnitude 9.0. What is its absolute magnitude? [2]
>
> > [!mine]- Worked answer
> > $M = m - 5\log_{10}(d/10\text{ pc})$
> > $M = 9.0 - 5\log_{10}(340/10)$
> > $M = 1.34$
> > **Answer: 1.34**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
