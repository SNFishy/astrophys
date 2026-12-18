---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 5
page: "questions"
tags: ["oc/ch05", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] [[05 Simple Notes|Simple]] [[05 Derivations|Derivations]] [[05 Flashcards|Flashcards]] **Questions** [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Practice Questions|◀ 4]] [[06 Practice Questions|6 ▶]]

# 5 · Practice Questions

> [!lede]
> 69 questions for chapter 5

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 5})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 5-1
> Use the Stefan–Boltzmann law to find the radius of a star with $L = 100\,L_\odot$ and $T_\text{eff} = 4000$ K. ($L_\odot = 3.8\times10^{26}$ W.) [3]
>
> > [!mine]- Mark scheme
> > - $R = \sqrt{L/4\pi\sigma T^4}$ ✓
> > - $= \sqrt{3.8\times10^{28}/(4\pi\times5.67\times10^{-8}\times(4000)^4)}$ ✓
> > - $= 2.1\times10^{10}$ m ≈ $30\,R_\odot$ ✓
>
>
> ### Question 5-2
> Compare the properties of a gas of particles and a gas of photons in thermal equilibrium. [5]
>
> > [!mine]- Mark scheme
> > - particles: mean energy $\tfrac32kT$; photons: about $2.7kT$ ✓
> > - particle number fixed; photon number density $\propto T^3$ ✓
> > - particle energy density $\tfrac32nkT$; photon $aT^4$ ✓
> > - particle pressure $nkT$; photon $u/3 = aT^4/3$ ✓
> > - photon flux $\sigma T^4$ (Stefan–Boltzmann) ✓
>
>
> ### Question 5-3
> State Kirchhoff's three laws of spectra and give an astronomical example of each. [3]
>
> > [!mine]- Mark scheme
> > - hot dense body → continuous spectrum (e.g. a star's interior/photosphere) ✓
> > - hot thin gas → emission lines (e.g. an H II region / nebula) ✓
> > - cool thin gas in front of a hot source → absorption lines (e.g. stellar spectra) ✓
>
>
> ### Question 5-4
> Calculate the wavelength of the photon emitted when hydrogen drops from $n = 4$ to $n = 2$, and name the series. [3]
>
> > [!mine]- Mark scheme
> > - $\Delta E = 13.6(1/4 - 1/16) = 2.55$ eV ✓
> > - $\lambda = 1240/2.55 = 486$ nm ✓
> > - Balmer series (Hβ) ✓
>
>
> ### Question 5-5
> Explain why photons take thousands of years to escape the Sun even though they travel at the speed of light. [3]
>
> > [!mine]- Mark scheme
> > - photons are repeatedly absorbed and re-emitted / scattered with a very short mean free path ✓
> > - each step is in a random direction so distance grows only as $\sqrt N\ell$ ✓
> > - escaping $R$ needs $(R/\ell)^2$ steps, giving $t \sim R^2/\ell c \approx 10^4$–$10^5$ yr ✓
>
>
> ### Question 5-6
> A star has radius $2.0\,R_\odot$ and surface temperature 8000 K. Calculate its luminosity in solar units ($T_\odot = 5800$ K). [3]
>
> > [!mine]- Mark scheme
> > - $L/L_\odot = (R/R_\odot)^2(T/T_\odot)^4$ ✓
> > - $= 4\times(1.38)^4$ ✓
> > - $= 14.5\,L_\odot$ ✓
>
>
> ### Question 5-7
> Calculate the peak wavelength of radiation from a 300 K body and state the part of the spectrum. [2]
>
> > [!mine]- Mark scheme
> > - $\lambda = 2.9\times10^{-3}/300 = 9.7\times10^{-6}$ m ✓
> > - infrared ✓
>
>
> ### Question 5-8
> Explain why the flux from a blackbody rises as $T^4$. [4]
>
> > [!mine]- Model answer
> > In a photon gas the number of photons rises as $T^3$ because hotter charges create more photons, each photon carries energy of order $kT$, and all travel at $c$. The flux is number density times energy times speed, so it scales as $T^3\times T = T^4$.
>
>
> ### Question 5-9
> Explain why hotter bodies look bluer. [3]
>
> > [!mine]- Model answer
> > The typical photon energy in thermal radiation is a few $kT$, so the peak wavelength $\lambda \approx hc/5kT$ falls as $T$ rises (Wien's law). Hot stars emit most strongly at short, blue or ultraviolet wavelengths; cool stars peak in the red or infrared.
>
>
> ### Question 5-10
> Explain why the number of photons in a box is not fixed, unlike the number of gas particles. [4]
>
> > [!mine]- Model answer
> > Photons are created whenever charges accelerate and destroyed when they are absorbed. Heating the walls makes the charges accelerate harder and emit more photons, so the photon number density rises with temperature as $T^3$, whereas gas particles are neither created nor destroyed.
>
>
> ### Question 5-11
> Explain how a gas exerts pressure. [4]
>
> > [!mine]- Model answer
> > Particles moving randomly collide with surfaces and bounce back, each transferring momentum $2mv_\perp$. The momentum delivered per unit time per unit area is a force per area, the pressure, which works out to $P = nkT$.
>
>
> ### Question 5-12
> Explain why stars show absorption lines rather than emission lines. [4]
>
> > [!mine]- Model answer
> > Light from a star's hot, dense interior has a continuous spectrum. As it passes through the cooler, thinner gas of the atmosphere, atoms absorb photons at the exact energies of their electron transitions, removing light at those wavelengths and leaving dark lines (Kirchhoff's third law).
>
>
> ### Question 5-13
> Explain why each element has its own set of spectral lines. [4]
>
> > [!mine]- Model answer
> > Electrons in an atom can only occupy discrete energy levels, whose spacings depend on the nuclear charge and electron structure of that element. Photons are emitted or absorbed only with energies equal to differences between levels, so each element produces a unique set of wavelengths.
>
>
> ### Question 5-14
> Explain what is meant by an optical depth of 1. [4]
>
> > [!mine]- Model answer
> > Optical depth measures how many mean free paths of material light must cross. At $\tau = 1$ the intensity has fallen to $e^{-1}$, 37 %. Material with $\tau \gg 1$ is opaque, and we see into a body only to about $\tau \approx 1$, which defines its visible surface.
>
>
> ### Question 5-15
> Explain why it takes photons so long to leave the Sun's core. [4]
>
> > [!mine]- Model answer
> > Inside the Sun the mean free path is tiny, of order a millimetre to a centimetre, and each photon is absorbed and re-emitted in a random direction. In a random walk, distance grows only as $\sqrt N$, so crossing $7\times10^8$ m takes about $(R/\ell)^2$ steps, which adds up to tens of thousands of years.
>
>
> ### Question 5-16
> Explain how the Stefan–Boltzmann law lets you find a star's radius. [4]
>
> > [!mine]- Model answer
> > Luminosity is $L = 4\pi R^2\sigma T^4$. If the luminosity is known (from flux and distance) and the temperature from the spectrum or colour, the equation can be solved for $R = \sqrt{L/4\pi\sigma T^4}$.
>
>
> ### Question 5-17
> Explain why radiation pressure matters in the most massive stars. [4]
>
> > [!mine]- Model answer
> > Radiation pressure rises as $T^4$, while gas pressure rises only as $nT$. In very hot, massive stars the radiation pressure becomes comparable to or larger than gas pressure, so it helps support the star and can drive strong winds, limiting how massive stars can be.
>
>
> ### Question 5-18
> Explain why the boundaries between parts of the electromagnetic spectrum are arbitrary. [3]
>
> > [!mine]- Model answer
> > All the bands are the same kind of wave differing only in wavelength. The names radio, infrared, X-ray and so on reflect the different technologies and detectors humans use, not any sharp physical change.
>
>
> ### Question 5-19
> Explain how a photon can be absorbed by an atom only at certain wavelengths but by a hot dense gas at all wavelengths. [4]
>
> > [!mine]- Model answer
> > An isolated atom can only absorb photons whose energy matches a jump between two of its discrete levels. In a dense, hot gas, atoms are ionised and collide constantly, so free electrons and broadened levels can absorb and emit at any energy, giving a continuous spectrum.
>
>
> ### Question 5-20
> Explain why hotter stars look bluer. [4]
>
> > [!mine]- Model answer
> > By Wien's law the peak of the blackbody spectrum moves to shorter wavelengths as temperature rises. A hot star emits relatively more blue light than red, so it looks blue, while a cool star peaks in the red or infrared.
>
>
> ### Question 5-21
> Explain how emission lines are produced. [4]
>
> > [!mine]- Model answer
> > Electrons in atoms can only have certain energy levels. When an electron drops from a higher level to a lower one it emits a photon whose energy equals the difference, so a hot, thin gas emits light only at particular wavelengths.
>
>
> ### Question 5-22
> Explain why absorption lines appear in a star's spectrum. [4]
>
> > [!mine]- Model answer
> > The cooler outer layers of the star lie in front of the hotter, denser layers that emit a continuous spectrum. Atoms in the outer layers absorb photons with exactly the energies of their transitions, removing light at those wavelengths.
>
>
> ### Question 5-23
> Explain what optical depth measures. [4]
>
> > [!mine]- Model answer
> > Optical depth $\tau$ measures how opaque a layer is: the intensity of a beam falls as $e^{-\tau}$. When $\tau \ll 1$ the gas is transparent; when $\tau \gg 1$ it is opaque, and we see only to a depth where $\tau \approx 1$.
>
>
> ### Question 5-24
> Explain why a star's luminosity rises steeply with temperature. [4]
>
> > [!mine]- Model answer
> > Each square metre of a blackbody emits $\sigma T^4$, so luminosity $L = 4\pi R^2\sigma T^4$. A modest rise in temperature gives a large rise in power: doubling $T$ multiplies $L$ by 16 for the same radius.
>
>
> ### Question 5-25
> Explain why light is described as both a wave and a particle. [4]
>
> > [!mine]- Model answer
> > Interference and diffraction show light behaves as a wave with a wavelength. The photoelectric effect and photon counting show it arrives in packets of energy $hf$. Both descriptions are needed to explain all its behaviour.
>
>
> ### Question 5-26
> True or false? All electromagnetic waves travel at the same speed in vacuum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $c = 3.00\times10^8$ m s⁻¹.
>
>
> ### Question 5-27
> True or false? Photons have mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are massless but carry momentum.
>
>
> ### Question 5-28
> True or false? Hotter blackbodies peak at longer wavelengths. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Shorter (Wien's law).
>
>
> ### Question 5-29
> True or false? Luminosity is proportional to $R^2T^4$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $L = 4\pi R^2\sigma T^4$.
>
>
> ### Question 5-30
> True or false? The ideal gas law is $P = nkT$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $n$ = number density.
>
>
> ### Question 5-31
> True or false? The Boltzmann factor makes high-energy states more likely at low temperature. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are exponentially rare.
>
>
> ### Question 5-32
> True or false? In a photon gas, the number of photons is fixed. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It rises as $T^3$.
>
>
> ### Question 5-33
> True or false? Radiation pressure equals one third of the radiation energy density. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $P = u/3$.
>
>
> ### Question 5-34
> True or false? Hα lies in the visible red. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 656.3 nm.
>
>
> ### Question 5-35
> True or false? The Lyman series is in the infrared. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is ultraviolet.
>
>
> ### Question 5-36
> True or false? A hot thin gas gives an emission-line spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Kirchhoff's second law.
>
>
> ### Question 5-37
> True or false? Stars mostly show emission-line spectra. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They show absorption lines.
>
>
> ### Question 5-38
> True or false? Optical depth 1 lets through 37 % of the light. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $e^{-1}$.
>
>
> ### Question 5-39
> True or false? We see into a star to about optical depth 2/3. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The photosphere.
>
>
> ### Question 5-40
> True or false? A photon in the Sun's core travels straight out in about 2 seconds. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It random-walks for thousands of years.
>
>
> ### Question 5-41
> True or false? The Sun's spectrum is an exact blackbody. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only approximately.
>
>
> ### Question 5-42
> True or false? A visible photon has an energy of a few eV. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 1.8–3.1 eV.
>
>
> ### Question 5-43
> True or false? Planck curves for different temperatures cross each other. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Hotter is higher at every wavelength.
>
>
> ### Question 5-44
> True or false? Accelerating charges radiate electromagnetic waves. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** From Maxwell's equations.
>
>
> ### Question 5-45
> True or false? Each degree of freedom holds $\tfrac12kT$ on average. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Equipartition.
>
>
> ### Question 5-46
> True or false? A blackbody absorbs all radiation falling on it. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** That is the definition.
>
>
> ### Question 5-47
> True or false? The Sun is a perfect blackbody. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is close, but absorption lines change its spectrum.
>
>
> ### Question 5-48
> True or false? Photons of higher frequency carry more energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $E = hf$.
>
>
> ### Question 5-49
> True or false? Wien's law gives the total power of a blackbody. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It gives the peak wavelength.
>
>
> ### Question 5-50
> True or false? A thin hot gas gives an emission-line spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Kirchhoff's second law.
>
>
> ### Question 5-51
> True or false? Opaque gas has optical depth much less than 1. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Opaque means $\tau \gg 1$.
>
>
> ### Question 5-52
> True or false? The speed of light in a vacuum depends on its wavelength. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** All wavelengths travel at $c$.
>
>
> ### Question 5-53
> True or false? Radio waves are photons too. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** With very low energies.
>
>
> ### Question 5-54
> True or false? A gas in thermal equilibrium has a Maxwell–Boltzmann speed distribution. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Mean energy $\tfrac32kT$.
>
>
> ### Question 5-55
> True or false? The number of photons per cubic metre in blackbody radiation rises as $T^3$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About $2\times10^7 T^3$ m⁻³.
>
>
> ### Question 5-56
> Find the energy, in electronvolts, of a photon of wavelength 26 nm. [2]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda$
> > $E = 6.63\times10^{-34}\times3.00\times10^{8}/2.60\times10^{-8} = 7.64\times10^{-18}$ J
> > $E = 47.7$ eV
> > **Answer: 47.7 eV**
>
>
> ### Question 5-57
> At what wavelength does a blackbody at 1200 K emit most strongly? [1]
>
> > [!mine]- Worked answer
> > $\lambda_\text{max} = b/T$
> > $\lambda = 2.90\times10^{-3}/1200$
> > $\lambda = 2.42\times10^{-6}$ m
> > **Answer: 2.42 × 10⁻⁶ m**
>
>
> ### Question 5-58
> A star has radius 0.57 $R_\odot$ and surface temperature 6000 K. Find its luminosity in watts. [3]
>
> > [!mine]- Worked answer
> > $L = 4\pi R^2\sigma T^4$
> > $R = 3.97\times10^{8}$ m
> > $L = 4\pi(3.97\times10^{8})^2\times5.67\times10^{-8}\times6000^4$
> > $L = 1.45\times10^{26}$ W
> > **Answer: 1.45 × 10²⁶ W**
>
>
> ### Question 5-59
> Find the radiation pressure inside a star where the temperature is 1.40 × 10⁶ K. [2]
>
> > [!mine]- Worked answer
> > $P_\text{rad} = \tfrac13aT^4$
> > $P = 7.57\times10^{-16}\times(1.40\times10^{6})^4/3$
> > $P = 9.69\times10^{8}$ Pa
> > **Answer: 9.69 × 10⁸ Pa**
>
>
> ### Question 5-60
> Find the wavelength of the photon emitted when a hydrogen atom drops from $n = 5$ to $n = 2$. [3]
>
> > [!mine]- Worked answer
> > $E_n = -13.6/n^2$ eV
> > $\Delta E = 13.6(1/2^2 - 1/5^2) = 2.86$ eV
> > $\lambda = hc/\Delta E = 1240/2.86$ nm $= 434$ nm
> > **Answer: 434 nm**
>
>
> ### Question 5-61
> A photon random-walks with mean free path 1.00 × 10⁻³ m. About how many steps does it need to travel 1.00 × 10⁴ m from where it started? [2]
>
> > [!mine]- Worked answer
> > $d = \sqrt N\ell$, so $N = (d/\ell)^2$
> > $N = (1.00\times10^{4}/1.00\times10^{-3})^2$
> > $N = 1.00\times10^{14}$
> > **Answer: 1.00 × 10¹⁴**
>
>
> ### Question 5-62
> Light passes through a cloud of optical depth τ = 1.5. What percentage is transmitted? [1]
>
> > [!mine]- Worked answer
> > $I = I_0e^{-\tau}$
> > $I/I_0 = e^{-1.5}$
> > $= 22.3$ %
> > **Answer: 22.3 %**
>
>
> ### Question 5-63
> Find the mean kinetic energy, in eV, of a particle in a gas at 590 K. [2]
>
> > [!mine]- Worked answer
> > $\langle E\rangle = \tfrac32kT$
> > $= 1.5\times1.38\times10^{-23}\times590 = 1.22\times10^{-20}$ J
> > $= 0.0763$ eV
> > **Answer: 0.0763 eV**
>
>
> ### Question 5-64
> Find the energy, in electronvolts, of a photon of wavelength 4.8 nm. [2]
>
> > [!mine]- Worked answer
> > $E = hc/\lambda$
> > $E = 6.63\times10^{-34}\times3.00\times10^{8}/4.80\times10^{-9} = 4.14\times10^{-17}$ J
> > $E = 258$ eV
> > **Answer: 258 eV**
>
>
> ### Question 5-65
> At what wavelength does a blackbody at 3.40 × 10⁶ K emit most strongly? [1]
>
> > [!mine]- Worked answer
> > $\lambda_\text{max} = b/T$
> > $\lambda = 2.90\times10^{-3}/3.40\times10^{6}$
> > $\lambda = 8.52\times10^{-10}$ m
> > **Answer: 8.52 × 10⁻¹⁰ m**
>
>
> ### Question 5-66
> A star has radius 3.9 $R_\odot$ and surface temperature 5000 K. Find its luminosity in watts. [3]
>
> > [!mine]- Worked answer
> > $L = 4\pi R^2\sigma T^4$
> > $R = 2.71\times10^{9}$ m
> > $L = 4\pi(2.71\times10^{9})^2\times5.67\times10^{-8}\times5000^4$
> > $L = 3.28\times10^{27}$ W
> > **Answer: 3.28 × 10²⁷ W**
>
>
> ### Question 5-67
> Find the radiation pressure inside a star where the temperature is 2.00 × 10⁶ K. [2]
>
> > [!mine]- Worked answer
> > $P_\text{rad} = \tfrac13aT^4$
> > $P = 7.57\times10^{-16}\times(2.00\times10^{6})^4/3$
> > $P = 4.04\times10^{9}$ Pa
> > **Answer: 4.04 × 10⁹ Pa**
>
>
> ### Question 5-68
> Find the wavelength of the photon emitted when a hydrogen atom drops from $n = 4$ to $n = 1$. [3]
>
> > [!mine]- Worked answer
> > $E_n = -13.6/n^2$ eV
> > $\Delta E = 13.6(1/1^2 - 1/4^2) = 12.8$ eV
> > $\lambda = hc/\Delta E = 1240/12.8$ nm $= 97.3$ nm
> > **Answer: 97.3 nm**
>
>
> ### Question 5-69
> A photon random-walks with mean free path 1.00 × 10⁻³ m. About how many steps does it need to travel 0.0100 m from where it started? [2]
>
> > [!mine]- Worked answer
> > $d = \sqrt N\ell$, so $N = (d/\ell)^2$
> > $N = (0.0100/1.00\times10^{-3})^2$
> > $N = 100$
> > **Answer: 100**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
