---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 11
page: "questions"
tags: ["oc/ch11", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] [[11 Simple Notes|Simple]] [[11 Derivations|Derivations]] [[11 Flashcards|Flashcards]] **Questions** [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Practice Questions|◀ 10]] [[12 Practice Questions|12 ▶]]

# 11 · Practice Questions

> [!lede]
> 69 questions for chapter 11

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 11})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 11-1
> Betelgeuse has $L = 1.0\times10^5\,L_\odot$ and $T_\text{eff} = 3500$ K. Find its radius in solar radii and in AU. ($R_\odot = 6.96\times10^8$ m, 1 AU $= 1.50\times10^{11}$ m.) [3]
>
> > [!mine]- Mark scheme
> > - $R/R_\odot = \sqrt{L/L_\odot}\,(5800/T)^2$ ✓
> > - $= 316\times2.75 \approx 870\,R_\odot$ ✓
> > - $= 6.1\times10^{11}$ m ≈ 4 AU ✓
>
>
> ### Question 11-2
> The stars of a visual binary at 2.0 pc are 3.0″ and 6.0″ from their centre of mass, with period 40 yr. Find both masses. [5]
>
> > [!mine]- Mark scheme
> > - $a_1 = 3.0\times2.0 = 6.0$ AU, $a_2 = 12$ AU (arcsec × pc = AU) ✓
> > - $a = 18$ AU ✓
> > - $m_1 + m_2 = a^3/P^2 = 5832/1600 = 3.6\,M_\odot$ ✓
> > - $m_1/m_2 = a_2/a_1 = 2$ ✓
> > - $m_1 = 2.4\,M_\odot$, $m_2 = 1.2\,M_\odot$ ✓
>
>
> ### Question 11-3
> An edge-on double-lined binary has period 10.0 days and speed amplitudes of 50 km s⁻¹ for each star. Find the total mass. [4]
>
> > [!mine]- Mark scheme
> > - $a = (v_1 + v_2)P/2\pi = 10^5\times8.64\times10^5/2\pi = 1.38\times10^{10}$ m ✓
> > - $M = 4\pi^2a^3/GP^2$ ✓
> > - $= 39.5\times2.6\times10^{30}/(6.67\times10^{-11}\times7.46\times10^{11})$ ✓
> > - $\approx 2.1\times10^{30}$ kg ≈ $1.0\,M_\odot$ ✓
>
>
> ### Question 11-4
> Describe the main regions of the HR diagram and explain what determines each star's position. [4]
>
> > [!mine]- Mark scheme
> > - main sequence diagonal band with ~90% of stars, hydrogen burning ✓
> > - giants and supergiants upper right: cool, luminous, large ✓
> > - white dwarfs lower left: hot, faint, tiny ✓
> > - position from $L = 4\pi R^2\sigma T^4$; on the main sequence mass sets position ✓
>
>
> ### Question 11-5
> Explain why eclipsing binaries are needed for precise stellar masses and radii. [3]
>
> > [!mine]- Mark scheme
> > - spectroscopy measures only $v\sin i$, so masses as $m\sin^3 i$ ✓
> > - eclipses imply $i \approx 90°$, giving true masses via Kepler ✓
> > - eclipse durations times orbital speed give stellar radii ✓
>
>
> ### Question 11-6
> A star has luminosity $100\,L_\odot$ and temperature 3500 K. Calculate its radius in solar radii ($T_\odot = 5800$ K). [3]
>
> > [!mine]- Mark scheme
> > - $R/R_\odot = \sqrt{L/L_\odot}\,(T_\odot/T)^2$ ✓
> > - $= 10\times(1.657)^2$ ✓
> > - $= 27\,R_\odot$ ✓
>
>
> ### Question 11-7
> In a binary with period 10 years and separation 5 AU, one star moves 3 times faster than the other. Calculate both masses. [3]
>
> > [!mine]- Mark scheme
> > - $M_1 + M_2 = a^3/P^2 = 125/100 = 1.25\,M_\odot$ ✓
> > - mass ratio 3:1, heavier star moves slower ✓
> > - $0.94\,M_\odot$ and $0.31\,M_\odot$ ✓
>
>
> ### Question 11-8
> Explain why giants must be much larger than main-sequence stars of the same temperature. [3]
>
> > [!mine]- Model answer
> > Each square metre of a star's surface emits $\sigma T^4$, so at the same temperature the luminosity is proportional to surface area $4\pi R^2$. Giants are 100 to 10 000 times more luminous at the same temperature, so their radii must be 10 to 100 times larger.
>
>
> ### Question 11-9
> Explain why white dwarfs must be very small. [4]
>
> > [!mine]- Model answer
> > White dwarfs are hot, so each square metre emits strongly, yet their total luminosity is tiny. From $L = 4\pi R^2\sigma T^4$ their surface area must be very small, about Earth-sized.
>
>
> ### Question 11-10
> Explain why the main sequence contains most stars. [3]
>
> > [!mine]- Model answer
> > A star spends about 90% of its life fusing hydrogen in its core, and during this stage its luminosity and temperature change little. So at any moment most stars are caught in this stage, which forms the main sequence.
>
>
> ### Question 11-11
> Explain why the brightest stars in the sky are mostly giants even though giants are rare. [3]
>
> > [!mine]- Model answer
> > Luminous stars can be seen from very great distances, so they are drawn from a huge volume of space. Faint red dwarfs, though far more common, are only visible very close by. A brightness-limited sample therefore over-represents luminous stars.
>
>
> ### Question 11-12
> Explain why the centre of mass of a binary does not accelerate. [3]
>
> > [!mine]- Model answer
> > The two stars pull on each other with equal and opposite forces (Newton's third law). Adding their equations of motion gives $d^2(m_1\vec r_1 + m_2\vec r_2)/dt^2 = 0$, so the centre of mass moves at constant velocity.
>
>
> ### Question 11-13
> Explain why Kepler's third law for a binary involves the total mass. [4]
>
> > [!mine]- Model answer
> > Subtracting the two stars' equations of motion gives an equation for their separation with acceleration $G(m_1 + m_2)/r^2$. Both stars accelerate towards each other, so the relative orbit behaves like a single body orbiting the total mass.
>
>
> ### Question 11-14
> Explain why the heavier star in a binary moves more slowly. [3]
>
> > [!mine]- Model answer
> > The centre of mass stays fixed, so $m_1\vec r_1 = -m_2\vec r_2$ and $m_1\vec v_1 = -m_2\vec v_2$. Equal and opposite momenta mean the heavier star has the smaller orbit and the lower speed.
>
>
> ### Question 11-15
> Explain why eclipsing spectroscopic binaries give the most accurate stellar masses. [4]
>
> > [!mine]- Model answer
> > Spectroscopy gives speeds times $\sin i$, which leaves the masses uncertain. Eclipses only happen when the orbit is nearly edge-on, so $\sin i \approx 1$ and the true speeds, orbit size and masses follow from Kepler's law. The eclipse durations also give the stars' radii.
>
>
> ### Question 11-16
> Explain how the mass function can reveal a black hole. [4]
>
> > [!mine]- Model answer
> > If only one star's spectrum is visible, its period and speed give $f(m_2) = Pv_1^3/2\pi G$, which is always less than the companion's mass. If this lower limit exceeds about 3 $M_\odot$ and the companion emits no light, it is too heavy to be a neutron star or white dwarf, so it is a black hole.
>
>
> ### Question 11-17
> Explain why massive stars have much shorter lives than low-mass stars. [3]
>
> > [!mine]- Model answer
> > A star's fuel supply is proportional to its mass, but its luminosity rises steeply, as about $M^{3.5}$. The lifetime is fuel over burning rate, $t \propto M/L \propto M^{-2.5}$, so a 10 $M_\odot$ star lives about 300 times shorter than the Sun.
>
>
> ### Question 11-18
> Explain why stars cannot be less massive than about 0.08 $M_\odot$. [3]
>
> > [!mine]- Model answer
> > Below this mass, the core never gets hot and dense enough for sustained hydrogen fusion before electron degeneracy pressure halts the contraction. Such objects become brown dwarfs.
>
>
> ### Question 11-19
> Explain why HR diagrams can use colour instead of temperature. [4]
>
> > [!mine]- Model answer
> > Stars radiate approximately as blackbodies, and the peak of the spectrum shifts with temperature (Wien's law). The ratio of blue to visual flux, expressed as $B - V$, therefore rises smoothly with temperature and is easy to measure with two filters.
>
>
> ### Question 11-20
> Explain how the H–R diagram shows stellar radii. [4]
>
> > [!mine]- Model answer
> > Since $L = 4\pi R^2\sigma T^4$, stars of the same radius lie along lines of slope 4 in log $L$ against log $T$. Stars above the main sequence at the same temperature are more luminous, so they must be larger (giants); those below are smaller (white dwarfs).
>
>
> ### Question 11-21
> Explain why most stars lie on the main sequence. [4]
>
> > [!mine]- Model answer
> > The main sequence is the stage when stars fuse hydrogen in their cores, which is by far the longest stage of a star's life. A snapshot of many stars therefore catches most of them in this stage.
>
>
> ### Question 11-22
> Explain why the brightest stars in the sky are not the nearest ones. [4]
>
> > [!mine]- Model answer
> > Nearby space is dominated by faint red dwarfs. Luminous stars are rare but so bright that they can be seen from hundreds of parsecs, so a list of the brightest-looking stars is dominated by these rare, distant giants and hot stars.
>
>
> ### Question 11-23
> Explain how binary stars give stellar masses. [4]
>
> > [!mine]- Model answer
> > Two stars orbit their common centre of mass. Kepler's third law with the period and separation gives the total mass, and the ratio of their orbital speeds or distances from the centre of mass gives the mass ratio, so both masses follow.
>
>
> ### Question 11-24
> Explain why the luminosity class of a star can be read from its spectral lines. [4]
>
> > [!mine]- Model answer
> > Giants have much larger radii and lower surface gravity than dwarfs of the same temperature, so their atmospheres are less dense. Lower pressure gives narrower lines, so line widths reveal whether a star is a dwarf, giant or supergiant.
>
>
> ### Question 11-25
> Explain why stellar mass controls a main-sequence star's properties. [4]
>
> > [!mine]- Model answer
> > A more massive star needs higher central pressure and temperature to support itself, so fusion runs much faster. This gives higher luminosity, larger radius and hotter surface, so mass sets where a star sits on the main sequence.
>
>
> ### Question 11-26
> True or false? Luminosity can be found from flux alone. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Distance is also needed.
>
>
> ### Question 11-27
> True or false? Lines of constant radius are straight on a log–log HR diagram. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\log L = 2\log R + 4\log T + $ const.
>
>
> ### Question 11-28
> True or false? Giants are hot and faint. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Cool and luminous.
>
>
> ### Question 11-29
> True or false? White dwarfs are about the size of Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Hot but faint.
>
>
> ### Question 11-30
> True or false? The Sun is one of the most luminous stars among the 1000 brightest. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is one of the least.
>
>
> ### Question 11-31
> True or false? Upper main-sequence stars are larger than lower ones. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Up to about 10 $R_\odot$.
>
>
> ### Question 11-32
> True or false? A small B−V means a red star. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It means blue.
>
>
> ### Question 11-33
> True or false? Luminosity class V means main sequence. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Dwarfs.
>
>
> ### Question 11-34
> True or false? Most stars in space are luminous giants. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Most are red dwarfs.
>
>
> ### Question 11-35
> True or false? About half the points of light in the sky are binaries. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Unresolved multiples.
>
>
> ### Question 11-36
> True or false? Both stars in a binary orbit the centre of mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Opposite sides.
>
>
> ### Question 11-37
> True or false? The heavier star in a binary moves faster. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It moves slower.
>
>
> ### Question 11-38
> True or false? Kepler's third law for a binary uses the separation $a_1 + a_2$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Relative orbit.
>
>
> ### Question 11-39
> True or false? Face-on binaries show large Doppler shifts. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** No line-of-sight motion.
>
>
> ### Question 11-40
> True or false? The mass function equals the companion's mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is a lower limit.
>
>
> ### Question 11-41
> True or false? Eclipses require a nearly edge-on orbit. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $i \approx 90°$.
>
>
> ### Question 11-42
> True or false? $L \propto M^{3.5}$ applies to main-sequence stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Approximately.
>
>
> ### Question 11-43
> True or false? Massive stars live longer because they have more fuel. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They burn it far faster.
>
>
> ### Question 11-44
> True or false? The Sun will spend about 10 Gyr on the main sequence. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Roughly.
>
>
> ### Question 11-45
> True or false? Objects below 0.08 $M_\odot$ fuse hydrogen steadily. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are brown dwarfs.
>
>
> ### Question 11-46
> True or false? The H–R diagram plots luminosity against temperature. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Temperature increases to the left.
>
>
> ### Question 11-47
> True or false? Red giants have small radii. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are tens to hundreds of solar radii.
>
>
> ### Question 11-48
> True or false? Main-sequence stars are fusing hydrogen in their cores. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The defining property.
>
>
> ### Question 11-49
> True or false? Stellar masses are mostly measured from binaries. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The only direct method.
>
>
> ### Question 11-50
> True or false? Supergiants are luminosity class I. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Class V are dwarfs.
>
>
> ### Question 11-51
> True or false? Most stars are more massive than the Sun. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Most are red dwarfs.
>
>
> ### Question 11-52
> True or false? Doubling temperature at fixed radius doubles luminosity. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It multiplies it by 16.
>
>
> ### Question 11-53
> True or false? Visual binaries can be seen as two stars in a telescope. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** They are resolved.
>
>
> ### Question 11-54
> True or false? The Sun is a main-sequence star. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Type G2 V.
>
>
> ### Question 11-55
> True or false? White dwarfs are about the size of Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 0.01 $R_\odot$.
>
>
> ### Question 11-56
> A star 15 pc away delivers a bolometric flux of 6.90 × 10⁻¹² W m⁻². Find its luminosity in solar units. [3]
>
> > [!mine]- Worked answer
> > $L = 4\pi d^2F$
> > $d = 4.63\times10^{17}$ m
> > $L = 4\pi(4.63\times10^{17})^2\times6.90\times10^{-12} = 1.86\times10^{25}$ W
> > $L = 0.0485\,L_\odot$
> > **Answer: 0.0485 L_☉**
>
>
> ### Question 11-57
> Barnard's Star has $L = 3.50 × 10⁻³\,L_\odot$ and $T = 3200$ K. Find its radius in solar radii. [2]
>
> > [!mine]- Worked answer
> > $R/R_\odot = (L/L_\odot)^{1/2}(T_\odot/T)^2$
> > $= \sqrt{3.50 × 10⁻³}\times(5772/3200)^2$
> > $R = 0.192\,R_\odot$
> > **Answer: 0.192 R_☉**
>
>
> ### Question 11-58
> A visual binary has a semi-major axis of 26 AU and a period of 54 years. Find the total mass. [2]
>
> > [!mine]- Worked answer
> > $M_1 + M_2 = a^3/P^2$ (AU, yr)
> > $= 26^3/54^2$
> > $= 6.03\,M_\odot$
> > **Answer: 6.03 M_☉**
>
>
> ### Question 11-59
> In a binary of total mass 20 $M_\odot$ the stars orbit at 48 and 75 km s⁻¹. Find the mass of the slower star. [2]
>
> > [!mine]- Worked answer
> > $M_1/M_2 = v_2/v_1$
> > $M_1 = M\,v_2/(v_1 + v_2)$
> > $M_1 = 20\times75/123 = 12.2\,M_\odot$
> > **Answer: 12.2 M_☉**
>
>
> ### Question 11-60
> Use $L \propto M^{3.5}$ and $t \approx 10\text{ Gyr}(M/M_\odot)^{-2.5}$ to estimate the main-sequence lifetime of a 17 $M_\odot$ star. [2]
>
> > [!mine]- Worked answer
> > $L = 17^{3.5} = 2.03\times10^{4}\,L_\odot$
> > $t \propto M/L \propto M^{-2.5}$
> > $t = 10\times17^{-2.5} = 8.39\times10^{-3}$ Gyr
> > **Answer: 8.39 × 10⁻³ Gyr**
>
>
> ### Question 11-61
> A star has luminosity 0.0230 $L_\odot$. Find its absolute bolometric magnitude ($M_{\text{bol},\odot} = 4.74$). [2]
>
> > [!mine]- Worked answer
> > $M = M_\odot - 2.5\log_{10}(L/L_\odot)$
> > $M = 4.74 - 2.5\log_{10}(0.0230)$
> > $M = 8.84$
> > **Answer: 8.84**
>
>
> ### Question 11-62
> An eclipsing (edge-on) double-lined binary has period 5.7 days and orbital speeds 100 and 120 km s⁻¹. Find the total mass. [4]
>
> > [!mine]- Worked answer
> > $a = (v_1 + v_2)P/2\pi$; $M = 4\pi^2a^3/GP^2 = P(v_1+v_2)^3/2\pi G$
> > $(v_1 + v_2) = 2.20\times10^{5}$ m s⁻¹, $P = 4.92\times10^{5}$ s
> > $M = 4.92\times10^{5}\times(2.20\times10^{5})^3/(2\pi\times6.67\times10^{-11}) = 1.25\times10^{31}$ kg
> > $M = 6.29\,M_\odot$
> > **Answer: 6.29 M_☉**
>
>
> ### Question 11-63
> A star 5 pc away delivers a bolometric flux of 4.10 × 10⁻⁹ W m⁻². Find its luminosity in solar units. [3]
>
> > [!mine]- Worked answer
> > $L = 4\pi d^2F$
> > $d = 1.54\times10^{17}$ m
> > $L = 4\pi(1.54\times10^{17})^2\times4.10\times10^{-9} = 1.23\times10^{27}$ W
> > $L = 3.20\,L_\odot$
> > **Answer: 3.20 L_☉**
>
>
> ### Question 11-64
> Rigel has $L = 1.20 × 10⁵\,L_\odot$ and $T = 12000$ K. Find its radius in solar radii. [2]
>
> > [!mine]- Worked answer
> > $R/R_\odot = (L/L_\odot)^{1/2}(T_\odot/T)^2$
> > $= \sqrt{1.20 × 10⁵}\times(5772/12000)^2$
> > $R = 80.1\,R_\odot$
> > **Answer: 80.1 R_☉**
>
>
> ### Question 11-65
> A visual binary has a semi-major axis of 4.6 AU and a period of 9.3 years. Find the total mass. [2]
>
> > [!mine]- Worked answer
> > $M_1 + M_2 = a^3/P^2$ (AU, yr)
> > $= 4.6^3/9.3^2$
> > $= 1.13\,M_\odot$
> > **Answer: 1.13 M_☉**
>
>
> ### Question 11-66
> In a binary of total mass 4 $M_\odot$ the stars orbit at 53 and 79 km s⁻¹. Find the mass of the slower star. [2]
>
> > [!mine]- Worked answer
> > $M_1/M_2 = v_2/v_1$
> > $M_1 = M\,v_2/(v_1 + v_2)$
> > $M_1 = 4\times79/132 = 2.39\,M_\odot$
> > **Answer: 2.39 M_☉**
>
>
> ### Question 11-67
> Use $L \propto M^{3.5}$ and $t \approx 10\text{ Gyr}(M/M_\odot)^{-2.5}$ to estimate the main-sequence lifetime of a 0.64 $M_\odot$ star. [2]
>
> > [!mine]- Worked answer
> > $L = 0.64^{3.5} = 0.210\,L_\odot$
> > $t \propto M/L \propto M^{-2.5}$
> > $t = 10\times0.64^{-2.5} = 30.5$ Gyr
> > **Answer: 30.5 Gyr**
>
>
> ### Question 11-68
> A star has luminosity 55.0 $L_\odot$. Find its absolute bolometric magnitude ($M_{\text{bol},\odot} = 4.74$). [2]
>
> > [!mine]- Worked answer
> > $M = M_\odot - 2.5\log_{10}(L/L_\odot)$
> > $M = 4.74 - 2.5\log_{10}(55.0)$
> > $M = 0.39$
> > **Answer: 0.39**
>
>
> ### Question 11-69
> An eclipsing (edge-on) double-lined binary has period 29 days and orbital speeds 74 and 98 km s⁻¹. Find the total mass. [4]
>
> > [!mine]- Worked answer
> > $a = (v_1 + v_2)P/2\pi$; $M = 4\pi^2a^3/GP^2 = P(v_1+v_2)^3/2\pi G$
> > $(v_1 + v_2) = 1.72\times10^{5}$ m s⁻¹, $P = 2.51\times10^{6}$ s
> > $M = 2.51\times10^{6}\times(1.72\times10^{5})^3/(2\pi\times6.67\times10^{-11}) = 3.04\times10^{31}$ kg
> > $M = 15.3\,M_\odot$
> > **Answer: 15.3 M_☉**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
