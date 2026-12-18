---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 7
page: "questions"
tags: ["oc/ch07", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] [[07 Derivations|Derivations]] [[07 Flashcards|Flashcards]] **Questions** [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Practice Questions|◀ 6]] [[08 Practice Questions|8 ▶]]

# 7 · Practice Questions

> [!lede]
> 69 questions for chapter 7

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 7})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 7-1
> A star of mass $1.0\,M_\odot$ shows a radial velocity amplitude of 56 m s⁻¹ with period 4.23 days. Find $m_p\sin I$. ($M_\odot = 1.99\times10^{30}$ kg, $G = 6.67\times10^{-11}$.) [4]
>
> > [!mine]- Mark scheme
> > - rearrange: $m_p\sin I = K m_\star^{2/3}(P/2\pi G)^{1/3}$ ✓
> > - $P = 3.65\times10^5$ s; $(P/2\pi G)^{1/3} = (8.72\times10^{14})^{1/3} = 9.55\times10^4$ ✓
> > - $m_\star^{2/3} = 1.58\times10^{20}$ ✓
> > - $m_p\sin I \approx 8.4\times10^{26}$ kg ≈ 0.44 Jupiter masses ✓
>
>
> ### Question 7-2
> A planet transits a star of radius $0.8\,R_\odot$ with depth 0.50%. Find the planet's radius in Jupiter radii. ($R_\odot = 6.96\times10^8$ m, $R_J = 7.0\times10^7$ m.) [3]
>
> > [!mine]- Mark scheme
> > - $R_p = R_\star\sqrt{\Delta F/F}$ ✓
> > - $= 0.8\times6.96\times10^8\times\sqrt{0.005} = 3.9\times10^7$ m ✓
> > - $\approx 0.56\,R_J$ ✓
>
>
> ### Question 7-3
> Show that the probability of seeing a planet transit is about $R_\star/a$, and evaluate it for Earth. [4]
>
> > [!mine]- Mark scheme
> > - planet's shadow sweeps a band on a distant sphere of radius $d$ ✓
> > - band angular width $2R_\star/a$, so area $2\pi d\times2R_\star d/a$ ✓
> > - divide by $4\pi d^2$: $p = R_\star/a$ ✓
> > - Earth: $6.96\times10^8/1.50\times10^{11} \approx 1/215 \approx 0.5\%$ ✓
>
>
> ### Question 7-4
> Describe three ways in which known exoplanet systems differ from the Solar System, and give one explanation. [4]
>
> > [!mine]- Mark scheme
> > - hot Jupiters: giant planets orbiting at < 0.1 AU ✓
> > - high eccentricities up to ~0.9 ✓
> > - compact multi-planet systems of super-Earths inside Mercury/Venus distances ✓
> > - explanation: migration through the disc or planet–planet scattering (or selection effects for sample bias) ✓
>
>
> ### Question 7-5
> Explain why the measured masses of transiting planets are true masses but most Doppler-only masses are minimum masses. [3]
>
> > [!mine]- Mark scheme
> > - Doppler measures $K \propto m_p\sin I$ ✓
> > - inclination unknown for non-transiting planets, so only a lower limit ✓
> > - transits require edge-on orbit, $\sin I \approx 1$, so mass is exact ✓
>
>
> ### Question 7-6
> A transit reduces a Sun-like star's brightness by 0.84%. Calculate the planet's radius in Earth radii. ($R_\odot = 109\,R_\oplus$.) [2]
>
> > [!mine]- Mark scheme
> > - $R_p = R_*\sqrt{0.0084} = 0.092\,R_\odot$ ✓
> > - $= 10\,R_\oplus$ ✓
>
>
> ### Question 7-7
> A planet orbits a 1.0 $M_\odot$ star with a period of 4.2 days. Calculate its orbital radius in AU. [2]
>
> > [!mine]- Mark scheme
> > - $a^3 = P^2 M$ with $P = 0.0115$ yr ✓
> > - $a = 0.051$ AU ✓
>
>
> ### Question 7-8
> Explain why direct imaging of exoplanets is so difficult. [3]
>
> > [!mine]- Model answer
> > A planet is extremely faint compared with its star (about $10^{-10}$ for an Earth twin) and lies within a fraction of an arcsecond of it, so the star's glare and the blurring by optics and the atmosphere swamp the planet's light.
>
>
> ### Question 7-9
> Explain why the Doppler method gives only a lower limit on the planet's mass. [3]
>
> > [!mine]- Model answer
> > It measures only the line-of-sight part of the star's velocity, $K \propto m_p\sin I$. Without knowing the inclination, we get $m_p\sin I$, and since $\sin I \le 1$ the true mass is at least this value.
>
>
> ### Question 7-10
> Explain why the Doppler signal of an Earth twin is so hard to detect. [4]
>
> > [!mine]- Model answer
> > The Sun moves only about 9 cm s⁻¹ in response to Earth because Earth is 300,000 times less massive and its period is long. This shifts lines by only 3 parts in $10^{10}$, below what spectrographs and stellar surface noise allow.
>
>
> ### Question 7-11
> Explain why the transit depth equals $(R_p/R_\star)^2$. [3]
>
> > [!mine]- Model answer
> > The planet is dark compared with the star, so during transit it acts like a black disc covering part of the stellar disc. The fraction of light blocked is the area of the planet's silhouette, $\pi R_p^2$, over the area of the star's disc, $\pi R_\star^2$.
>
>
> ### Question 7-12
> Explain why transit surveys must watch many stars at once. [4]
>
> > [!mine]- Model answer
> > The chance that a planet's orbit is aligned to transit is only about $R_\star/a$, roughly 0.5% for an Earth-like orbit, and each transit lasts hours once per orbit. So hundreds of thousands of stars must be monitored to catch a few.
>
>
> ### Question 7-13
> Explain why combining transits with radial velocities is so powerful. [5]
>
> > [!mine]- Model answer
> > The transit gives the planet's radius and shows the orbit is edge-on, so $\sin I \approx 1$. The Doppler curve then gives the true mass. Mass and radius together give the density, which reveals whether the planet is rocky, watery or gaseous.
>
>
> ### Question 7-14
> Explain why the known exoplanet sample is biased towards hot Jupiters. [5]
>
> > [!mine]- Model answer
> > Large, close-in planets give the biggest Doppler signals, the deepest transits, the highest transit probability and the shortest periods to confirm. So they are over-represented among detections even though they orbit only about 0.5% of Sun-like stars.
>
>
> ### Question 7-15
> Explain why hot Jupiters challenged core accretion theory. [3]
>
> > [!mine]- Model answer
> > Core accretion says giants form beyond the snow line, where ices let cores grow massive enough to capture gas. Hot Jupiters orbit at under 0.1 AU, far too hot for that, so either they formed further out and migrated inwards or the theory is incomplete.
>
>
> ### Question 7-16
> Explain why close-in exoplanets have nearly circular orbits. [5]
>
> > [!mine]- Model answer
> > On an eccentric orbit, the star's tidal stretching of the planet changes as the distance changes. Friction from this flexing turns orbital energy into heat while conserving angular momentum, and the lowest-energy orbit for a fixed angular momentum is a circle.
>
>
> ### Question 7-17
> Explain why the Solar System's circular, coplanar orbits point to formation in a disc. [3]
>
> > [!mine]- Model answer
> > Planets that formed from a flat, rotating disc of gas and dust would inherit its common plane and its nearly circular motion, so their orbits would be aligned and round.
>
>
> ### Question 7-18
> Explain why habitable-zone planets around red dwarfs are easier to find than those around Sun-like stars. [5]
>
> > [!mine]- Model answer
> > A dim star's habitable zone is very close in, so planets there have short periods, larger transit probability $R_\star/a$, and bigger Doppler signals because $K \propto P^{-1/3}m_\star^{-2/3}$. They also give deeper transits since the star is small.
>
>
> ### Question 7-19
> Explain how microlensing can reveal a planet. [4]
>
> > [!mine]- Model answer
> > A foreground star's gravity bends light from a background star that passes behind it, magnifying it over weeks. If the lens star has a planet near the line of sight, the planet's own gravity adds a short extra brightening whose size and timing give the planet's mass and separation.
>
>
> ### Question 7-20
> Explain why exoplanets are hard to observe directly. [4]
>
> > [!mine]- Model answer
> > A planet is extremely faint compared with its star, about $10^{-9}$ as bright for Earth in visible light, and lies very close to it on the sky. The star's glare and the telescope's limited resolution swamp the planet's light.
>
>
> ### Question 7-21
> Explain how the transit method finds planets. [4]
>
> > [!mine]- Model answer
> > If a planet's orbit is edge-on to us it passes in front of its star once per orbit, blocking a fraction $(R_p/R_*)^2$ of the light. Regular dips of equal depth reveal the planet, its period and its radius.
>
>
> ### Question 7-22
> Explain why the transit method favours planets with short orbits. [4]
>
> > [!mine]- Model answer
> > The chance of an orbit being aligned for a transit is about $R_*/a$, which is larger for close planets. Short-period planets also transit many times during a survey, so they are easier to confirm.
>
>
> ### Question 7-23
> Explain why hot Jupiters surprised astronomers. [4]
>
> > [!mine]- Model answer
> > Theory based on the Solar System said giant planets form beyond the snow line, so nobody expected Jupiter-sized planets orbiting in a few days. Their existence shows planets can migrate inwards through interactions with the disc or other planets.
>
>
> ### Question 7-24
> Explain why the radial velocity method gives only a minimum mass. [4]
>
> > [!mine]- Model answer
> > Only the component of the star's motion along our line of sight shows up as a Doppler shift. If the orbit is tilted by inclination $i$, the measured amplitude is reduced by $\sin i$, so we find $M_p\sin i$, a lower limit.
>
>
> ### Question 7-25
> Explain why the habitable zone is further out around more luminous stars. [3]
>
> > [!mine]- Model answer
> > A planet's equilibrium temperature depends on the flux it receives, $L/4\pi d^2$. To get the same flux, and so temperatures allowing liquid water, the distance must scale as $\sqrt{L}$.
>
>
> ### Question 7-26
> True or false? The first exoplanet around a Sun-like star was found in 1995. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 51 Pegasi b.
>
>
> ### Question 7-27
> True or false? Most exoplanets have been found by direct imaging. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Most by transits and Doppler.
>
>
> ### Question 7-28
> True or false? The Doppler method measures the planet's spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It measures the star's.
>
>
> ### Question 7-29
> True or false? $m_p\sin I$ is always less than or equal to the true mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\sin I \le 1$.
>
>
> ### Question 7-30
> True or false? Heavier planets produce larger Doppler signals. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $K \propto m_p$.
>
>
> ### Question 7-31
> True or false? Longer-period planets produce larger Doppler signals. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $K \propto P^{-1/3}$.
>
>
> ### Question 7-32
> True or false? Earth's Doppler signal on the Sun has been detected by alien-style surveys of Sun-like stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** 9 cm s⁻¹ is below current precision.
>
>
> ### Question 7-33
> True or false? Transit depth depends on the square of the radius ratio. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Area ratio.
>
>
> ### Question 7-34
> True or false? Transit probability is larger for planets further from their star. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $p \approx R_\star/a$.
>
>
> ### Question 7-35
> True or false? A transiting planet must have a nearly edge-on orbit. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\sin I \approx 1$.
>
>
> ### Question 7-36
> True or false? Transit and Doppler data together give a planet's density. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Radius and true mass.
>
>
> ### Question 7-37
> True or false? Hot Jupiters are the most common type of planet. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 0.5% of Sun-like stars.
>
>
> ### Question 7-38
> True or false? The Solar System's planets have nearly circular, coplanar orbits. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Evidence for a disc.
>
>
> ### Question 7-39
> True or false? Exoplanet eccentricities never exceed 0.3. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Up to about 0.9.
>
>
> ### Question 7-40
> True or false? Tides make close-in orbits more eccentric. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They circularise them.
>
>
> ### Question 7-41
> True or false? Compact multi-planet systems are rare. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 30% of Sun-like stars.
>
>
> ### Question 7-42
> True or false? Microlensing events can be repeated at will. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Each alignment happens once.
>
>
> ### Question 7-43
> True or false? TESS targets bright, nearby stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Easier follow-up.
>
>
> ### Question 7-44
> True or false? The habitable zone is closer to dimmer stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $a \propto \sqrt L$.
>
>
> ### Question 7-45
> True or false? A secondary eclipse occurs when the planet passes behind the star. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Reveals the planet's glow.
>
>
> ### Question 7-46
> True or false? The first exoplanet around a Sun-like star was found in 1995. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 51 Pegasi b.
>
>
> ### Question 7-47
> True or false? Most known exoplanets were found by direct imaging. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Most come from transits and radial velocities.
>
>
> ### Question 7-48
> True or false? A transit can only be seen if the orbit is nearly edge-on. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Otherwise the planet misses the star.
>
>
> ### Question 7-49
> True or false? Bigger planets make deeper transits. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Depth ∝ $R_p^2$.
>
>
> ### Question 7-50
> True or false? Earth would produce a radial velocity signal of about 10 m s⁻¹. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only about 0.09 m s⁻¹.
>
>
> ### Question 7-51
> True or false? Microlensing events repeat regularly. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are one-off alignments.
>
>
> ### Question 7-52
> True or false? Super-Earths and mini-Neptunes are common in our Galaxy. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Though absent from the Solar System.
>
>
> ### Question 7-53
> True or false? Being in the habitable zone guarantees life. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It only allows liquid water.
>
>
> ### Question 7-54
> True or false? The star and planet orbit their common centre of mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** That causes the wobble.
>
>
> ### Question 7-55
> True or false? Kepler's third law gives a transiting planet's orbital distance from its period. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** If the star's mass is known.
>
>
> ### Question 7-56
> A planet of 0.3 Jupiter masses orbits a 0.5 $M_\odot$ star every 2000 days (edge-on, circular). Find the star's radial-velocity amplitude. [3]
>
> > [!mine]- Worked answer
> > $K = (2\pi G/P)^{1/3}m_p/m_\star^{2/3}$
> > $P = 1.73\times10^{8}$ s, $m_p = 5.69\times10^{26}$ kg, $m_\star = 9.95\times10^{29}$ kg
> > $K = (2\pi\times6.67\times10^{-11}/1.73\times10^{8})^{1/3}\times5.69\times10^{26}/(9.95\times10^{29})^{2/3}$
> > $K = 7.68$ m s⁻¹
> > **Answer: 7.68 m s⁻¹**
>
>
> ### Question 7-57
> A 1.0 $M_\odot$ star wobbles with $K = 18$ m s⁻¹ and period 120 days. Find the planet's minimum mass $m_p\sin I$ in Jupiter masses. [3]
>
> > [!mine]- Worked answer
> > $m_p\sin I = K(P/2\pi G)^{1/3}m_\star^{2/3}$
> > $= 18\times(1.04\times10^{7}/(2\pi\times6.67\times10^{-11}))^{1/3}\times(1.99\times10^{30})^{2/3}$
> > $= 8.29\times10^{26}$ kg $= 0.437\,M_J$
> > **Answer: 0.437 M_J**
>
>
> ### Question 7-58
> What fractional dip in brightness does a Jupiter-sized planet (radius 71,492 km) cause when it transits a star of 0.2 $R_\odot$? [2]
>
> > [!mine]- Worked answer
> > $\delta = (R_p/R_\star)^2$
> > $R_p/R_\star = 7.15\times10^{7}/1.39\times10^{8} = 0.514$
> > $\delta = 0.264$ (26.4 %)
> > **Answer: 0.264**
>
>
> ### Question 7-59
> A planet orbits a 1.5 $R_\odot$ star at 1.4 AU. What is the probability, in percent, that its orbit is aligned so that it transits? [2]
>
> > [!mine]- Worked answer
> > $P_\text{transit} \approx R_\star/a$
> > $= 1.04\times10^{9}/2.09\times10^{11}$
> > $= 4.98\times10^{-3} = 0.498$ %
> > **Answer: 0.498 %**
>
>
> ### Question 7-60
> Estimate the distance of the habitable zone around a star of luminosity 1.5 $L_\odot$. [2]
>
> > [!mine]- Worked answer
> > Same flux as Earth: $a_\text{HZ} = 1\text{ AU}\sqrt{L/L_\odot}$
> > $a = \sqrt{1.5}$
> > $a = 1.22$ AU
> > **Answer: 1.22 AU**
>
>
> ### Question 7-61
> A Jupiter-mass planet orbits a Sun-like star at 1.8 AU. The star is 5 pc away. Find the angular size of the star's wobble in microarcseconds. [3]
>
> > [!mine]- Worked answer
> > $a_\star = a(m_p/m_\star)$
> > $a_\star = 1.8\times9.54\times10^{-4} = 1.72\times10^{-3}$ AU
> > $\theta = a_\star/d = 1.72\times10^{-3}/5$ arcsec $= 344$ μas
> > **Answer: 344 μas**
>
>
> ### Question 7-62
> A planet orbits a Sun-like star every 39 days. Estimate its maximum transit duration in hours, using $T \approx (P/\pi)(R_\star/a)$. [3]
>
> > [!mine]- Worked answer
> > $a = P^{2/3} = 0.225$ AU (P in years)
> > $R_\star/a = 6.96\times10^{8}/3.37\times10^{10} = 0.0207$
> > $T = (39\times24/\pi)\times0.0207 = 6.16$ h
> > **Answer: 6.16 h**
>
>
> ### Question 7-63
> A planet of 0.3 Jupiter masses orbits a 0.5 $M_\odot$ star every 13 days (edge-on, circular). Find the star's radial-velocity amplitude. [3]
>
> > [!mine]- Worked answer
> > $K = (2\pi G/P)^{1/3}m_p/m_\star^{2/3}$
> > $P = 1.12\times10^{6}$ s, $m_p = 5.69\times10^{26}$ kg, $m_\star = 9.95\times10^{29}$ kg
> > $K = (2\pi\times6.67\times10^{-11}/1.12\times10^{6})^{1/3}\times5.69\times10^{26}/(9.95\times10^{29})^{2/3}$
> > $K = 41.2$ m s⁻¹
> > **Answer: 41.2 m s⁻¹**
>
>
> ### Question 7-64
> A 1.2 $M_\odot$ star wobbles with $K = 11$ m s⁻¹ and period 14 days. Find the planet's minimum mass $m_p\sin I$ in Jupiter masses. [3]
>
> > [!mine]- Worked answer
> > $m_p\sin I = K(P/2\pi G)^{1/3}m_\star^{2/3}$
> > $= 11\times(1.21\times10^{6}/(2\pi\times6.67\times10^{-11}))^{1/3}\times(2.39\times10^{30})^{2/3}$
> > $= 2.80\times10^{26}$ kg $= 0.147\,M_J$
> > **Answer: 0.147 M_J**
>
>
> ### Question 7-65
> What fractional dip in brightness does an Earth-sized planet (radius 6,371 km) cause when it transits a star of 1.5 $R_\odot$? [2]
>
> > [!mine]- Worked answer
> > $\delta = (R_p/R_\star)^2$
> > $R_p/R_\star = 6.37\times10^{6}/1.04\times10^{9} = 6.11\times10^{-3}$
> > $\delta = 3.73\times10^{-5}$ (3.73\times10^{-3} %)
> > **Answer: 3.73 × 10⁻⁵**
>
>
> ### Question 7-66
> A planet orbits a 0.3 $R_\odot$ star at 1.1 AU. What is the probability, in percent, that its orbit is aligned so that it transits? [2]
>
> > [!mine]- Worked answer
> > $P_\text{transit} \approx R_\star/a$
> > $= 2.09\times10^{8}/1.65\times10^{11}$
> > $= 1.27\times10^{-3} = 0.127$ %
> > **Answer: 0.127 %**
>
>
> ### Question 7-67
> Estimate the distance of the habitable zone around a star of luminosity 0.8 $L_\odot$. [2]
>
> > [!mine]- Worked answer
> > Same flux as Earth: $a_\text{HZ} = 1\text{ AU}\sqrt{L/L_\odot}$
> > $a = \sqrt{0.8}$
> > $a = 0.894$ AU
> > **Answer: 0.894 AU**
>
>
> ### Question 7-68
> A Jupiter-mass planet orbits a Sun-like star at 9.8 AU. The star is 27 pc away. Find the angular size of the star's wobble in microarcseconds. [3]
>
> > [!mine]- Worked answer
> > $a_\star = a(m_p/m_\star)$
> > $a_\star = 9.8\times9.54\times10^{-4} = 9.35\times10^{-3}$ AU
> > $\theta = a_\star/d = 9.35\times10^{-3}/27$ arcsec $= 346$ μas
> > **Answer: 346 μas**
>
>
> ### Question 7-69
> A planet orbits a Sun-like star every 18 days. Estimate its maximum transit duration in hours, using $T \approx (P/\pi)(R_\star/a)$. [3]
>
> > [!mine]- Worked answer
> > $a = P^{2/3} = 0.134$ AU (P in years)
> > $R_\star/a = 6.96\times10^{8}/2.01\times10^{10} = 0.0346$
> > $T = (18\times24/\pi)\times0.0346 = 4.76$ h
> > **Answer: 4.76 h**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
