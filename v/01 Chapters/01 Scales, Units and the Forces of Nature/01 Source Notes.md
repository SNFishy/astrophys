---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "source"
tags: ["oc/ch01", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> **Source** [[01 Simple Notes|Simple]] [[01 Derivations|Derivations]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Source Notes|2 ▶]]

# 1 · Scales, Units and the Forces of Nature

> [!lede]
> The full notes for chapter 1, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 1, strip: true})
```

> [!hero] Chapter 1 · Source Notes
> Written for this site in plain words from Winn lectures 1–2; Norton chapter 1 (§1.4–1.10) and §2.2, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 1})
```

## Contents
[[#1.1 What astrophysics is|1.1]] · [[#1.2 Zooming out: units for each scale|1.2]] · [[#1.3 Powers of ten, significant figures and logarithms|1.3]] · [[#1.4 Logarithmic charts and power laws|1.4]] · [[#1.5 Units and dimensional analysis|1.5]] · [[#1.6 Zooming in: from people to quarks|1.6]] · [[#1.7 Quantum ideas that make atoms work|1.7]] · [[#1.8 The four fundamental forces|1.8]] · [[#1.9 Why gravity rules the cosmos|1.9]] · [[#1.10 Measurement and uncertainty|1.10]]

## 1.1 What astrophysics is

> [!sec]- Read 1.1
> - **Astronomy** is the careful observation of the sky, practised for thousands of years. **Astrophysics** applies the laws of physics to explain what we see, and sometimes reveals new physics.
> - Astrophysics began with **Newton** in the 17th century, who explained planetary motion with his laws of motion and gravity. The word itself dates from the mid-19th century, when **photography** and **spectroscopy** let astronomers record faint objects and compare starlight with laboratory experiments.
> - No other science covers such a range of scales: from nanometres to billions of light-years, and from the radiation of one electron to the output of trillions of suns.


## 1.2 Zooming out: units for each scale

> [!sec]- Read 1.2
> No single scale factor makes the whole Universe comprehensible, so astronomers switch units as they zoom out. Each unit is chosen so that the numbers stay near 1.
>
> | Scale | Unit | In metres | In the previous unit |
> |---|---|---|---|
> | Planets | Earth radius $R_\oplus$ | $6.4\times10^6$ m | — |
> | Stars | Solar radius $R_\odot$ | $7.0\times10^8$ m | about $109\,R_\oplus$ |
> | Planetary systems | astronomical unit (AU) | $1.5\times10^{11}$ m | about $215\,R_\odot$ |
> | Between stars | parsec (pc) | $3.1\times10^{16}$ m | $206\,265$ AU |
> | Galaxies | kiloparsec (kpc) | $3.1\times10^{19}$ m | 1000 pc |
> | Between galaxies | megaparsec (Mpc) | $3.1\times10^{22}$ m | 1000 kpc |
> | Observable Universe | gigaparsec (Gpc) | $3.1\times10^{25}$ m | 1000 Mpc |
>
> - Neptune has a radius of about $4\,R_\oplus$ and Jupiter about $11\,R_\oplus$; the Sun is about $109\,R_\oplus$.
> - Mercury orbits at about 0.4 AU and Jupiter at 5.2 AU.
> - A **light-year** is the distance light travels in a year, just under $10^{16}$ m. The nearest star, **Proxima Centauri**, is 4.2 ly away. Professionals prefer the **parsec**, about 3.26 ly. Typical distances between neighbouring stars are 1–2 pc.
> - A typical spiral galaxy is 10–20 kpc across; neighbouring galaxies are a few Mpc apart; galaxies gather into clusters joined by filaments in a **cosmic web**. At about $10^{26}$ m the Universe looks uniform: this is the scale of the **observable Universe**.
> - Masses use the Earth mass $M_\oplus = 6.0\times10^{24}$ kg, the Jupiter mass $M_J \approx 318\,M_\oplus$ and the solar mass $M_\odot = 2.0\times10^{30}$ kg. Luminosities use $L_\odot = 3.8\times10^{26}$ W.


## 1.3 Powers of ten, significant figures and logarithms

> [!sec]- Read 1.3
> - **Scientific notation** writes a number as $a\times10^n$ with $1 \le a < 10$. Multiplying adds the powers, $10^a\times10^b = 10^{a+b}$; dividing subtracts them; $(10^a)^b = 10^{ab}$.
> - An **order of magnitude** is a factor of 10. Astronomers often want an answer only to the nearest order of magnitude: is it $10^{20}$ or $10^{30}$?
> - Quote answers to the same number of **significant figures** as the least precise data, and keep extra figures in intermediate steps.
> - The **logarithm** (base 10) of a number is the power to which 10 must be raised to give it: $\log_{10}1000 = 3$, $\log_{10}1 = 0$, $\log_{10}0.1 = -1$. Rules: $\log(ab) = \log a + \log b$, $\log(a/b) = \log a - \log b$, $\log(a^n) = n\log a$.
> - Natural logarithms use base $e = 2.718\ldots$: $\ln x = 2.303\log_{10}x$.


## 1.4 Logarithmic charts and power laws

> [!sec]- Read 1.4
> - On a **logarithmic axis** each equal step is a factor of 10, so huge ranges fit on one chart and small objects are not crowded against the origin.
> - A straight line on a **log–log plot** means a **power law**: if $\log y = a\log x + b$ then $y = 10^b x^a$, so $y \propto x^a$. The **slope** of the line is the power $a$.
> - The radius–mass chart of objects up to stellar masses shows four regimes:
>   1. **Rocky bodies** (below about $1\,M_\oplus$): $R \propto M^{1/3}$, the law for a fixed density.
>   2. **Gas-rich planets**: $R \propto M^{1/2}$ roughly: bigger bodies are less dense.
>   3. **Giant planets and brown dwarfs** (about $100$–$10^4\,M_\oplus$): slope near 0. Adding mass hardly changes the radius, because gravity compresses the material and **degeneracy pressure** takes over.
>   4. **Stars**: $R \propto M$ roughly. Gravity squeezes the core until **nuclear fusion** ignites.
> - Other ways to straighten curves: plot $y$ against $x^2$, or $\ln y$ against $x$ for an exponential $y = Ae^{kx}$ (slope $k$).


## 1.5 Units and dimensional analysis

> [!sec]- Read 1.5
> - SI base units used in astrophysics: metre, kilogram, second, kelvin, ampere, mole. Astronomers also use CGS units (centimetre, gram, erg $= 10^{-7}$ J) in research papers.
> - Every term in a valid equation must have the same **dimensions**. Checking units catches algebra mistakes, and **dimensional analysis** can estimate the form of an answer. For example, a free-fall time from $G$ (m³ kg⁻¹ s⁻²) and density $\rho$ (kg m⁻³) must be $t \sim 1/\sqrt{G\rho}$.
> - The **electronvolt** (eV) is the energy gained by an electron through 1 V: $1\text{ eV} = 1.6\times10^{-19}$ J. It suits atoms (eV), nuclei (MeV) and particle physics (GeV, TeV).


## 1.6 Zooming in: from people to quarks

> [!sec]- Read 1.6
> - A metre is the human scale. A micron ($10^{-6}$ m) is the size of bacteria and about twice the wavelength of visible light, where **diffraction** stops light being focused sharply.
> - By $10^{-9}$ m (nanometres) we see molecules jiggling: their random motion is **heat**.
> - Atoms are about $10^{-10}$ m across: the **Bohr radius** is $5.3\times10^{-11}$ m. A nucleus is about 10⁵ times smaller, a few **femtometres** ($10^{-15}$ m). If a nucleus were a marble, its electron cloud would be the size of a sports field.
> - An oxygen nucleus holds 8 **protons** and 8 **neutrons** (nucleons). Inside each nucleon are **quarks** held by **gluons**.
> - The **electron** carries charge $-e$, with $e = 1.6\times10^{-19}$ C; the **proton** carries $+e$ and is about **1836** times more massive. The **neutron** is neutral and slightly heavier than the proton. **Neutrinos** are neutral and at least a million times lighter than the electron.


## 1.7 Quantum ideas that make atoms work

> [!sec]- Read 1.7
> - Particles are described by a **wave function**, a cloud that gives the probability of finding the particle in each place. It can interfere like other waves.
> - **Heisenberg's uncertainty principle**: $\Delta x\,\Delta p \gtrsim \hbar/2$ with $\hbar = h/2\pi = 1.05\times10^{-34}$ J s. Squeezing a particle into a smaller region raises its momentum spread.
> - This is why atoms are stable: an electron confined near the nucleus would gain a large momentum, and kinetic energy, so it settles into a cloud of size set by the balance between electrical attraction and this "confinement" energy.
> - The proton is much heavier than the electron, so for the same momentum spread its wave function is much smaller.


## 1.8 The four fundamental forces

> [!sec]- Read 1.8
> | Force | Range | Acts on | Typical role |
> |---|---|---|---|
> | **Gravity** | infinite, $1/r^2$ | mass (always attractive) | planets, stars, galaxies, the Universe |
> | **Electromagnetism** | infinite, $1/r^2$ | charge (attracts or repels) | atoms, chemistry, light, magnetic fields |
> | **Strong nuclear** | about $10^{-15}$ m | quarks and nucleons | binds nuclei; powers fusion |
> | **Weak nuclear** | about $10^{-18}$ m | all fermions, incl. neutrinos | beta decay; turns protons into neutrons in fusion |
>
> - **Gravity**: $F = GMm/r^2$, with $G = 6.67\times10^{-11}$ N m² kg⁻². Gravitational potential energy $U = -GMm/r$: as a body falls, $U$ becomes more negative and its kinetic energy rises.
> - **Electromagnetism**: Coulomb's law $F = q_1q_2/(4\pi\varepsilon_0 r^2)$, with $1/4\pi\varepsilon_0 = 9.0\times10^9$ N m² C⁻². Like charges repel. Moving charges make magnetic fields; **accelerating charges radiate** electromagnetic waves (photons).
> - **Strong force**: very short-ranged; acts like glue between touching nucleons, strong enough to beat the protons' electric repulsion, and repulsive at even shorter distances so nuclei are hard to compress.
> - **Weak force**: lets nucleons change identity. A free neutron decays into a proton, an electron and an antineutrino in about 10–15 minutes (half-life about 10 min). The missing momentum in this **beta decay** revealed the neutrino.


## 1.9 Why gravity rules the cosmos

> [!sec]- Read 1.9
> - For two protons the ratio of electric to gravitational force is $F_e/F_g = e^2/(4\pi\varepsilon_0Gm_p^2) \approx 10^{36}$, independent of distance.
> - Yet gravity dominates large scales because **mass is always positive**, so gravity always adds up, while positive and negative charges attract each other into **neutral** atoms and cancel.
> - Everyday contact forces (pushing, friction, tension) are leftover electromagnetic forces between neutral atoms, shaped by quantum mechanics.
> - Gravity, though feeble, is never cancelled, so it sculpts planets, stars, galaxies and the Universe as a whole.


## 1.10 Measurement and uncertainty

> [!sec]- Read 1.10
> - **Random uncertainties** scatter repeated measurements about the true value; they shrink as more measurements are averaged. **Systematic uncertainties** shift all values the same way and do not average away.
> - The **standard deviation** $\sigma$ describes the scatter of single readings; the **uncertainty in the mean** of $N$ readings is $\sigma/\sqrt N$.
> - For **counting** randomly occurring events, such as photons arriving at a detector, the uncertainty in a count $N$ is $\sqrt N$, so the fractional uncertainty is $1/\sqrt N$. To halve it you need four times as many photons.
> - Combining uncertainties: for sums and differences add absolute uncertainties in quadrature; for products and quotients add fractional uncertainties in quadrature; for $y = x^n$ the fractional uncertainty is multiplied by $|n|$.

## Key Terms

[[01 Definitions#Astrophysics|astrophysics]], [[01 Definitions#Astronomy|astronomy]], [[01 Definitions#Earth radius|earth radius]], [[01 Definitions#Solar radius|solar radius]], [[01 Definitions#Astronomical unit|astronomical unit]], [[01 Definitions#Light-year|light-year]], [[01 Definitions#Parsec|parsec]], [[01 Definitions#Solar mass|solar mass]], [[01 Definitions#Solar luminosity|solar luminosity]], [[01 Definitions#Order of magnitude|order of magnitude]], [[01 Definitions#Scientific notation|scientific notation]], [[01 Definitions#Significant figures|significant figures]], [[01 Definitions#Logarithm|logarithm]], [[01 Definitions#Logarithmic scale|logarithmic scale]], [[01 Definitions#Power law|power law]], [[01 Definitions#Dimensional analysis|dimensional analysis]], [[01 Definitions#Electronvolt|electronvolt]], [[01 Definitions#Micron|micron]], [[01 Definitions#Bohr radius|bohr radius]], [[01 Definitions#Femtometre|femtometre]], [[01 Definitions#Nucleon|nucleon]], [[01 Definitions#Neutrino|neutrino]], [[01 Definitions#Wave function|wave function]], [[01 Definitions#Uncertainty principle|uncertainty principle]], [[01 Definitions#Fundamental force|fundamental force]], [[01 Definitions#Strong nuclear force|strong nuclear force]], [[01 Definitions#Weak nuclear force|weak nuclear force]], [[01 Definitions#Beta decay|beta decay]], [[01 Definitions#Random uncertainty|random uncertainty]], [[01 Definitions#Systematic uncertainty|systematic uncertainty]], [[01 Definitions#Counting uncertainty|counting uncertainty]]

## Summary

Astrophysics spans about 60 orders of magnitude, so we use convenient units (R⊕, R☉, AU, pc), powers of ten, logarithms and power laws; four forces act in nature, and gravity dominates large scales because it is always attractive while electric charges cancel.

---
Worked problems are in [[01 Practice Questions]] and the chapter paper is [[01 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 1})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
