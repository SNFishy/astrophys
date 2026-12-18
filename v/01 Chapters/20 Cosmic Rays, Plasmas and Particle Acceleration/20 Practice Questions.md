---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 20
page: "questions"
tags: ["oc/ch20", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] [[20 Derivations|Derivations]] [[20 Flashcards|Flashcards]] **Questions** [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Practice Questions|◀ 19]] [[21 Practice Questions|21 ▶]]

# 20 · Practice Questions

> [!lede]
> 69 questions for chapter 20

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 20})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 20-1
> Calculate the gyroradius of a $10^{18}$ eV proton in a 0.3 nT field and compare it with the thickness of the Galactic disc (about 300 pc). [3]
>
> > [!mine]- Mark scheme
> > - $r_g = E/ecB$ with $E/e = 10^{18}$ V ✓
> > - $r_g = 10^{18}/(3\times10^8\times3\times10^{-10}) = 1.1\times10^{19}$ m ≈ 360 pc ✓
> > - comparable to the disc thickness, so such particles are barely confined ✓
>
>
> ### Question 20-2
> Find the plasma frequency of the ionosphere with $n_e = 10^{12}$ m⁻³ and of the interstellar medium with $n_e = 3\times10^4$ m⁻³. What does each imply? [3]
>
> > [!mine]- Mark scheme
> > - $\nu_p = 8.98\sqrt{n_e}$ ✓
> > - ionosphere 9 MHz: lower radio frequencies reflected, ground-based radio astronomy needs higher frequencies ✓
> > - ISM 1.6 kHz: no barrier at radio frequencies, only dispersion ✓
>
>
> ### Question 20-3
> Estimate the power needed to maintain Galactic cosmic rays, given energy density $10^6$ eV m⁻³, a confining volume of $10^{61}$ m³ and confinement time $10^7$ yr. Compare with supernovae. [4]
>
> > [!mine]- Mark scheme
> > - energy $= 10^6\times1.6\times10^{-19}\times10^{61} = 1.6\times10^{48}$ J ✓
> > - $\tau = 3.2\times10^{14}$ s ✓
> > - power $\approx 5\times10^{33}$ W ✓
> > - supernovae give about $10^{35}$ W, so a few percent to 10% efficiency suffices ✓
>
>
> ### Question 20-4
> Explain how diffusive shock acceleration produces a power-law spectrum and give the index for a strong shock. [4]
>
> > [!mine]- Mark scheme
> > - magnetic scattering returns particles across the shock repeatedly ✓
> > - converging flows make every crossing head-on, gain $\Delta E/E \propto V/c$ per cycle ✓
> > - constant escape probability per cycle downstream ✓
> > - gives a power law with $p = (r+2)/(r-1) = 2$ for $r = 4$ ✓
>
>
> ### Question 20-5
> Explain why lithium, beryllium and boron are much more abundant in cosmic rays than in the Solar System. [3]
>
> > [!mine]- Mark scheme
> > - Li, Be, B are destroyed in stars and scarce in solar material ✓
> > - cosmic-ray C, N, O nuclei break up on collision with interstellar protons (spallation) ✓
> > - fragments include Li, Be, B; the amount gives the grammage ✓
>
>
> ### Question 20-6
> Calculate the gyroradius of a proton with momentum $p = E/c$, where $E = 1$ GeV, in a 0.3 nT Galactic field. [2]
>
> > [!mine]- Mark scheme
> > - $p = 1.6\times10^{-10}/3\times10^8 = 5.3\times10^{-19}$ kg m s⁻¹; $r = p/eB$ ✓
> > - $r = 5.3\times10^{-19}/(1.6\times10^{-19}\times3\times10^{-10}) = 1.1\times10^{10}$ m (~0.07 AU) ✓
>
>
> ### Question 20-7
> Explain why cosmic rays arrive almost equally from all directions. [2]
>
> > [!mine]- Mark scheme
> > - they are charged and spiral in Galactic magnetic fields ✓
> > - gyroradii are far smaller than the Galaxy, so their directions are scrambled ✓
>
>
> ### Question 20-8
> Explain how the abundances of light elements in cosmic rays reveal how much matter they have passed through. [4]
>
> > [!mine]- Model answer
> > Lithium, beryllium and boron are almost absent from stars but common in cosmic rays. They are made when carbon, nitrogen and oxygen nuclei collide with interstellar protons and break up (spallation). Knowing the cross-sections, the observed ratios require a column of about 50–100 kg m⁻² of matter.
>
>
> ### Question 20-9
> Explain why cosmic rays at Earth arrive almost isotropically. [4]
>
> > [!mine]- Model answer
> > Charged particles gyrate around magnetic field lines with radii of a fraction of a parsec at $10^{15}$ eV. The Galactic field is tangled on parsec scales, so particles diffuse randomly over millions of years and lose all memory of their source directions.
>
>
> ### Question 20-10
> Explain why the highest-energy cosmic rays must come from outside the Galaxy. [4]
>
> > [!mine]- Model answer
> > The gyroradius $r_g = E/ZecB$ grows with energy. A $10^{20}$ eV proton in the Galactic field has $r_g \approx 40$ kpc, larger than the Galactic disc, so the Galaxy cannot confine it, and few Galactic sources could accelerate it by the Hillas criterion.
>
>
> ### Question 20-11
> Explain the physical meaning of flux freezing. [4]
>
> > [!mine]- Model answer
> > In a highly conducting plasma, any change of magnetic flux through a loop moving with the fluid would induce currents that cancel it. So the flux through every fluid element stays constant, and the field lines behave as if glued to the gas. Compressing the gas concentrates the field.
>
>
> ### Question 20-12
> Explain why radio waves below the plasma frequency cannot travel through a plasma. [4]
>
> > [!mine]- Model answer
> > Free electrons respond to a wave's electric field and oscillate. Below the plasma frequency they move fast enough to cancel the field, so the refractive index becomes imaginary and the wave is reflected. Above it, they cannot keep up and the wave propagates, though with a frequency-dependent speed.
>
>
> ### Question 20-13
> Explain how supernovae could power the Galactic cosmic rays. [4]
>
> > [!mine]- Model answer
> > The cosmic-ray energy density (about 1 eV cm⁻³) filling the Galaxy and halo, divided by the confinement time of $10^7$ years, requires about $10^{34}$ W. Supernovae release about $10^{44}$ J of kinetic energy every 30 years, about $10^{35}$ W, so a 10% conversion efficiency at their shocks is enough.
>
>
> ### Question 20-14
> Explain why first-order Fermi acceleration at shocks is efficient. [4]
>
> > [!mine]- Model answer
> > Upstream and downstream gas converge at the shock. A particle scattered back and forth across it always meets gas moving towards it, so every crossing is a head-on collision and gives an energy gain proportional to $V/c$. Random cloud collisions (second order) mix head-on and overtaking encounters, leaving only a small $(V/c)^2$ gain.
>
>
> ### Question 20-15
> Explain how diffusive shock acceleration produces a power-law spectrum. [4]
>
> > [!mine]- Model answer
> > Each cycle across the shock multiplies a particle's energy by a fixed factor $\beta$, while it has a fixed probability $P$ of remaining for another cycle. After $k$ cycles there are $N_0P^k$ particles with energies $E_0\beta^k$, so $N(>E) \propto E^{\ln P/\ln\beta}$, a power law. For a strong shock $N(E) \propto E^{-2}$.
>
>
> ### Question 20-16
> Explain why the cosmic-ray spectrum at Earth is steeper than the spectrum produced at shocks. [4]
>
> > [!mine]- Model answer
> > Shocks produce $E^{-2}$. Higher-energy particles diffuse out of the Galaxy faster, with escape time $\propto E^{-0.6}$. The steady-state number is production times escape time, so the observed spectrum is $E^{-2}\times E^{-0.6} \approx E^{-2.6}$ to $E^{-2.7}$.
>
>
> ### Question 20-17
> Explain what evidence shows cosmic rays are accelerated in supernova remnants. [4]
>
> > [!mine]- Model answer
> > X-ray images of remnants such as SN 1006 show thin rims of synchrotron emission, requiring electrons of about 100 TeV at the shock. TeV gamma rays come from several remnants, and the gamma-ray spectra of remnants interacting with clouds show the pion-decay signature of accelerated protons.
>
>
> ### Question 20-18
> Explain the origin of the GZK cut-off. [4]
>
> > [!mine]- Model answer
> > The CMB fills space with photons of about $6\times10^{-4}$ eV. To a proton of $5\times10^{19}$ eV these photons are blueshifted to about 300 MeV, enough to create pions. Each collision removes about 20% of the proton's energy, so protons cannot travel more than about 100 Mpc above this energy.
>
>
> ### Question 20-19
> Explain why a strong shock compresses gas by exactly a factor of 4 (for $\gamma = 5/3$). [4]
>
> > [!mine]- Model answer
> > Conservation of mass, momentum and energy across the shock (the jump conditions) give the density ratio $(\gamma + 1)M^2/[(\gamma - 1)M^2 + 2]$. For a strong shock $M \to \infty$, so the ratio tends to $(\gamma + 1)/(\gamma - 1) = 4$: extra kinetic energy goes into heating, not further compression.
>
>
> ### Question 20-20
> Explain why we cannot easily tell where cosmic rays come from. [4]
>
> > [!mine]- Model answer
> > Cosmic rays are charged, so magnetic fields in the Galaxy bend their paths into spirals with radii much smaller than the distances travelled. Their directions are scrambled and they arrive almost uniformly from all directions.
>
>
> ### Question 20-21
> Explain how shocks accelerate particles. [4]
>
> > [!mine]- Model answer
> > Particles scatter off magnetic irregularities on both sides of a shock and repeatedly cross it. Each crossing they meet gas approaching them and gain a small fraction of their energy, so after many crossings some reach very high energies, naturally giving a power-law spectrum.
>
>
> ### Question 20-22
> Explain why supernova remnants are favoured sources of Galactic cosmic rays. [4]
>
> > [!mine]- Model answer
> > Supernovae provide enough energy: about 10% of their kinetic energy would maintain the cosmic-ray energy density. Their strong shocks can accelerate particles efficiently, and observations show high-energy electrons and gamma rays from remnant shells.
>
>
> ### Question 20-23
> Explain why the highest-energy cosmic rays must come from relatively nearby. [4]
>
> > [!mine]- Model answer
> > Above about $5\times10^{19}$ eV, protons interact with CMB photons and produce pions, losing energy over about 50 Mpc. Particles observed with such energies cannot have travelled much further.
>
>
> ### Question 20-24
> Explain why magnetic fields are "frozen into" astrophysical plasmas. [4]
>
> > [!mine]- Model answer
> > Astrophysical plasmas have very high electrical conductivity and enormous sizes, so field lines cannot slip through the gas on any reasonable timescale. The field moves with the plasma, and compressing the plasma strengthens the field.
>
>
> ### Question 20-25
> Explain why cosmic rays stay in the Galaxy for millions of years. [5]
>
> > [!mine]- Model answer
> > The Galaxy's tangled magnetic field makes them diffuse rather than travel straight. Their gyroradii are tiny compared with the disc, so they wander for around 10 million years before escaping, as shown by the amounts of rare light elements they make in collisions.
>
>
> ### Question 20-26
> True or false? About 90% of cosmic rays are protons. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Helium 9%, heavier 1%.
>
>
> ### Question 20-27
> True or false? Cosmic rays have the same abundances as the Sun in every element. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Li, Be, B and sub-iron are over-abundant.
>
>
> ### Question 20-28
> True or false? Radioactive ¹⁰Be gives the cosmic-ray confinement time. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 15 Myr.
>
>
> ### Question 20-29
> True or false? The cosmic-ray spectrum is a Maxwellian. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is a power law.
>
>
> ### Question 20-30
> True or false? The ankle is at higher energy than the knee. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $3\times10^{18}$ vs $3\times10^{15}$ eV.
>
>
> ### Question 20-31
> True or false? Low-energy cosmic-ray flux is highest at solar maximum. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is lowest at solar maximum.
>
>
> ### Question 20-32
> True or false? Particles with the same rigidity follow the same path in a magnetic field. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Definition of rigidity.
>
>
> ### Question 20-33
> True or false? A $10^{20}$ eV proton is easily confined by the Galactic field. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Its gyroradius is about 40 kpc.
>
>
> ### Question 20-34
> True or false? Magnetic mirrors trap particles in the Van Allen belts. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Adiabatic invariant.
>
>
> ### Question 20-35
> True or false? Radio waves below the plasma frequency propagate freely. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are reflected.
>
>
> ### Question 20-36
> True or false? Flux freezing applies when the magnetic Reynolds number is large. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Almost always in astrophysics.
>
>
> ### Question 20-37
> True or false? Compressing a magnetised gas weakens its field. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It strengthens it.
>
>
> ### Question 20-38
> True or false? Alfvén waves travel along magnetic field lines. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** At $v_A$.
>
>
> ### Question 20-39
> True or false? A strong shock can compress a monatomic gas by any factor. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Maximum 4.
>
>
> ### Question 20-40
> True or false? First-order Fermi acceleration is faster than second-order. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Gain $\propto V/c$.
>
>
> ### Question 20-41
> True or false? Strong-shock acceleration gives a spectral index of 2. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Independent of details.
>
>
> ### Question 20-42
> True or false? Supernova remnants can supply Galactic cosmic rays with about 10% efficiency. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Energy budget.
>
>
> ### Question 20-43
> True or false? The GZK cut-off is caused by interstellar dust. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Pion production on CMB photons.
>
>
> ### Question 20-44
> True or false? Air showers spread over many square kilometres. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Billions of secondaries.
>
>
> ### Question 20-45
> True or false? High-energy neutrinos have been detected from space. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** IceCube.
>
>
> ### Question 20-46
> True or false? Cosmic rays are mostly high-energy photons. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Mostly protons and nuclei.
>
>
> ### Question 20-47
> True or false? The highest cosmic-ray energies exceed $10^{20}$ eV. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Like a fast tennis ball in one particle.
>
>
> ### Question 20-48
> True or false? Shock acceleration naturally gives a power-law energy spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** A key success.
>
>
> ### Question 20-49
> True or false? Lithium, beryllium and boron are overabundant in cosmic rays. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Made by spallation.
>
>
> ### Question 20-50
> True or false? Charged particles move straight across magnetic fields. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They spiral around field lines.
>
>
> ### Question 20-51
> True or false? The Debye length is the scale over which charges are screened in a plasma. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Beyond it the plasma is neutral.
>
>
> ### Question 20-52
> True or false? Cosmic-ray air showers are detected by ground arrays. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** For example the Pierre Auger Observatory.
>
>
> ### Question 20-53
> True or false? The solar wind is a plasma. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Ionised gas from the Sun.
>
>
> ### Question 20-54
> True or false? Faster particles have smaller gyroradii in the same field. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $r = p/qB$ grows with momentum.
>
>
> ### Question 20-55
> True or false? Cosmic rays can affect electronics in satellites. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Single-event upsets.
>
>
> ### Question 20-56
> Find the gyroradius of a 1.00 × 10¹⁵ eV proton in a 8.30 × 10⁻¹⁰ T field, in parsecs. [2]
>
> > [!mine]- Worked answer
> > $r_g = E/ecB$ (ultra-relativistic)
> > $E/e = 1.00\times10^{15}$ V
> > $r_g = 1.00\times10^{15}/(3.00\times10^{8}\times8.30\times10^{-10}) = 4.02\times10^{15}$ m $= 0.130$ pc
> > **Answer: 0.130 pc**
>
>
> ### Question 20-57
> Find the Debye length in a plasma at 1.00 × 10⁶ K with electron density 1.00 × 10³⁰ m⁻³. [1]
>
> > [!mine]- Worked answer
> > $\lambda_D = 69(T/n_e)^{1/2}$ m
> > $= 69\times(1.00\times10^{6}/1.00\times10^{30})^{1/2}$
> > $\lambda_D = 6.90\times10^{-11}$ m
> > **Answer: 6.90 × 10⁻¹¹ m**
>
>
> ### Question 20-58
> Find the plasma frequency for an electron density of 1.00 × 10¹² m⁻³. [1]
>
> > [!mine]- Worked answer
> > $\nu_p = 8.98\sqrt{n_e}$ Hz
> > $= 8.98\sqrt{1.00\times10^{12}}$
> > $\nu_p = 8.98\times10^{6}$ Hz
> > **Answer: 8.98 × 10⁶ Hz**
>
>
> ### Question 20-59
> Find the Alfvén speed in hydrogen gas of density 1.00 × 10⁷ protons m⁻³ with a 2.60 × 10⁻¹⁰ T field. [2]
>
> > [!mine]- Worked answer
> > $v_A = B/\sqrt{\mu_0\rho}$
> > $\rho = 1.67\times10^{-20}$ kg m⁻³
> > $v_A = 2.60\times10^{-10}/\sqrt{1.26\times10^{-6}\times1.67\times10^{-20}} = 1790$ m s⁻¹ $= 1.79$ km s⁻¹
> > **Answer: 1.79 km s⁻¹**
>
>
> ### Question 20-60
> A supernova blast wave moves at 1400 km s⁻¹. Estimate the post-shock temperature ($\mu = 0.6$). [2]
>
> > [!mine]- Worked answer
> > $kT = \tfrac{3}{16}\mu m_pv_s^2$
> > $= \tfrac{3}{16}\times0.6\times1.67\times10^{-27}\times(1.40\times10^{6})^2/k$
> > $T = 2.67\times10^{7}$ K
> > **Answer: 2.67 × 10⁷ K**
>
>
> ### Question 20-61
> A shock has compression ratio $r = 3.5$. What power-law index $p$ does diffusive shock acceleration give ($N(E) \propto E^{-p}$)? [1]
>
> > [!mine]- Worked answer
> > $p = (r+2)/(r-1)$
> > $= (3.5+2)/(3.5-1)$
> > $p = 2.20$
> > **Answer: 2.20**
>
>
> ### Question 20-62
> Use the Hillas criterion to estimate the maximum proton energy an accelerator of size 10 000 km with a 5.80 × 10⁻⁵ T field can reach, in eV. [2]
>
> > [!mine]- Worked answer
> > $E_\text{max} \approx ZecBR$, so in eV: $E = cBR$
> > $= 3.00\times10^{8}\times5.80\times10^{-5}\times1.00\times10^{7}$
> > $E_\text{max} = 1.74\times10^{11}$ eV
> > **Answer: 1.74 × 10¹¹ eV**
>
>
> ### Question 20-63
> Find the magnetic pressure of a 2.60 × 10⁻¹⁰ T interstellar field, and express it in eV cm⁻³. Give the value in pascals. [2]
>
> > [!mine]- Worked answer
> > $P_B = B^2/2\mu_0$
> > $= (2.60\times10^{-10})^2/(2\times1.26\times10^{-6})$
> > $P_B = 2.69\times10^{-14}$ Pa $= 0.168$ eV cm⁻³
> > **Answer: 2.69 × 10⁻¹⁴ Pa**
>
>
> ### Question 20-64
> Find the gyroradius of a 1.00 × 10¹⁸ eV proton in a 8.40 × 10⁻¹⁰ T field, in parsecs. [2]
>
> > [!mine]- Worked answer
> > $r_g = E/ecB$ (ultra-relativistic)
> > $E/e = 1.00\times10^{18}$ V
> > $r_g = 1.00\times10^{18}/(3.00\times10^{8}\times8.40\times10^{-10}) = 3.97\times10^{18}$ m $= 129$ pc
> > **Answer: 129 pc**
>
>
> ### Question 20-65
> Find the Debye length in a plasma at 1.00 × 10⁶ K with electron density 1.00 × 10⁵ m⁻³. [1]
>
> > [!mine]- Worked answer
> > $\lambda_D = 69(T/n_e)^{1/2}$ m
> > $= 69\times(1.00\times10^{6}/1.00\times10^{5})^{1/2}$
> > $\lambda_D = 218$ m
> > **Answer: 218 m**
>
>
> ### Question 20-66
> Find the plasma frequency for an electron density of 3.00 × 10⁴ m⁻³. [1]
>
> > [!mine]- Worked answer
> > $\nu_p = 8.98\sqrt{n_e}$ Hz
> > $= 8.98\sqrt{3.00\times10^{4}}$
> > $\nu_p = 1560$ Hz
> > **Answer: 1560 Hz**
>
>
> ### Question 20-67
> Find the Alfvén speed in hydrogen gas of density 1.00 × 10⁷ protons m⁻³ with a 2.60 × 10⁻⁹ T field. [2]
>
> > [!mine]- Worked answer
> > $v_A = B/\sqrt{\mu_0\rho}$
> > $\rho = 1.67\times10^{-20}$ kg m⁻³
> > $v_A = 2.60\times10^{-9}/\sqrt{1.26\times10^{-6}\times1.67\times10^{-20}} = 1.79\times10^{4}$ m s⁻¹ $= 17.9$ km s⁻¹
> > **Answer: 17.9 km s⁻¹**
>
>
> ### Question 20-68
> A supernova blast wave moves at 1300 km s⁻¹. Estimate the post-shock temperature ($\mu = 0.6$). [2]
>
> > [!mine]- Worked answer
> > $kT = \tfrac{3}{16}\mu m_pv_s^2$
> > $= \tfrac{3}{16}\times0.6\times1.67\times10^{-27}\times(1.30\times10^{6})^2/k$
> > $T = 2.30\times10^{7}$ K
> > **Answer: 2.30 × 10⁷ K**
>
>
> ### Question 20-69
> A shock has compression ratio $r = 4$. What power-law index $p$ does diffusive shock acceleration give ($N(E) \propto E^{-p}$)? [1]
>
> > [!mine]- Worked answer
> > $p = (r+2)/(r-1)$
> > $= (4+2)/(4-1)$
> > $p = 2.00$
> > **Answer: 2.00**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
