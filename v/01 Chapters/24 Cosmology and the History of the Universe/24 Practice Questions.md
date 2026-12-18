---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 24
page: "questions"
tags: ["oc/ch24", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] [[24 Simple Notes|Simple]] [[24 Derivations|Derivations]] [[24 Flashcards|Flashcards]] **Questions** [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Practice Questions|◀ 23]]

# 24 · Practice Questions

> [!lede]
> 69 questions for chapter 24

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 24})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 24-1
> Calculate the critical density for $H_0 = 70$ km s⁻¹ Mpc⁻¹ and express it as hydrogen atoms per m³. [3]
>
> > [!mine]- Mark scheme
> > - $H_0 = 7\times10^4/3.09\times10^{22} = 2.27\times10^{-18}$ s⁻¹ ✓
> > - $\rho_c = 3H_0^2/8\pi G = 3\times5.1\times10^{-36}/(8\pi\times6.67\times10^{-11}) = 9.2\times10^{-27}$ kg m⁻³ ✓
> > - $/1.67\times10^{-27} \approx 5.5$ atoms per m³ ✓
>
>
> ### Question 24-2
> Derive the Friedmann equation using Newtonian mechanics. [4]
>
> > [!mine]- Mark scheme
> > - galaxy at radius $r$ of a uniform sphere: energy per unit mass $\tfrac12\dot r^2 - GM/r$ = constant ✓
> > - $M = \tfrac43\pi r^3\rho$ ✓
> > - substitute $r = as$, divide by $a^2s^2/2$ ✓
> > - $(\dot a/a)^2 = 8\pi G\rho/3 - kc^2/a^2$ ✓
>
>
> ### Question 24-3
> Show that the CMB temperature at decoupling ($z = 1100$) is about 3000 K, and explain why recombination occurs at this temperature rather than at $kT = 13.6$ eV. [4]
>
> > [!mine]- Mark scheme
> > - $T = 2.725\times1101 \approx 3000$ K ✓
> > - $kT \approx 0.26$ eV, far below 13.6 eV ✓
> > - about $10^9$ photons per baryon ✓
> > - Wien-tail photons above 13.6 eV still outnumber atoms until $T \approx 3000$ K ✓
>
>
> ### Question 24-4
> Show that a neutron-to-proton ratio of 1/7 gives a primordial helium mass fraction of 0.25. [3]
>
> > [!mine]- Mark scheme
> > - per 2 neutrons there are 14 protons; all neutrons go into one He-4 with 2 protons ✓
> > - helium mass ≈ 4 units out of 16 total ✓
> > - $Y = 4/16 = 0.25$, equivalently $2(n/p)/(1 + n/p)$ ✓
>
>
> ### Question 24-5
> Explain the horizon problem and how inflation solves it. [3]
>
> > [!mine]- Mark scheme
> > - CMB regions more than about 2° apart were never in causal contact before decoupling ✓
> > - yet they have the same temperature to $10^{-5}$ ✓
> > - inflation's exponential expansion stretched a single causally connected region to beyond the observable Universe ✓
>
>
> ### Question 24-6
> The CMB was released at about 3000 K. Calculate the redshift of recombination, given $T_0 = 2.73$ K. [2]
>
> > [!mine]- Mark scheme
> > - $1 + z = T/T_0 = 3000/2.73 = 1100$ ✓
> > - $z \approx 1100$ ✓
>
>
> ### Question 24-7
> Calculate the critical density for $H_0 = 70$ km s⁻¹ Mpc⁻¹ using $\rho_c = 3H_0^2/8\pi G$. [2]
>
> > [!mine]- Mark scheme
> > - $H_0 = 2.27\times10^{-18}$ s⁻¹ ✓
> > - $\rho_c = 3\times(2.27\times10^{-18})^2/(8\pi\times6.67\times10^{-11}) = 9.2\times10^{-27}$ kg m⁻³ ✓
>
>
> ### Question 24-8
> Explain how Olbers' paradox shows the Universe is not infinite, eternal and static. [4]
>
> > [!mine]- Model answer
> > In such a universe every line of sight would eventually hit a star's surface, so the whole sky would be as bright as a star. The sky is dark because the Universe has a finite age: light from beyond about 14 billion light-years has not had time to reach us, and expansion redshifts and dims distant light.
>
>
> ### Question 24-9
> Explain why the cosmological redshift is $1 + z = 1/a$. [3]
>
> > [!mine]- Model answer
> > As light travels through expanding space, its wavelength stretches in proportion to the scale factor, like a wave drawn on an expanding rubber sheet. So $\lambda_\text{obs}/\lambda_\text{emit} = a(t_0)/a(t_e) = 1/a(t_e)$, and $1 + z = 1/a$.
>
>
> ### Question 24-10
> Explain the Newtonian derivation of the Friedmann equation. [4]
>
> > [!mine]- Model answer
> > Consider a galaxy on the surface of a uniform expanding sphere. By the shell theorem only the mass inside matters, so its energy per unit mass, $\tfrac12\dot r^2 - GM/r$, is constant. Writing $r = as$ and $M = \tfrac43\pi r^3\rho$ and dividing by $a^2$ gives $(\dot a/a)^2 = 8\pi G\rho/3 - kc^2/a^2$, where the constant is related to curvature.
>
>
> ### Question 24-11
> Explain why matter and radiation densities fall at different rates as the Universe expands. [4]
>
> > [!mine]- Model answer
> > For matter, the number of particles in a comoving volume stays fixed while the volume grows as $a^3$, so $\rho_m \propto a^{-3}$. For radiation, the number density also falls as $a^{-3}$, but each photon's energy falls as $1/a$ because its wavelength stretches, so $\rho_r \propto a^{-4}$. Radiation therefore dominated early, matter later.
>
>
> ### Question 24-12
> Explain the evidence that the expansion of the Universe is accelerating. [5]
>
> > [!mine]- Model answer
> > Type Ia supernovae are standardisable candles. Those at $z \approx 0.5$ appear about 0.25 magnitudes fainter than predicted for a decelerating, matter-dominated universe, so they are farther away than expected: the expansion has sped up. BAO and the CMB confirm this, requiring dark energy with $\Omega_\Lambda \approx 0.69$.
>
>
> ### Question 24-13
> Explain why dark energy causes acceleration while matter causes deceleration. [4]
>
> > [!mine]- Model answer
> > The acceleration equation $\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3P/c^2)$ shows that pressure, as well as density, gravitates. Matter has negligible pressure and radiation positive pressure, so both decelerate. A cosmological constant has $P = -\rho c^2$, so $\rho + 3P/c^2 = -2\rho < 0$ and the expansion accelerates.
>
>
> ### Question 24-14
> Explain why the CMB has a blackbody spectrum. [4]
>
> > [!mine]- Model answer
> > Before decoupling, matter and radiation were in close thermal equilibrium through constant scattering, so the radiation had a Planck spectrum. After decoupling, expansion stretched every photon's wavelength by the same factor, which turns a blackbody at $T$ into a blackbody at $T/(1 + z)$. So the spectrum remains a perfect blackbody, now at 2.725 K.
>
>
> ### Question 24-15
> Explain why recombination occurred at about 3000 K rather than at the temperature corresponding to 13.6 eV. [4]
>
> > [!mine]- Model answer
> > There are about $1.6\times10^9$ photons for every baryon. Even when the typical photon energy is far below 13.6 eV, the tiny fraction in the high-energy Wien tail outnumbers the hydrogen atoms and can keep ionising them. Only when the Universe cools to about 3000 K ($kT \approx 0.26$ eV) does this tail become too sparse.
>
>
> ### Question 24-16
> Explain how the CMB anisotropies show that the Universe is flat. [4]
>
> > [!mine]- Model answer
> > Sound waves in the photon–baryon fluid could only travel a known distance (the sound horizon) before decoupling, producing a characteristic hot/cold spot size. The angle this size subtends depends on the geometry of space between us and the last-scattering surface. The first acoustic peak at about 1° matches the prediction for flat space; curved space would shift it.
>
>
> ### Question 24-17
> Explain why about 25% of ordinary matter is helium. [5]
>
> > [!mine]- Model answer
> > At about 1 s, weak interactions froze out with one neutron per six protons. Nucleosynthesis was delayed by the deuterium bottleneck until about 3 minutes, by which time decays reduced this to 1 in 7. Almost all neutrons ended up in helium-4, with two neutrons per nucleus, giving $Y = 2(1/7)/(1 + 1/7) = 0.25$.
>
>
> ### Question 24-18
> Explain how inflation solves the horizon and flatness problems. [4]
>
> > [!mine]- Model answer
> > Inflation expanded the Universe exponentially by at least $e^{60}$ in a tiny fraction of a second. A region small enough to be in thermal contact was stretched to larger than today's observable Universe, so the whole CMB sky shares one temperature. Any curvature was stretched out so much that space appears flat, just as a balloon's surface looks flat when hugely inflated.
>
>
> ### Question 24-19
> Explain why dark matter was needed for galaxies to form by today. [4]
>
> > [!mine]- Model answer
> > Density fluctuations grow roughly in proportion to $a$ in the matter era. Ordinary matter could only start growing after decoupling at $z \approx 1100$, from $10^{-5}$, reaching only about $10^{-2}$ today, too little for galaxies. Dark matter does not feel radiation pressure, so its fluctuations grew from matter–radiation equality, giving deeper wells for baryons to fall into after decoupling.
>
>
> ### Question 24-20
> Explain why the CMB is evidence for a hot Big Bang. [4]
>
> > [!mine]- Model answer
> > The CMB is a near-perfect blackbody at 2.7 K filling all space. This is the cooled radiation from a time when the Universe was hot, dense and opaque, released when it became transparent and redshifted by expansion, which a steady-state Universe cannot explain.
>
>
> ### Question 24-21
> Explain why the CMB was released at about 3000 K. [4]
>
> > [!mine]- Model answer
> > Before this, the Universe was hot enough to keep hydrogen ionised, and free electrons scattered photons constantly. At about 3000 K electrons combined with protons to form neutral atoms, and photons could then travel freely.
>
>
> ### Question 24-22
> Explain why the Universe's helium fraction is about 25%. [4]
>
> > [!mine]- Model answer
> > In the first minutes, the neutron-to-proton ratio was frozen at about 1:7 when weak reactions became too slow. Almost all neutrons ended up in helium-4, so helium makes up about $2\times(1/8) = 25\%$ of the mass.
>
>
> ### Question 24-23
> Explain how type Ia supernovae revealed dark energy. [4]
>
> > [!mine]- Model answer
> > Distant type Ia supernovae appeared fainter than expected for their redshifts in a decelerating Universe. They are further away than predicted, which means the expansion has been accelerating, requiring a component such as dark energy.
>
>
> ### Question 24-24
> Explain how inflation solves the horizon problem. [4]
>
> > [!mine]- Model answer
> > Without inflation, opposite sides of the sky would never have been in contact, yet the CMB has the same temperature everywhere. A brief, extremely rapid expansion in the first fraction of a second stretched a small region already in equilibrium to cover the whole observable Universe.
>
>
> ### Question 24-25
> Explain why galaxies could form from a smooth early Universe. [4]
>
> > [!mine]- Model answer
> > Tiny density fluctuations, about 1 part in $10^5$ seen in the CMB, were amplified by gravity. Dark matter clumps began growing before recombination, and ordinary matter fell into them afterwards, forming the first stars and galaxies.
>
>
> ### Question 24-26
> True or false? The Universe is homogeneous on scales of 1 Mpc. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only above about 100 Mpc.
>
>
> ### Question 24-27
> True or false? A dark night sky implies the Universe has a finite age. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Olbers' paradox.
>
>
> ### Question 24-28
> True or false? Cosmological redshift is a Doppler shift from galaxies moving through space. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is stretching of space.
>
>
> ### Question 24-29
> True or false? Galaxies can have $cz > c$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** No contradiction with relativity.
>
>
> ### Question 24-30
> True or false? The Hubble parameter is constant in time. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $H = \dot a/a$ changes.
>
>
> ### Question 24-31
> True or false? The critical density is about 5 hydrogen atoms per cubic metre. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $9.2\times10^{-27}$ kg m⁻³.
>
>
> ### Question 24-32
> True or false? The Universe is measured to be flat. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\Omega = 1$ to 0.5%.
>
>
> ### Question 24-33
> True or false? Radiation density falls faster than matter density as the Universe expands. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $a^{-4}$ vs $a^{-3}$.
>
>
> ### Question 24-34
> True or false? Dark energy density falls as the Universe expands. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** A cosmological constant stays constant.
>
>
> ### Question 24-35
> True or false? The Universe is matter-dominated today. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Dark energy dominates.
>
>
> ### Question 24-36
> True or false? Pressure contributes to gravity in cosmology. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Acceleration equation.
>
>
> ### Question 24-37
> True or false? Distant Type Ia supernovae are brighter than expected without dark energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are fainter.
>
>
> ### Question 24-38
> True or false? The CMB is a near-perfect blackbody. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** COBE FIRAS.
>
>
> ### Question 24-39
> True or false? Recombination happened at about 160 000 K. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 3000 K.
>
>
> ### Question 24-40
> True or false? CMB anisotropies are about 1 part in 100. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 1 part in $10^5$.
>
>
> ### Question 24-41
> True or false? Neutrons froze out at about 1 second. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $n/p \approx 1/6$.
>
>
> ### Question 24-42
> True or false? Big Bang nucleosynthesis made most carbon and oxygen. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Those come from stars.
>
>
> ### Question 24-43
> True or false? Deuterium abundance measures the baryon density. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Falls steeply with $\Omega_b$.
>
>
> ### Question 24-44
> True or false? Inflation stretches tiny regions to beyond the observable Universe. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Solves the horizon problem.
>
>
> ### Question 24-45
> True or false? Reionisation was complete by about $z = 6$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Gunn–Peterson trough.
>
>
> ### Question 24-46
> True or false? The CMB is the afterglow of the hot early Universe. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Redshifted to microwaves.
>
>
> ### Question 24-47
> True or false? The Big Bang happened at a point in space. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It happened everywhere.
>
>
> ### Question 24-48
> True or false? Big Bang nucleosynthesis made most of the carbon in our bodies. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Stars made carbon.
>
>
> ### Question 24-49
> True or false? The expansion of the Universe is accelerating. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Since about 5 Gyr ago.
>
>
> ### Question 24-50
> True or false? The CMB temperature was higher in the past. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $T \propto 1 + z$.
>
>
> ### Question 24-51
> True or false? Dark energy is the same as dark matter. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are different components.
>
>
> ### Question 24-52
> True or false? The observable Universe is about 13.8 billion years old. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** From the CMB and expansion.
>
>
> ### Question 24-53
> True or false? A flat Universe has exactly the critical density. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\Omega = 1$.
>
>
> ### Question 24-54
> True or false? Distant galaxies are seen as they were in the past. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Light travel time.
>
>
> ### Question 24-55
> True or false? The dark ages ended when the first stars formed. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Reionisation followed.
>
>
> ### Question 24-56
> Find the critical density for $H_0 = 73$ km s⁻¹ Mpc⁻¹. [3]
>
> > [!mine]- Worked answer
> > $H_0 = 73\times10^{3}/3.09\times10^{22} = 2.37\times10^{-18}$ s⁻¹
> > $\rho_c = 3H_0^2/8\pi G$
> > $\rho_c = 3(2.37\times10^{-18})^2/(8\pi\times6.67\times10^{-11}) = 1.00\times10^{-26}$ kg m⁻³
> > **Answer: 1.00 × 10⁻²⁶ kg m⁻³**
>
>
> ### Question 24-57
> When light left a galaxy at redshift $z = 1$, what was the scale factor of the Universe? [1]
>
> > [!mine]- Worked answer
> > $1 + z = 1/a$
> > $a = 1/(1 + 1)$
> > $a = 0.500$
> > **Answer: 0.500**
>
>
> ### Question 24-58
> What was the temperature of the cosmic background radiation at redshift 6? [1]
>
> > [!mine]- Worked answer
> > $T = T_0(1 + z)$
> > $= 2.725\times7$
> > $T = 19.1$ K
> > **Answer: 19.1 K**
>
>
> ### Question 24-59
> Find the age of a flat, matter-only universe with $H_0 = 50$ km s⁻¹ Mpc⁻¹. [2]
>
> > [!mine]- Worked answer
> > $a \propto t^{2/3}$ gives $t_0 = 2/3H_0$
> > $1/H_0 = 19.6$ Gyr
> > $t_0 = 13.0$ Gyr
> > **Answer: 13.0 Gyr**
>
>
> ### Question 24-60
> If the neutron-to-proton ratio is 1:5 when nucleosynthesis begins, and all neutrons end up in helium-4, find the helium mass fraction. [2]
>
> > [!mine]- Worked answer
> > $Y = 2(n/p)/(1 + n/p)$
> > $= 2\times0.200/(1 + 0.200)$
> > $Y = 0.333$
> > **Answer: 0.333**
>
>
> ### Question 24-61
> Use $T \approx 10^{10}\text{ K}(t/1\text{ s})^{-1/2}$ to find the temperature of the Universe 0.0100 s after the Big Bang. [1]
>
> > [!mine]- Worked answer
> > $T \approx 10^{10}t^{-1/2}$ K
> > $= 10^{10}\times0.0100^{-1/2}$
> > $T = 1.00\times10^{11}$ K
> > **Answer: 1.00 × 10¹¹ K**
>
>
> ### Question 24-62
> Find the equilibrium neutron-to-proton ratio at $kT = 0.7$ MeV ($\Delta mc^2 = 1.29$ MeV). [1]
>
> > [!mine]- Worked answer
> > $n/p = e^{-\Delta mc^2/kT}$
> > $= e^{-1.29/0.7}$
> > $n/p = 0.158$
> > **Answer: 0.158**
>
>
> ### Question 24-63
> For a flat universe with $\Omega_m = 0.31$ and $\Omega_\Lambda = 0.69$, find $H(z)/H_0$ at $z = 1$. [2]
>
> > [!mine]- Worked answer
> > $H^2 = H_0^2(\Omega_m(1+z)^3 + \Omega_\Lambda)$
> > $= H_0^2(0.31\times8 + 0.69)$
> > $H/H_0 = 1.78$
> > **Answer: 1.78**
>
>
> ### Question 24-64
> The Hα line (rest 656.3 nm) from a galaxy at $z = 3$ is observed at what wavelength? [1]
>
> > [!mine]- Worked answer
> > $\lambda_\text{obs} = (1 + z)\lambda_\text{emit}$
> > $= 4\times656.3$
> > $= 2630$ nm
> > **Answer: 2630 nm**
>
>
> ### Question 24-65
> Find the critical density for $H_0 = 73$ km s⁻¹ Mpc⁻¹. [3]
>
> > [!mine]- Worked answer
> > $H_0 = 73\times10^{3}/3.09\times10^{22} = 2.37\times10^{-18}$ s⁻¹
> > $\rho_c = 3H_0^2/8\pi G$
> > $\rho_c = 3(2.37\times10^{-18})^2/(8\pi\times6.67\times10^{-11}) = 1.00\times10^{-26}$ kg m⁻³
> > **Answer: 1.00 × 10⁻²⁶ kg m⁻³**
>
>
> ### Question 24-66
> When light left a galaxy at redshift $z = 2$, what was the scale factor of the Universe? [1]
>
> > [!mine]- Worked answer
> > $1 + z = 1/a$
> > $a = 1/(1 + 2)$
> > $a = 0.333$
> > **Answer: 0.333**
>
>
> ### Question 24-67
> What was the temperature of the cosmic background radiation at redshift 3400? [1]
>
> > [!mine]- Worked answer
> > $T = T_0(1 + z)$
> > $= 2.725\times3401$
> > $T = 9270$ K
> > **Answer: 9270 K**
>
>
> ### Question 24-68
> Find the age of a flat, matter-only universe with $H_0 = 70$ km s⁻¹ Mpc⁻¹. [2]
>
> > [!mine]- Worked answer
> > $a \propto t^{2/3}$ gives $t_0 = 2/3H_0$
> > $1/H_0 = 14.0$ Gyr
> > $t_0 = 9.31$ Gyr
> > **Answer: 9.31 Gyr**
>
>
> ### Question 24-69
> If the neutron-to-proton ratio is 1:5 when nucleosynthesis begins, and all neutrons end up in helium-4, find the helium mass fraction. [2]
>
> > [!mine]- Worked answer
> > $Y = 2(n/p)/(1 + n/p)$
> > $= 2\times0.200/(1 + 0.200)$
> > $Y = 0.333$
> > **Answer: 0.333**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
