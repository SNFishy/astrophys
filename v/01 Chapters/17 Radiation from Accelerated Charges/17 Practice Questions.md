---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 17
page: "questions"
tags: ["oc/ch17", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Derivations|Derivations]] [[17 Flashcards|Flashcards]] **Questions** [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Practice Questions|◀ 16]] [[18 Practice Questions|18 ▶]]

# 17 · Practice Questions

> [!lede]
> 69 questions for chapter 17

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 17})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 17-1
> Use the thermal bremsstrahlung formula to find the power per unit volume and cooling time of cluster gas with $n_e = n_i = 10^3$ m⁻³ and $T = 10^8$ K ($Z = 1$, $\bar g = 1.2$). [4]
>
> > [!mine]- Mark scheme
> > - $\varepsilon = 1.4\times10^{-40}\times10^4\times10^6\times1.2 = 1.7\times10^{-30}$ W m⁻³ ✓
> > - energy density $\tfrac32\times2\times10^3\times1.38\times10^{-23}\times10^8 = 4.1\times10^{-12}$ J m⁻³ ✓
> > - $t = 4.1\times10^{-12}/1.7\times10^{-30} = 2.4\times10^{18}$ s ✓
> > - ≈ $8\times10^{10}$ yr, longer than the age of the Universe ✓
>
>
> ### Question 17-2
> Derive the momentum impulse given to an electron by a fast particle of charge $ze$ passing at collision parameter $b$ with speed $v$. [4]
>
> > [!mine]- Mark scheme
> > - only the perpendicular force survives by symmetry: $F_\perp = ze^2\sin\theta/4\pi\varepsilon_0r^2$ ✓
> > - $dt = dx/v$, with $r = b/\sin\theta$ ✓
> > - integrate: $\int F_\perp dt = (ze^2/4\pi\varepsilon_0bv)\int_0^\pi\sin\theta\,d\theta$ ✓
> > - $= ze^2/2\pi\varepsilon_0bv$ ✓
>
>
> ### Question 17-3
> Explain the shape of the X-ray spectrum of hot cluster gas and how it gives the temperature. [3]
>
> > [!mine]- Mark scheme
> > - thermal bremsstrahlung: roughly flat at low energies ✓
> > - exponential cut-off above $h\nu \approx kT$ due to the Maxwellian tail ✓
> > - cut-off energy gives $kT$, confirmed by highly ionised iron lines ✓
>
>
> ### Question 17-4
> Explain why ionisation losses depend on $z^2$ and $1/v^2$ but not on the mass of the fast particle. [3]
>
> > [!mine]- Mark scheme
> > - impulse $\Delta p \propto ze^2/bv$ ✓
> > - energy transferred $\Delta p^2/2m_e \propto z^2/v^2$ ✓
> > - only the field and speed matter, the particle's mass does not enter (it is undeflected) ✓
>
>
> ### Question 17-5
> Explain why the radio spectrum of a compact H II region rises at low frequencies and is flat at high frequencies. [3]
>
> > [!mine]- Mark scheme
> > - free–free absorption coefficient $\propto\nu^{-2}$, large at low frequency ✓
> > - optically thick at low $\nu$: blackbody Rayleigh–Jeans $I \propto \nu^2$ ✓
> > - optically thin at high $\nu$: flat bremsstrahlung spectrum ✓
>
>
> ### Question 17-6
> An electron in X-ray-emitting gas has temperature $8\times10^7$ K. Estimate $kT$ in keV. [2]
>
> > [!mine]- Mark scheme
> > - $kT = 1.38\times10^{-23}\times8\times10^7 = 1.1\times10^{-15}$ J ✓
> > - $= 6.9$ keV ✓
>
>
> ### Question 17-7
> Explain why thermal bremsstrahlung is more efficient in denser gas. [2]
>
> > [!mine]- Mark scheme
> > - emission needs electron–ion encounters ✓
> > - rate per volume ∝ $n_e n_i \propto n^2$ ✓
>
>
> ### Question 17-8
> Explain why an accelerated charge radiates but a uniformly moving one does not. [5]
>
> > [!mine]- Model answer
> > A uniformly moving charge's field simply moves with it. When the charge is accelerated, the change in its field spreads outward at the speed of light, creating a kink in the field lines: a transverse field that falls as $1/r$ and carries energy away to infinity.
>
>
> ### Question 17-9
> Explain why radiation from an accelerated charge is zero along the direction of acceleration. [3]
>
> > [!mine]- Model answer
> > The radiation field is the transverse component of the kink, proportional to $\sin\theta$ where $\theta$ is measured from the acceleration. Along the acceleration the kink has no transverse part, so no radiation goes that way.
>
>
> ### Question 17-10
> Explain why electrons, not protons, dominate radiation processes. [3]
>
> > [!mine]- Model answer
> > The Larmor power depends on the square of the acceleration. A given electromagnetic force produces an acceleration inversely proportional to mass, and electrons are 1800 times lighter, so they radiate about $3\times10^6$ times more power for the same force.
>
>
> ### Question 17-11
> Explain why the ionisation loss rate depends on $1/v^2$. [3]
>
> > [!mine]- Model answer
> > The momentum impulse to an electron is the force times the interaction time, which is about $2b/v$, so $\Delta p \propto 1/v$. The energy transferred is $\Delta p^2/2m_e \propto 1/v^2$. Slower particles linger near each electron and give it a bigger kick.
>
>
> ### Question 17-12
> Explain why a particle's ionisation is greatest near the end of its track. [3]
>
> > [!mine]- Model answer
> > As the particle slows, its loss rate rises as $1/v^2$, so it loses energy faster, which slows it further. Most of the ionisation is therefore deposited in a short Bragg peak just before it stops.
>
>
> ### Question 17-13
> Explain why the logarithm appears in the ionisation loss formula. [4]
>
> > [!mine]- Model answer
> > Each encounter transfers energy $\propto 1/b^2$, but the number of electrons at collision parameter $b$ in a cylindrical shell is $\propto b\,db$. The integrand is therefore $\propto db/b$, which integrates to $\ln(b_\text{max}/b_\text{min})$.
>
>
> ### Question 17-14
> Explain why a thermal bremsstrahlung spectrum is flat at low frequencies and cuts off at $h\nu \approx kT$. [4]
>
> > [!mine]- Model answer
> > Each encounter radiates roughly equal energy per unit frequency up to a maximum set by the encounter time, so the low-frequency spectrum is flat. A photon cannot carry more energy than the electron had, and very few electrons in a Maxwellian distribution have energies much above $kT$, so the spectrum falls exponentially as $e^{-h\nu/kT}$.
>
>
> ### Question 17-15
> Explain how X-ray observations of thermal bremsstrahlung reveal the properties of hot cluster gas. [3]
>
> > [!mine]- Model answer
> > The exponential cut-off gives the temperature, confirmed by highly ionised iron lines. The luminosity, $\propto n^2T^{1/2}\times$ volume, then gives the gas density and total gas mass. The temperature also measures the depth of the gravitational potential, giving the cluster's total mass.
>
>
> ### Question 17-16
> Explain why hot gas in galaxy clusters stays hot. [3]
>
> > [!mine]- Model answer
> > The gas is extremely dilute, about $10^3$ particles per m³, and bremsstrahlung power scales as $n^2$. Its thermal energy is so large compared with the weak emission that the cooling time is about $10^{11}$ years, longer than the age of the Universe.
>
>
> ### Question 17-17
> Explain why a compact H II region is opaque at low radio frequencies. [3]
>
> > [!mine]- Model answer
> > Free–free absorption, the inverse of bremsstrahlung, has a coefficient proportional to $\nu^{-2}$ at low frequency. Below some frequency the optical depth exceeds 1 and the region radiates like a blackbody with $I_\nu \propto \nu^2$; above it the region is transparent and the spectrum is flat.
>
>
> ### Question 17-18
> Explain why every emission process must have a matching absorption process. [4]
>
> > [!mine]- Model answer
> > In thermodynamic equilibrium the radiation must have the Planck spectrum and stay steady, so emission at each frequency must be exactly balanced by absorption through the inverse process (detailed balance). This links emission and absorption coefficients, $\chi_\nu B_\nu = \kappa_\nu/4\pi$.
>
>
> ### Question 17-19
> Explain how an electromagnetic shower develops. [4]
>
> > [!mine]- Model answer
> > A very energetic electron radiates bremsstrahlung photons; each photon converts into an electron–positron pair; each of these radiates again. The number of particles roughly doubles each radiation length while energy per particle halves, until the particles are too low in energy to continue.
>
>
> ### Question 17-20
> Explain why accelerated charges radiate. [4]
>
> > [!mine]- Model answer
> > A charge's electric field changes when it accelerates, but the change can only spread outwards at the speed of light. A kink forms in the field lines between the old and new field, and this kink travels outwards as an electromagnetic wave carrying energy.
>
>
> ### Question 17-21
> Explain why thermal bremsstrahlung emissivity depends on density squared. [4]
>
> > [!mine]- Model answer
> > The radiation comes from electrons being deflected by ions, so the emission rate is proportional to the number of electrons times the number of ions per unit volume. For ionised gas both scale with density, giving $n^2$.
>
>
> ### Question 17-22
> Explain how X-ray spectra measure the temperature of hot gas. [4]
>
> > [!mine]- Model answer
> > The thermal bremsstrahlung spectrum is roughly flat up to photon energies near $kT$ and then falls exponentially. Measuring where it cuts off gives $kT$, and so the gas temperature.
>
>
> ### Question 17-23
> Explain why the radio spectrum of an H II region turns over at low frequencies. [4]
>
> > [!mine]- Model answer
> > Free–free absorption grows strongly at low frequencies, roughly as $\nu^{-2}$. Below some frequency the region becomes optically thick and its spectrum follows the blackbody Rayleigh–Jeans form, rising as $\nu^2$, while at high frequencies it is thin and nearly flat.
>
>
> ### Question 17-24
> Explain why a high-energy cosmic ray creates a particle shower in the atmosphere. [4]
>
> > [!mine]- Model answer
> > A high-energy electron or photon radiates or pair-produces after about one radiation length, splitting its energy between two particles. Each repeats the process, so the number of particles doubles every radiation length until their energies fall below the critical energy.
>
>
> ### Question 17-25
> Explain why ionisation losses depend on the speed of a particle. [4]
>
> > [!mine]- Model answer
> > A slow particle spends longer near each atomic electron and gives it a bigger impulse, so it loses more energy per metre. Losses fall as $1/v^2$ at moderate speeds, reaching a minimum near relativistic speeds.
>
>
> ### Question 17-26
> True or false? A charge moving at constant velocity radiates. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only accelerated charges radiate.
>
>
> ### Question 17-27
> True or false? The radiation field of an accelerated charge falls as $1/r$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** So energy reaches infinity.
>
>
> ### Question 17-28
> True or false? No radiation goes along the direction of acceleration. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\sin^2\theta$ pattern.
>
>
> ### Question 17-29
> True or false? Protons radiate more than electrons in the same field. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Electrons are accelerated far more.
>
>
> ### Question 17-30
> True or false? Relativistic radiation is beamed forwards. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Cone of angle $1/\gamma$.
>
>
> ### Question 17-31
> True or false? Ionisation loss depends on the square of the particle's charge. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $z^2$.
>
>
> ### Question 17-32
> True or false? Faster particles lose energy by ionisation more quickly. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Loss $\propto 1/v^2$.
>
>
> ### Question 17-33
> True or false? A fast proton is strongly deflected by each electron. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It loses at most $4m_e/M$ per collision.
>
>
> ### Question 17-34
> True or false? Bremsstrahlung means braking radiation. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** German term.
>
>
> ### Question 17-35
> True or false? Ion–ion collisions dominate bremsstrahlung. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Electron–ion collisions dominate.
>
>
> ### Question 17-36
> True or false? Thermal bremsstrahlung has a sharp exponential cut-off. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** At $h\nu \approx kT$.
>
>
> ### Question 17-37
> True or false? Thermal bremsstrahlung power is proportional to density. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** To density squared.
>
>
> ### Question 17-38
> True or false? Hotter gas radiates bremsstrahlung only slightly faster. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\propto T^{1/2}$.
>
>
> ### Question 17-39
> True or false? 1 keV corresponds to about 12 million K. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $1.16\times10^7$ K.
>
>
> ### Question 17-40
> True or false? Cluster gas cools in a few million years. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About $10^{11}$ years.
>
>
> ### Question 17-41
> True or false? Every emission process has an inverse absorption process. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Detailed balance.
>
>
> ### Question 17-42
> True or false? Free–free absorption is strongest at high frequencies. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** At low frequencies.
>
>
> ### Question 17-43
> True or false? H II regions are opaque at low radio frequencies. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Free–free absorption.
>
>
> ### Question 17-44
> True or false? Iron lines confirm the temperature of cluster gas. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Highly ionised iron.
>
>
> ### Question 17-45
> True or false? Relativistic electrons lose energy by bremsstrahlung at a rate proportional to their energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $E/X_0$.
>
>
> ### Question 17-46
> True or false? A charge moving at constant velocity radiates. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It must accelerate.
>
>
> ### Question 17-47
> True or false? Bremsstrahlung is also called free–free emission. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The electron is free before and after.
>
>
> ### Question 17-48
> True or false? Hot gas in galaxy clusters emits X-rays. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Temperatures of $10^7$–$10^8$ K.
>
>
> ### Question 17-49
> True or false? Protons radiate bremsstrahlung as efficiently as electrons. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Their acceleration is $m_p/m_e$ times smaller.
>
>
> ### Question 17-50
> True or false? Free–free absorption is strongest at high frequencies. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is strongest at low frequencies.
>
>
> ### Question 17-51
> True or false? Radiated power depends on the square of the acceleration. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Larmor formula.
>
>
> ### Question 17-52
> True or false? Thermal bremsstrahlung has a sharp cut-off near $h\nu \approx kT$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Exponential fall.
>
>
> ### Question 17-53
> True or false? Particle showers grow without limit. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They stop at the critical energy.
>
>
> ### Question 17-54
> True or false? Radiative transfer describes how intensity changes through matter. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Emission and absorption.
>
>
> ### Question 17-55
> True or false? Bremsstrahlung produces a continuous spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** No lines.
>
>
> ### Question 17-56
> An electron is accelerated at 8.40 × 10¹⁶ m s⁻². Find the power it radiates (Larmor formula). [2]
>
> > [!mine]- Worked answer
> > $P = q^2a^2/6\pi\varepsilon_0c^3$
> > $= (1.60\times10^{-19})^2(8.40\times10^{16})^2/(6\pi\times8.85\times10^{-12}\times(3.00\times10^{8})^3)$
> > $P = 4.03\times10^{-20}$ W
> > **Answer: 4.03 × 10⁻²⁰ W**
>
>
> ### Question 17-57
> Find the thermal bremsstrahlung power per unit volume of hydrogen plasma with $n_e = n_i = 180$ m⁻³ at $T = 7.40\times10^{7}$ K ($\bar g = 1.2$). [2]
>
> > [!mine]- Worked answer
> > $\varepsilon = 1.4\times10^{-40}Z^2T^{1/2}n_en_i\bar g$
> > $= 1.4\times10^{-40}\times(7.40\times10^{7})^{1/2}\times(180)^2\times1.2$
> > $\varepsilon = 4.68\times10^{-32}$ W m⁻³
> > **Answer: 4.68 × 10⁻³² W m⁻³**
>
>
> ### Question 17-58
> Find the bremsstrahlung cooling time of hydrogen plasma with $n_e = n_i = 3800$ m⁻³ at $T = 2.10\times10^{7}$ K ($\bar g = 1.2$). [3]
>
> > [!mine]- Worked answer
> > $u = \tfrac32(n_e + n_i)kT = 3.31\times10^{-12}$ J m⁻³
> > $\varepsilon = 1.4\times10^{-40}T^{1/2}n^2\bar g = 1.11\times10^{-29}$ W m⁻³
> > $t = u/\varepsilon = 2.97\times10^{17}$ s $= 9.42\times10^{9}$ yr
> > **Answer: 9.42 × 10⁹ yr**
>
>
> ### Question 17-59
> The X-ray spectrum of a galaxy cluster cuts off at $kT = 14$ keV. What is the gas temperature? [1]
>
> > [!mine]- Worked answer
> > $T = E/k$
> > $= 14\times10^{3}\times1.60\times10^{-19}/1.38\times10^{-23}$
> > $T = 1.62\times10^{8}$ K
> > **Answer: 1.62 × 10⁸ K**
>
>
> ### Question 17-60
> A nucleus of charge 26e passes an electron at collision parameter 2.70 × 10⁻¹⁰ m with speed 2.20 × 10⁷ m s⁻¹. Find the momentum given to the electron. [2]
>
> > [!mine]- Worked answer
> > $\Delta p = ze^2/2\pi\varepsilon_0bv$
> > $= 26\times(1.60\times10^{-19})^2/(2\pi\times8.85\times10^{-12}\times2.70\times10^{-10}\times2.20\times10^{7})$
> > $\Delta p = 2.02\times10^{-24}$ kg m s⁻¹
> > **Answer: 2.02 × 10⁻²⁴ kg m s⁻¹**
>
>
> ### Question 17-61
> By what factor is the ionisation loss rate of an alpha particle greater than that of a proton at the same speed? [1]
>
> > [!mine]- Worked answer
> > $-dE/dx \propto z^2/v^2$; same $v$
> > ratio $= z^2 = 2^2$
> > $= 4$
> > **Answer: 4.00**
>
>
> ### Question 17-62
> An electron is accelerated at 9.40 × 10²¹ m s⁻². Find the power it radiates (Larmor formula). [2]
>
> > [!mine]- Worked answer
> > $P = q^2a^2/6\pi\varepsilon_0c^3$
> > $= (1.60\times10^{-19})^2(9.40\times10^{21})^2/(6\pi\times8.85\times10^{-12}\times(3.00\times10^{8})^3)$
> > $P = 5.04\times10^{-10}$ W
> > **Answer: 5.04 × 10⁻¹⁰ W**
>
>
> ### Question 17-63
> Find the thermal bremsstrahlung power per unit volume of hydrogen plasma with $n_e = n_i = 750$ m⁻³ at $T = 7.10\times10^{7}$ K ($\bar g = 1.2$). [2]
>
> > [!mine]- Worked answer
> > $\varepsilon = 1.4\times10^{-40}Z^2T^{1/2}n_en_i\bar g$
> > $= 1.4\times10^{-40}\times(7.10\times10^{7})^{1/2}\times(750)^2\times1.2$
> > $\varepsilon = 7.96\times10^{-31}$ W m⁻³
> > **Answer: 7.96 × 10⁻³¹ W m⁻³**
>
>
> ### Question 17-64
> Find the bremsstrahlung cooling time of hydrogen plasma with $n_e = n_i = 1500$ m⁻³ at $T = 3.30\times10^{7}$ K ($\bar g = 1.2$). [3]
>
> > [!mine]- Worked answer
> > $u = \tfrac32(n_e + n_i)kT = 2.05\times10^{-12}$ J m⁻³
> > $\varepsilon = 1.4\times10^{-40}T^{1/2}n^2\bar g = 2.17\times10^{-30}$ W m⁻³
> > $t = u/\varepsilon = 9.44\times10^{17}$ s $= 2.99\times10^{10}$ yr
> > **Answer: 2.99 × 10¹⁰ yr**
>
>
> ### Question 17-65
> The X-ray spectrum of a galaxy cluster cuts off at $kT = 7.5$ keV. What is the gas temperature? [1]
>
> > [!mine]- Worked answer
> > $T = E/k$
> > $= 7.5\times10^{3}\times1.60\times10^{-19}/1.38\times10^{-23}$
> > $T = 8.70\times10^{7}$ K
> > **Answer: 8.70 × 10⁷ K**
>
>
> ### Question 17-66
> A nucleus of charge 26e passes an electron at collision parameter 5.10 × 10⁻¹⁰ m with speed 4.10 × 10⁶ m s⁻¹. Find the momentum given to the electron. [2]
>
> > [!mine]- Worked answer
> > $\Delta p = ze^2/2\pi\varepsilon_0bv$
> > $= 26\times(1.60\times10^{-19})^2/(2\pi\times8.85\times10^{-12}\times5.10\times10^{-10}\times4.10\times10^{6})$
> > $\Delta p = 5.74\times10^{-24}$ kg m s⁻¹
> > **Answer: 5.74 × 10⁻²⁴ kg m s⁻¹**
>
>
> ### Question 17-67
> By what factor is the ionisation loss rate of an iron nucleus greater than that of a proton at the same speed? [1]
>
> > [!mine]- Worked answer
> > $-dE/dx \propto z^2/v^2$; same $v$
> > ratio $= z^2 = 26^2$
> > $= 676$
> > **Answer: 676**
>
>
> ### Question 17-68
> An electron is accelerated at 6.60 × 10²⁰ m s⁻². Find the power it radiates (Larmor formula). [2]
>
> > [!mine]- Worked answer
> > $P = q^2a^2/6\pi\varepsilon_0c^3$
> > $= (1.60\times10^{-19})^2(6.60\times10^{20})^2/(6\pi\times8.85\times10^{-12}\times(3.00\times10^{8})^3)$
> > $P = 2.49\times10^{-12}$ W
> > **Answer: 2.49 × 10⁻¹² W**
>
>
> ### Question 17-69
> Find the thermal bremsstrahlung power per unit volume of hydrogen plasma with $n_e = n_i = 1.70\times10^{4}$ m⁻³ at $T = 9.40\times10^{7}$ K ($\bar g = 1.2$). [2]
>
> > [!mine]- Worked answer
> > $\varepsilon = 1.4\times10^{-40}Z^2T^{1/2}n_en_i\bar g$
> > $= 1.4\times10^{-40}\times(9.40\times10^{7})^{1/2}\times(1.70\times10^{4})^2\times1.2$
> > $\varepsilon = 4.71\times10^{-28}$ W m⁻³
> > **Answer: 4.71 × 10⁻²⁸ W m⁻³**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
