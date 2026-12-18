---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 14
page: "questions"
tags: ["oc/ch14", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] [[14 Derivations|Derivations]] [[14 Flashcards|Flashcards]] **Questions** [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Practice Questions|◀ 13]] [[15 Practice Questions|15 ▶]]

# 14 · Practice Questions

> [!lede]
> 69 questions for chapter 14

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 14})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 14-1
> Use the uncertainty principle to show that the degeneracy pressure of a cold gas is of order $\hbar^2n^{5/3}/m$, and explain why it is dominated by electrons. [4]
>
> > [!mine]- Mark scheme
> > - confinement $\Delta x \sim n^{-1/3}$ ✓
> > - $\Delta p \sim \hbar n^{1/3}$, $v \sim \hbar n^{1/3}/m$ ✓
> > - $P \sim nm v^2 = \hbar^2n^{5/3}/m$ ✓
> > - $P \propto 1/m$ so electrons (1800× lighter) dominate ✓
>
>
> ### Question 14-2
> Sirius B has $L = 0.025\,L_\odot$ and $T = 25\,000$ K. Find its radius and compare it with Earth's (6400 km). ($L_\odot = 3.8\times10^{26}$ W.) [3]
>
> > [!mine]- Mark scheme
> > - $R = \sqrt{L/4\pi\sigma T^4}$ ✓
> > - $= \sqrt{9.5\times10^{24}/(4\pi\times5.67\times10^{-8}\times3.9\times10^{17})} \approx 5.8\times10^6$ m ✓
> > - about 0.9 Earth radii ✓
>
>
> ### Question 14-3
> Explain why more massive white dwarfs are smaller and state the mass–radius relation. [3]
>
> > [!mine]- Mark scheme
> > - more mass means stronger gravity needing more pressure ✓
> > - higher degeneracy pressure needs faster electrons, requiring smaller spacing (uncertainty principle) ✓
> > - $R \propto M^{-1/3}$ ✓
>
>
> ### Question 14-4
> Explain why white dwarfs cannot exceed the Chandrasekhar limit. [4]
>
> > [!mine]- Mark scheme
> > - as mass grows, density grows and electron speeds approach $c$ ✓
> > - relativistic degeneracy pressure $\propto \hbar cn^{4/3}$, rising more slowly ✓
> > - in hydrostatic balance the radius cancels, allowing only one mass ✓
> > - above about 1.4 $M_\odot$ pressure cannot resist gravity, so collapse ✓
>
>
> ### Question 14-5
> Describe how a Sun-like star becomes a white dwarf. [4]
>
> > [!mine]- Mark scheme
> > - core hydrogen exhausted; helium core contracts and heats (negative heat capacity) ✓
> > - envelope swells to a red giant; helium ignites at ~10⁸ K making C and O ✓
> > - outer layers ejected and ionised as a planetary nebula ✓
> > - degenerate C–O core remains as a white dwarf and cools ✓
>
>
> ### Question 14-6
> A white dwarf has mass $0.6\,M_\odot$ and radius 8700 km. Calculate its mean density. [2]
>
> > [!mine]- Mark scheme
> > - $\rho = M/(\tfrac43\pi R^3) = 1.2\times10^{30}/(\tfrac43\pi(8.7\times10^6)^3)$ ✓
> > - $= 4.3\times10^8$ kg m⁻³ ✓
>
>
> ### Question 14-7
> Explain why the Sun will become a white dwarf rather than a neutron star. [2]
>
> > [!mine]- Mark scheme
> > - its remnant core will be below the Chandrasekhar limit (about 0.6 $M_\odot$) ✓
> > - so electron degeneracy pressure can support it; no core collapse ✓
>
>
> ### Question 14-8
> Explain why a white dwarf can stay up without any energy source. [4]
>
> > [!mine]- Model answer
> > Its pressure comes from electron degeneracy, which arises from the Pauli and uncertainty principles: confining electrons forces them into high-momentum states. This pressure depends only on density, not temperature, so it persists even as the star cools.
>
>
> ### Question 14-9
> Explain how the uncertainty principle leads to degeneracy pressure. [4]
>
> > [!mine]- Model answer
> > At number density $n$ each electron is confined to a region of size $n^{-1/3}$, so its momentum must be at least about $\hbar n^{1/3}$. These forced motions exert a pressure $nm\langle v^2\rangle \sim \hbar^2n^{5/3}/m$ even at zero temperature.
>
>
> ### Question 14-10
> Explain why electrons, not nuclei, provide the degeneracy pressure in white dwarfs. [3]
>
> > [!mine]- Model answer
> > For a given density, each particle has a similar momentum $\hbar n^{1/3}$, but the pressure $\sim p^2n/m$ is inversely proportional to mass. Electrons are about 1800 times lighter than protons, so they move much faster and dominate the pressure.
>
>
> ### Question 14-11
> Explain why more massive white dwarfs are smaller. [4]
>
> > [!mine]- Model answer
> > More mass means stronger gravity, which needs more pressure to resist. Degeneracy pressure increases only if electrons move faster, and by the uncertainty principle that requires squeezing them into smaller spaces. So the white dwarf shrinks, giving $R \propto M^{-1/3}$.
>
>
> ### Question 14-12
> Explain why a star's core heats up when fusion stops. [4]
>
> > [!mine]- Model answer
> > Without fusion the core loses energy and contracts. By the virial theorem, half the released gravitational energy is radiated and half raises the thermal energy. So a bound star has negative heat capacity: losing energy makes it hotter, eventually igniting helium.
>
>
> ### Question 14-13
> Explain how a planetary nebula forms. [5]
>
> > [!mine]- Model answer
> > At the end of the red giant stage, the star's extended outer layers are only weakly bound and are pushed away by radiation pressure and pulsations. The exposed hot core emits ultraviolet light that ionises the expanding gas, which glows with an emission-line spectrum.
>
>
> ### Question 14-14
> Explain why the non-relativistic degeneracy formula must fail at high densities. [3]
>
> > [!mine]- Model answer
> > It gives electron speeds $v \sim \hbar n^{1/3}/m_e$ that keep rising with density. Above about $7\times10^9$ kg m⁻³ this would approach and exceed the speed of light, which is impossible, so relativistic physics must be used.
>
>
> ### Question 14-15
> Explain why there is a maximum mass for white dwarfs. [5]
>
> > [!mine]- Model answer
> > When electrons become relativistic, the pressure rises only as $n^{4/3}$ instead of $n^{5/3}$. In hydrostatic balance this makes the radius cancel, so balance is possible at only one mass. Adding more mass cannot be resisted by further compression, so above about 1.4 $M_\odot$ the star collapses.
>
>
> ### Question 14-16
> Explain why white dwarfs are hot but faint. [3]
>
> > [!mine]- Model answer
> > They are newly exposed stellar cores, initially very hot, but their radius is only about Earth's. Since $L = 4\pi R^2\sigma T^4$, the tiny surface area makes their total luminosity small even at high temperature.
>
>
> ### Question 14-17
> Explain how white dwarfs can be used to estimate the ages of stellar populations. [3]
>
> > [!mine]- Model answer
> > White dwarfs cool steadily with no energy source, and their cooling rate can be calculated. The faintest, coolest white dwarfs in a population have been cooling longest, so their temperature gives a minimum age for the population.
>
>
> ### Question 14-18
> Explain the gravitational redshift seen in white dwarf spectra. [4]
>
> > [!mine]- Model answer
> > Light leaving the surface must climb out of a deep gravitational well and loses energy, so its wavelength increases by about $GM/Rc^2$. For a white dwarf this is equivalent to a Doppler shift of tens of km s⁻¹, which together with the mass gives the radius.
>
>
> ### Question 14-19
> Explain what Chandrasekhar concluded about massive stars. [3]
>
> > [!mine]- Model answer
> > Since no white dwarf can exceed about 1.4 $M_\odot$, stars whose cores grow beyond this cannot settle as white dwarfs. Their cores must collapse further, to neutron stars or black holes, so the lives of low- and high-mass stars must end differently.
>
>
> ### Question 14-20
> Explain the origin of electron degeneracy pressure. [4]
>
> > [!mine]- Model answer
> > Electrons are fermions, so no two can share the same quantum state. Squeezing them into a small volume forces them into higher momentum states (by the uncertainty principle), giving them large speeds and a pressure that exists even at zero temperature.
>
>
> ### Question 14-21
> Explain why more massive white dwarfs are smaller. [4]
>
> > [!mine]- Model answer
> > Stronger gravity from more mass must be balanced by higher degeneracy pressure. Degeneracy pressure only rises if the electrons are squeezed to higher density, so the star shrinks, with $R \propto M^{-1/3}$.
>
>
> ### Question 14-22
> Explain why white dwarfs cannot have masses above about 1.4 solar masses. [4]
>
> > [!mine]- Model answer
> > As mass increases the electrons are squeezed until they move close to the speed of light. Then pressure rises only as density to the 4/3 power, which no longer grows faster than gravity as the star shrinks. Above about $1.4\,M_\odot$ no equilibrium exists and the star collapses.
>
>
> ### Question 14-23
> Explain why white dwarfs cool very slowly. [4]
>
> > [!mine]- Model answer
> > They are small, with Earth-sized surfaces, so they radiate little power, but they store a huge amount of heat in their ions. It takes billions of years to radiate it, so the oldest white dwarfs act as clocks for the age of the Galaxy.
>
>
> ### Question 14-24
> Explain why a white dwarf's temperature does not affect its size. [3]
>
> > [!mine]- Model answer
> > Its pressure comes from degenerate electrons, whose energies are set by density rather than temperature. Cooling therefore does not reduce the pressure, so the star does not shrink as it cools, unlike a normal star.
>
>
> ### Question 14-25
> Explain how white dwarfs form. [5]
>
> > [!mine]- Model answer
> > When a star below about $8\,M_\odot$ finishes fusing helium, its carbon–oxygen core cannot get hot enough for further fusion. The outer layers are lost as a planetary nebula, leaving the hot, degenerate core exposed as a white dwarf.
>
>
> ### Question 14-26
> True or false? White dwarfs fuse helium in their cores. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They fuse nothing.
>
>
> ### Question 14-27
> True or false? The Pauli exclusion principle forbids two electrons in the same state. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Basis of degeneracy.
>
>
> ### Question 14-28
> True or false? Degeneracy pressure falls as a white dwarf cools. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is temperature-independent.
>
>
> ### Question 14-29
> True or false? Degeneracy pressure is inversely proportional to particle mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\hbar^2n^{5/3}/m$.
>
>
> ### Question 14-30
> True or false? Ions supply most of a white dwarf's degeneracy pressure. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Electrons do.
>
>
> ### Question 14-31
> True or false? Ions supply most of a white dwarf's mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Electrons are light.
>
>
> ### Question 14-32
> True or false? More massive white dwarfs are larger. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are smaller.
>
>
> ### Question 14-33
> True or false? A white dwarf is about the size of Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 6000 km.
>
>
> ### Question 14-34
> True or false? A teaspoon of white dwarf matter weighs several tonnes. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 10 tonnes.
>
>
> ### Question 14-35
> True or false? Stars heat up when they lose energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Negative heat capacity.
>
>
> ### Question 14-36
> True or false? Planetary nebulae are where planets form. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are ejected stellar envelopes.
>
>
> ### Question 14-37
> True or false? The Sun will become a white dwarf. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** A C–O white dwarf.
>
>
> ### Question 14-38
> True or false? White dwarfs keep shining by fusion for ever. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They cool and fade.
>
>
> ### Question 14-39
> True or false? Relativistic degeneracy pressure rises faster with density than non-relativistic. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $n^{4/3}$ vs $n^{5/3}$.
>
>
> ### Question 14-40
> True or false? The Chandrasekhar limit is about 1.4 solar masses. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** For $\mu_e = 2$.
>
>
> ### Question 14-41
> True or false? Any mass of white dwarf can exist if compressed enough. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Not above $M_\text{Ch}$.
>
>
> ### Question 14-42
> True or false? Light from white dwarfs is gravitationally redshifted. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Measured for Sirius B.
>
>
> ### Question 14-43
> True or false? White dwarfs crystallise as they cool. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Ions form a lattice.
>
>
> ### Question 14-44
> True or false? Black dwarfs are common in the Galaxy. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** None yet exist.
>
>
> ### Question 14-45
> True or false? Chandrasekhar concluded that massive stars cannot end as white dwarfs. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** They must collapse further.
>
>
> ### Question 14-46
> True or false? White dwarfs are about the size of Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** With about the Sun's mass.
>
>
> ### Question 14-47
> True or false? White dwarfs fuse hydrogen in their cores. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They have no fusion.
>
>
> ### Question 14-48
> True or false? Degeneracy pressure exists even at absolute zero. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It comes from the exclusion principle.
>
>
> ### Question 14-49
> True or false? Adding mass to a white dwarf makes it expand. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It shrinks.
>
>
> ### Question 14-50
> True or false? Sirius B is a white dwarf. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The companion of Sirius.
>
>
> ### Question 14-51
> True or false? The Chandrasekhar limit depends on the mass per electron. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 1.4 $M_\odot$ for C/O.
>
>
> ### Question 14-52
> True or false? White dwarfs are always white in colour. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They cool through blue, white and red.
>
>
> ### Question 14-53
> True or false? Planetary nebulae are made by planets. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** The name is historical; they are ejected stellar envelopes.
>
>
> ### Question 14-54
> True or false? Protons provide most of the degeneracy pressure in white dwarfs. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Electrons do, being much lighter.
>
>
> ### Question 14-55
> True or false? A white dwarf pushed over the limit can explode as a type Ia supernova. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Runaway carbon fusion.
>
>
> ### Question 14-56
> Find the mean density of a white dwarf of 1.3 $M_\odot$ and radius 9,900 km. [2]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3$
> > $= 3\times2.59\times10^{30}/(4\pi(9.90\times10^{6})^3)$
> > $= 6.36\times10^{8}$ kg m⁻³
> > **Answer: 6.36 × 10⁸ kg m⁻³**
>
>
> ### Question 14-57
> Find the gravitational redshift $\Delta\lambda/\lambda$ of light from a white dwarf of 0.54 $M_\odot$ and radius 4,600 km, and the equivalent Doppler velocity. Give the velocity. [2]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx GM/Rc^2$
> > $= 6.67\times10^{-11}\times1.07\times10^{30}/(4.60\times10^{6}\times9.0\times10^{16}) = 1.73\times10^{-4}$
> > $v = cz = 52.0$ km s⁻¹
> > **Answer: 52.0 km s⁻¹**
>
>
> ### Question 14-58
> A white dwarf has $L = 0.012\,L_\odot$ and $T = 1.90 × 10⁴$ K. Find its radius in km. [3]
>
> > [!mine]- Worked answer
> > $R = \sqrt{L/4\pi\sigma T^4}$
> > $= \sqrt{4.59\times10^{24}/(4\pi\times5.67\times10^{-8}\times1.90\times10^{4}^4)}$
> > $R = 7.03\times10^{6}$ m $= 7030$ km
> > **Answer: 7030 km**
>
>
> ### Question 14-59
> A 0.6 $M_\odot$ white dwarf has radius 8700 km. Use $R \propto M^{-1/3}$ to estimate the radius of a 1.0 $M_\odot$ white dwarf. [2]
>
> > [!mine]- Worked answer
> > $R \propto M^{-1/3}$
> > $R_2 = R_1(M_2/M_1)^{-1/3} = 8700\times(1.0/0.6)^{-1/3}$
> > $R_2 = 7340$ km
> > **Answer: 7340 km**
>
>
> ### Question 14-60
> Find the electron number density in carbon–oxygen white-dwarf matter of density 1.00 × 10⁹ kg m⁻³ ($\mu_e = 2$). [1]
>
> > [!mine]- Worked answer
> > $n_e = \rho/\mu_em_p$
> > $= 1.00\times10^{9}/(2\times1.67\times10^{-27})$
> > $n_e = 2.99\times10^{35}$ m⁻³
> > **Answer: 2.99 × 10³⁵ m⁻³**
>
>
> ### Question 14-61
> Estimate the degeneracy pressure $P \sim \hbar^2n^{5/3}/m_e$ of electrons at $n = 1.00\times10^{35}$ m⁻³. [2]
>
> > [!mine]- Worked answer
> > $P \sim \hbar^2n^{5/3}/m_e$
> > $n^{5/3} = 2.15\times10^{58}$
> > $P = (1.05\times10^{-34})^2\times2.15\times10^{58}/9.11\times10^{-31} = 2.63\times10^{20}$ Pa
> > **Answer: 2.63 × 10²⁰ Pa**
>
>
> ### Question 14-62
> Find the mean density of a white dwarf of 0.56 $M_\odot$ and radius 11,000 km. [2]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3$
> > $= 3\times1.11\times10^{30}/(4\pi(1.10\times10^{7})^3)$
> > $= 2.00\times10^{8}$ kg m⁻³
> > **Answer: 2.00 × 10⁸ kg m⁻³**
>
>
> ### Question 14-63
> Find the gravitational redshift $\Delta\lambda/\lambda$ of light from a white dwarf of 0.78 $M_\odot$ and radius 4,500 km, and the equivalent Doppler velocity. Give the velocity. [2]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx GM/Rc^2$
> > $= 6.67\times10^{-11}\times1.55\times10^{30}/(4.50\times10^{6}\times9.0\times10^{16}) = 2.56\times10^{-4}$
> > $v = cz = 76.8$ km s⁻¹
> > **Answer: 76.8 km s⁻¹**
>
>
> ### Question 14-64
> A white dwarf has $L = 0.05\,L_\odot$ and $T = 1.70 × 10⁴$ K. Find its radius in km. [3]
>
> > [!mine]- Worked answer
> > $R = \sqrt{L/4\pi\sigma T^4}$
> > $= \sqrt{1.91\times10^{25}/(4\pi\times5.67\times10^{-8}\times1.70\times10^{4}^4)}$
> > $R = 1.79\times10^{7}$ m $= 1.79\times10^{4}$ km
> > **Answer: 1.79 × 10⁴ km**
>
>
> ### Question 14-65
> A 0.6 $M_\odot$ white dwarf has radius 8700 km. Use $R \propto M^{-1/3}$ to estimate the radius of a 0.4 $M_\odot$ white dwarf. [2]
>
> > [!mine]- Worked answer
> > $R \propto M^{-1/3}$
> > $R_2 = R_1(M_2/M_1)^{-1/3} = 8700\times(0.4/0.6)^{-1/3}$
> > $R_2 = 9960$ km
> > **Answer: 9960 km**
>
>
> ### Question 14-66
> Find the electron number density in carbon–oxygen white-dwarf matter of density 3.00 × 10⁹ kg m⁻³ ($\mu_e = 2$). [1]
>
> > [!mine]- Worked answer
> > $n_e = \rho/\mu_em_p$
> > $= 3.00\times10^{9}/(2\times1.67\times10^{-27})$
> > $n_e = 8.97\times10^{35}$ m⁻³
> > **Answer: 8.97 × 10³⁵ m⁻³**
>
>
> ### Question 14-67
> Estimate the degeneracy pressure $P \sim \hbar^2n^{5/3}/m_e$ of electrons at $n = 1.00\times10^{33}$ m⁻³. [2]
>
> > [!mine]- Worked answer
> > $P \sim \hbar^2n^{5/3}/m_e$
> > $n^{5/3} = 1.00\times10^{55}$
> > $P = (1.05\times10^{-34})^2\times1.00\times10^{55}/9.11\times10^{-31} = 1.22\times10^{17}$ Pa
> > **Answer: 1.22 × 10¹⁷ Pa**
>
>
> ### Question 14-68
> Find the mean density of a white dwarf of 0.95 $M_\odot$ and radius 12,000 km. [2]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3$
> > $= 3\times1.89\times10^{30}/(4\pi(1.20\times10^{7})^3)$
> > $= 2.61\times10^{8}$ kg m⁻³
> > **Answer: 2.61 × 10⁸ kg m⁻³**
>
>
> ### Question 14-69
> Find the gravitational redshift $\Delta\lambda/\lambda$ of light from a white dwarf of 0.68 $M_\odot$ and radius 6,800 km, and the equivalent Doppler velocity. Give the velocity. [2]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx GM/Rc^2$
> > $= 6.67\times10^{-11}\times1.35\times10^{30}/(6.80\times10^{6}\times9.0\times10^{16}) = 1.48\times10^{-4}$
> > $v = cz = 44.3$ km s⁻¹
> > **Answer: 44.3 km s⁻¹**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
