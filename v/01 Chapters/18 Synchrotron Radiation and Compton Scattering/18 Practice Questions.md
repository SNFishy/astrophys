---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 18
page: "questions"
tags: ["oc/ch18", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Derivations|Derivations]] [[18 Flashcards|Flashcards]] **Questions** [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Practice Questions|◀ 17]] [[19 Practice Questions|19 ▶]]

# 18 · Practice Questions

> [!lede]
> 69 questions for chapter 18

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 18})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 18-1
> Find the Lorentz factor of electrons radiating at 1.4 GHz in a 1 nT field, and their synchrotron lifetime. [4]
>
> > [!mine]- Mark scheme
> > - $\gamma^2 = \nu/(4.2\times10^{10}B) = 1.4\times10^9/42 = 3.3\times10^7$ ✓
> > - $\gamma \approx 5800$ ✓
> > - $\tau = 7.7/(B^2\gamma) = 7.7/(10^{-18}\times5800) = 1.3\times10^{15}$ s ✓
> > - ≈ $4\times10^7$ yr ✓
>
>
> ### Question 18-2
> Show that a power-law electron spectrum $N(E) \propto E^{-p}$ gives a synchrotron spectrum $J_\nu \propto \nu^{-(p-1)/2}$. [4]
>
> > [!mine]- Mark scheme
> > - each electron radiates near $\nu \propto E^2$, so $E \propto \nu^{1/2}$ ✓
> > - $dE \propto \nu^{-1/2}d\nu$ ✓
> > - power per electron $\propto E^2 \propto \nu$ ✓
> > - $J_\nu \propto \nu\cdot\nu^{-p/2}\cdot\nu^{-1/2} = \nu^{-(p-1)/2}$ ✓
>
>
> ### Question 18-3
> Explain why the ratio of inverse Compton to synchrotron losses equals $u_\text{rad}/u_\text{mag}$ and estimate it for electrons in a 0.1 nT field exposed only to the CMB. [3]
>
> > [!mine]- Mark scheme
> > - both losses are $\tfrac43\sigma_Tc\gamma^2\times$ energy density ✓
> > - $u_\text{mag} = B^2/2\mu_0 = 10^{-20}/2.5\times10^{-6} = 4\times10^{-15}$ J m⁻³ ✓
> > - ratio $= 4.2\times10^{-14}/4\times10^{-15} \approx 10$: inverse Compton dominates ✓
>
>
> ### Question 18-4
> Find the average energy of CMB photons ($6\times10^{-4}$ eV) after scattering by electrons with $\gamma = 2000$, and say in which band they appear. [3]
>
> > [!mine]- Mark scheme
> > - $\varepsilon_1 = \tfrac43\gamma^2\varepsilon_0$ ✓
> > - $= \tfrac43\times4\times10^6\times6\times10^{-4} = 3200$ eV ✓
> > - about 3 keV: X-rays ✓
>
>
> ### Question 18-5
> Explain the Sunyaev–Zeldovich effect and why it is useful for finding distant clusters. [3]
>
> > [!mine]- Mark scheme
> > - hot cluster electrons inverse-Compton scatter CMB photons to higher energy ✓
> > - photon number conserved, so a decrement $\Delta T/T = -2y$ below 218 GHz and an excess above ✓
> > - it is a fractional distortion of the CMB itself, so it does not dim with redshift ✓
>
>
> ### Question 18-6
> Calculate the gyrofrequency of an electron in a 1 nT (interstellar) magnetic field. [2]
>
> > [!mine]- Mark scheme
> > - $f = eB/2\pi m_e = 1.6\times10^{-19}\times10^{-9}/(2\pi\times9.11\times10^{-31})$ ✓
> > - $= 28$ Hz ✓
>
>
> ### Question 18-7
> An electron with $\gamma = 10^4$ inverse-Compton scatters a CMB photon of energy $6\times10^{-4}$ eV. Estimate the scattered photon energy. [2]
>
> > [!mine]- Mark scheme
> > - energy gain ≈ $\tfrac43\gamma^2$ ✓
> > - $E \approx 1.3\times10^8\times6\times10^{-4} \approx 8\times10^4$ eV (80 keV, X-rays) ✓
>
>
> ### Question 18-8
> Explain why a magnetic field cannot change the energy of a charged particle. [3]
>
> > [!mine]- Model answer
> > The magnetic force $q\vec v\times\vec B$ is always perpendicular to the velocity, so it does no work. It changes the direction of motion but not the speed, so the particle's kinetic energy and Lorentz factor stay constant (ignoring radiation losses).
>
>
> ### Question 18-9
> Explain why synchrotron radiation appears at frequencies about $\gamma^2$ times the gyrofrequency. [3]
>
> > [!mine]- Model answer
> > The radiation is beamed into a cone of half-angle $1/\gamma$, so the observer only sees it during a short fraction of each orbit. Because the electron moves almost as fast as its own radiation, the received pulse is compressed by a further factor $\sim\gamma^2$. A short pulse contains high frequencies, giving $\nu_c \sim \gamma^2\nu_g$.
>
>
> ### Question 18-10
> Explain why a power law of electron energies gives a power-law synchrotron spectrum with $\alpha = (p-1)/2$. [4]
>
> > [!mine]- Model answer
> > Each electron radiates mostly near $\nu \propto \gamma^2$, so $E \propto \nu^{1/2}$ and $dE \propto \nu^{-1/2}d\nu$. The power per electron $\propto E^2$. So $J_\nu\,d\nu \propto E^2\cdot E^{-p}\,dE \propto \nu^{(2-p)/2}\nu^{-1/2}d\nu = \nu^{-(p-1)/2}d\nu$.
>
>
> ### Question 18-11
> Explain how the spectrum of a radio source can reveal its age. [4]
>
> > [!mine]- Model answer
> > Synchrotron losses scale as $E^2$, so the most energetic electrons cool fastest. Without fresh injection the spectrum steepens above a break frequency, which falls with time as $1/(B^3t^2)$. Measuring the break frequency and estimating $B$ gives the time since the electrons were accelerated.
>
>
> ### Question 18-12
> Explain why synchrotron radiation is polarised and why the observed polarisation is usually less than the maximum. [4]
>
> > [!mine]- Model answer
> > Electrons spiralling around a field accelerate perpendicular to it, so the radiation has a preferred plane, with $E$ perpendicular to the projected field, giving up to 70% polarisation. Real sources contain tangled fields and Faraday rotation within the source, so polarisation from different regions partially cancels.
>
>
> ### Question 18-13
> Explain how Faraday rotation measures magnetic fields. [4]
>
> > [!mine]- Model answer
> > In a magnetised plasma, the two circular polarisations travel at slightly different speeds, so a linearly polarised wave's plane rotates by $\text{RM}\,\lambda^2$. Measuring the angle at several wavelengths gives RM $\propto \int n_eB_\parallel\,dl$. Dividing by the dispersion measure $\int n_e\,dl$ (e.g. from a pulsar) gives the mean field along the path.
>
>
> ### Question 18-14
> Explain why compact radio sources cannot have brightness temperatures much above $10^{12}$ K unless they are beamed. [4]
>
> > [!mine]- Model answer
> > At higher brightness temperatures the radiation energy density in the source becomes so large that electrons lose more energy by inverse Compton scattering of their own synchrotron photons than by synchrotron emission. They cool catastrophically, so the brightness temperature is self-limiting. Higher apparent values require relativistic Doppler boosting.
>
>
> ### Question 18-15
> Explain the minimum-energy argument for radio sources. [4]
>
> > [!mine]- Model answer
> > The synchrotron luminosity depends on the product of electron number and $B^{(p+1)/2}$, so it can be produced by many electrons in a weak field or few in a strong field. The particle energy falls and field energy rises with $B$, so the total has a minimum close to equipartition. This gives the least energy the source must contain.
>
>
> ### Question 18-16
> Explain why inverse Compton and synchrotron losses have the same form. [4]
>
> > [!mine]- Model answer
> > In the electron's rest frame, both processes are scattering of an electromagnetic field: a static magnetic field appears as a strong electromagnetic wave, while the radiation field is a bath of photons. In both cases the loss rate is $\tfrac43\sigma_Tc\gamma^2$ times the energy density of the field, so their ratio is $u_\text{rad}/u_\text{mag}$.
>
>
> ### Question 18-17
> Explain why a scattered photon gains about $\gamma^2$ in energy in inverse Compton scattering. [4]
>
> > [!mine]- Model answer
> > Transforming into the electron's frame boosts the photon's energy by about $\gamma$. In that frame the electron scatters it with little change in energy (Thomson scattering). Transforming back to the lab frame gives a second factor of $\gamma$, so the photon ends with about $\gamma^2$ times its original energy.
>
>
> ### Question 18-18
> Explain how the Sunyaev–Zeldovich effect produces a decrement in the CMB at low frequencies. [4]
>
> > [!mine]- Model answer
> > Hot electrons in cluster gas scatter a small fraction ($\sim y$) of CMB photons, increasing their energies. The number of photons is conserved, so photons are moved from low to high frequencies. At frequencies below 218 GHz the CMB intensity falls, by $\Delta T/T = -2y$, and above that there is an excess.
>
>
> ### Question 18-19
> Explain how ground-based telescopes detect TeV gamma rays. [4]
>
> > [!mine]- Model answer
> > A TeV gamma ray entering the atmosphere makes an electron–positron pair, starting an electromagnetic shower. The shower particles travel faster than light does in air and emit a brief cone of Cherenkov light, which reaches the ground over a pool about 100 m across, where large mirrors and fast cameras detect it.
>
>
> ### Question 18-20
> Explain why synchrotron radiation is beamed. [4]
>
> > [!mine]- Model answer
> > A charge moving close to the speed of light emits most of its radiation into a narrow cone of half-angle about $1/\gamma$ along its velocity. An observer sees a brief pulse each time the cone sweeps past, producing radiation at high harmonics of the gyrofrequency.
>
>
> ### Question 18-21
> Explain why synchrotron spectra are power laws. [4]
>
> > [!mine]- Model answer
> > Each electron radiates mainly near a characteristic frequency proportional to $\gamma^2B$. If the electrons have a power-law energy distribution, summing their contributions gives a power-law spectrum whose index depends on the electron index.
>
>
> ### Question 18-22
> Explain why inverse Compton scattering can turn radio or microwave photons into X-rays. [4]
>
> > [!mine]- Model answer
> > In the electron's frame the photon arrives with energy boosted by about $\gamma$, scatters, and is boosted again by about $\gamma$ when transformed back. The photon gains energy by roughly $\gamma^2$, so electrons with $\gamma \sim 10^3$–$10^4$ raise microwave photons to X-ray or gamma-ray energies.
>
>
> ### Question 18-23
> Explain how the minimum-energy argument estimates magnetic fields in radio sources. [4]
>
> > [!mine]- Model answer
> > The synchrotron luminosity depends on both electron energy and field strength. For a given luminosity, total energy in particles plus field has a minimum when the two are roughly equal, giving an estimate of the field and the least energy the source must contain.
>
>
> ### Question 18-24
> Explain how the Sunyaev–Zeldovich effect reveals galaxy clusters. [4]
>
> > [!mine]- Model answer
> > Hot electrons in cluster gas inverse-Compton scatter CMB photons to slightly higher energies. The CMB looks fainter at low frequencies and brighter at high ones in the cluster's direction, and the size of the effect does not fade with redshift, so it finds distant clusters.
>
>
> ### Question 18-25
> Explain why synchrotron sources become self-absorbed at low frequencies. [4]
>
> > [!mine]- Model answer
> > The relativistic electrons that emit synchrotron radiation can also absorb it, and absorption grows towards low frequencies. Below a turnover frequency the source is optically thick and its spectrum rises as $\nu^{5/2}$ rather than falling.
>
>
> ### Question 18-26
> True or false? A magnetic field does work on a moving charge. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** The force is perpendicular to the velocity.
>
>
> ### Question 18-27
> True or false? Non-relativistic gyrating electrons emit at the gyrofrequency. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Cyclotron radiation.
>
>
> ### Question 18-28
> True or false? Synchrotron power scales as $B^2\gamma^2$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Pitch-averaged loss.
>
>
> ### Question 18-29
> True or false? High-energy electrons live longer than low-energy ones. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Lifetime $\propto 1/\gamma$.
>
>
> ### Question 18-30
> True or false? Synchrotron spectra of power-law electrons are power laws. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\alpha = (p-1)/2$.
>
>
> ### Question 18-31
> True or false? Synchrotron radiation is unpolarised. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Up to about 70% linearly polarised.
>
>
> ### Question 18-32
> True or false? Faraday rotation is larger at longer wavelengths. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\propto\lambda^2$.
>
>
> ### Question 18-33
> True or false? A self-absorbed synchrotron source has a $\nu^2$ spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It has $\nu^{5/2}$.
>
>
> ### Question 18-34
> True or false? Brightness temperatures above $10^{12}$ K suggest relativistic beaming. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Inverse Compton limit.
>
>
> ### Question 18-35
> True or false? Minimum energy occurs near equipartition. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Particles ≈ field.
>
>
> ### Question 18-36
> True or false? The Thomson cross-section depends on frequency. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is frequency-independent.
>
>
> ### Question 18-37
> True or false? Compton scattering lengthens the photon's wavelength. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Photon recoils.
>
>
> ### Question 18-38
> True or false? Inverse Compton scattering boosts photon energy by about $\gamma^2$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Two Lorentz transformations.
>
>
> ### Question 18-39
> True or false? Inverse Compton and synchrotron losses have different dependences on $\gamma$. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Both scale as $\gamma^2$.
>
>
> ### Question 18-40
> True or false? The CMB energy density rises with redshift. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\propto(1+z)^4$.
>
>
> ### Question 18-41
> True or false? The SZ effect fades with redshift like surface brightness. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is independent of redshift.
>
>
> ### Question 18-42
> True or false? Cherenkov light is emitted by particles faster than $c$ in vacuum. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Faster than light in the medium.
>
>
> ### Question 18-43
> True or false? The 511 keV line comes from positron annihilation. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $m_ec^2$.
>
>
> ### Question 18-44
> True or false? TeV gamma rays can be absorbed by background starlight photons. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Photon–photon pair production.
>
>
> ### Question 18-45
> True or false? Neutral pions decay into two gamma rays. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Each 67.5 MeV in rest frame.
>
>
> ### Question 18-46
> True or false? Synchrotron radiation is thermal radiation. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It comes from non-thermal relativistic electrons.
>
>
> ### Question 18-47
> True or false? The Crab Nebula shines by synchrotron radiation. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** From radio to gamma rays.
>
>
> ### Question 18-48
> True or false? Thomson scattering changes the photon's energy significantly. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Energy is nearly unchanged at low energy.
>
>
> ### Question 18-49
> True or false? Higher-energy electrons radiate synchrotron at higher frequencies. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\nu \propto \gamma^2B$.
>
>
> ### Question 18-50
> True or false? Inverse Compton losses rise with the radiation energy density. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Power ∝ $\gamma^2U_{rad}$.
>
>
> ### Question 18-51
> True or false? Faraday rotation angle increases with wavelength squared. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\Delta\theta = RM\,\lambda^2$.
>
>
> ### Question 18-52
> True or false? Synchrotron cooling is slower for more energetic electrons. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Faster, as $1/\gamma$.
>
>
> ### Question 18-53
> True or false? Compton scattering transfers energy from photons to electrons. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** When photons are energetic.
>
>
> ### Question 18-54
> True or false? Pair production needs photons above about 1 MeV. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Twice $m_ec^2$.
>
>
> ### Question 18-55
> True or false? Synchrotron radiation is used to map magnetic fields in galaxies. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Through polarisation.
>
>
> ### Question 18-56
> Find the gyrofrequency of a non-relativistic electron in a 1.00 × 10⁻⁴ T field. [1]
>
> > [!mine]- Worked answer
> > $\nu_g = eB/2\pi m_e$
> > $= 1.60\times10^{-19}\times1.00\times10^{-4}/(2\pi\times9.11\times10^{-31})$
> > $\nu_g = 2.80\times10^{6}$ Hz
> > **Answer: 2.80 × 10⁶ Hz**
>
>
> ### Question 18-57
> Find the synchrotron power of an electron with Lorentz factor 7.10 × 10⁴ in a field of 5.40 × 10⁻⁹ T (pitch-angle averaged). [1]
>
> > [!mine]- Worked answer
> > $-dE/dt = 1.06\times10^{-14}B^2\gamma^2$ W
> > $= 1.06\times10^{-14}\times(5.40\times10^{-9})^2\times(7.10\times10^{4})^2$
> > $= 1.56\times10^{-21}$ W
> > **Answer: 1.56 × 10⁻²¹ W**
>
>
> ### Question 18-58
> Estimate the synchrotron lifetime of an electron with $\gamma = 4.50\times10^{4}$ in a 5.60 × 10⁻⁹ T field. [2]
>
> > [!mine]- Worked answer
> > $\tau = \gamma m_ec^2/(1.06\times10^{-14}B^2\gamma^2) \approx 7.7/(B^2\gamma)$ s
> > $\tau = 7.7/((5.60\times10^{-9})^2\times4.50\times10^{4}) = 5.46\times10^{12}$ s
> > $\tau = 1.73\times10^{5}$ yr
> > **Answer: 1.73 × 10⁵ yr**
>
>
> ### Question 18-59
> What Lorentz factor must electrons have to radiate synchrotron emission at 5.00 × 10¹⁴ Hz in a 2.10 × 10⁻⁸ T field? [2]
>
> > [!mine]- Worked answer
> > $\nu_c = 4.2\times10^{10}\gamma^2B$
> > $\gamma^2 = 5.00\times10^{14}/(4.2\times10^{10}\times2.10\times10^{-8}) = 5.67\times10^{11}$
> > $\gamma = 7.53\times10^{5}$
> > **Answer: 7.53 × 10⁵**
>
>
> ### Question 18-60
> A radio source has spectral index α = 0.5 ($S_\nu \propto \nu^{-\alpha}$). What is the power-law index $p$ of its electron energy spectrum? [1]
>
> > [!mine]- Worked answer
> > $\alpha = (p-1)/2$
> > $p = 2\alpha + 1 = 2\times0.5 + 1$
> > $p = 2.0$
> > **Answer: 2.0**
>
>
> ### Question 18-61
> Electrons with $\gamma = 3000$ inverse-Compton scatter CMB photons of energy 6.30 × 10⁻⁴ eV. Find the mean energy of the scattered photons. [2]
>
> > [!mine]- Worked answer
> > $\langle\varepsilon_1\rangle = \tfrac43\gamma^2\varepsilon_0$
> > $= \tfrac43\times(3000)^2\times6.30\times10^{-4}$
> > $= 7560$ eV
> > **Answer: 7560 eV**
>
>
> ### Question 18-62
> An X-ray photon is Compton-scattered by a free electron through 90°. Find the increase in its wavelength. [2]
>
> > [!mine]- Worked answer
> > $\Delta\lambda = (h/m_ec)(1 - \cos\theta)$
> > $= 2.43\times10^{-12}(1 - \cos90^\circ)$
> > $\Delta\lambda = 2.43\times10^{-12}$ m
> > **Answer: 2.43 × 10⁻¹² m**
>
>
> ### Question 18-63
> Electrons sit in a 9.30 × 10⁻⁹ T field and the CMB ($u_\text{rad} = 4.2\times10^{-14}$ J m⁻³). Find the ratio of inverse Compton to synchrotron losses. [2]
>
> > [!mine]- Worked answer
> > $P_\text{IC}/P_\text{sync} = u_\text{rad}/u_\text{mag}$
> > $u_\text{mag} = B^2/2\mu_0 = 3.44\times10^{-11}$ J m⁻³
> > ratio $= 4.2\times10^{-14}/3.44\times10^{-11} = 1.22\times10^{-3}$
> > **Answer: 1.22 × 10⁻³**
>
>
> ### Question 18-64
> A radio source has rotation measure 340 rad m⁻². By how many degrees is its plane of polarisation rotated at λ = 0.06 m? [2]
>
> > [!mine]- Worked answer
> > $\Delta\chi = \text{RM}\,\lambda^2$
> > $= 340\times0.06^2 = 1.22$ rad
> > $= 70.1$°
> > **Answer: 70.1 °**
>
>
> ### Question 18-65
> Find the gyrofrequency of a non-relativistic electron in a 1.00 × 10⁸ T field. [1]
>
> > [!mine]- Worked answer
> > $\nu_g = eB/2\pi m_e$
> > $= 1.60\times10^{-19}\times1.00\times10^{8}/(2\pi\times9.11\times10^{-31})$
> > $\nu_g = 2.80\times10^{18}$ Hz
> > **Answer: 2.80 × 10¹⁸ Hz**
>
>
> ### Question 18-66
> Find the synchrotron power of an electron with Lorentz factor 2.50 × 10⁵ in a field of 5.60 × 10⁻⁸ T (pitch-angle averaged). [1]
>
> > [!mine]- Worked answer
> > $-dE/dt = 1.06\times10^{-14}B^2\gamma^2$ W
> > $= 1.06\times10^{-14}\times(5.60\times10^{-8})^2\times(2.50\times10^{5})^2$
> > $= 2.08\times10^{-18}$ W
> > **Answer: 2.08 × 10⁻¹⁸ W**
>
>
> ### Question 18-67
> Estimate the synchrotron lifetime of an electron with $\gamma = 9.40\times10^{4}$ in a 8.10 × 10⁻¹⁰ T field. [2]
>
> > [!mine]- Worked answer
> > $\tau = \gamma m_ec^2/(1.06\times10^{-14}B^2\gamma^2) \approx 7.7/(B^2\gamma)$ s
> > $\tau = 7.7/((8.10\times10^{-10})^2\times9.40\times10^{4}) = 1.25\times10^{14}$ s
> > $\tau = 3.96\times10^{6}$ yr
> > **Answer: 3.96 × 10⁶ yr**
>
>
> ### Question 18-68
> What Lorentz factor must electrons have to radiate synchrotron emission at 2.40 × 10¹⁷ Hz in a 8.20 × 10⁻⁸ T field? [2]
>
> > [!mine]- Worked answer
> > $\nu_c = 4.2\times10^{10}\gamma^2B$
> > $\gamma^2 = 2.40\times10^{17}/(4.2\times10^{10}\times8.20\times10^{-8}) = 6.97\times10^{13}$
> > $\gamma = 8.35\times10^{6}$
> > **Answer: 8.35 × 10⁶**
>
>
> ### Question 18-69
> A radio source has spectral index α = 0.75 ($S_\nu \propto \nu^{-\alpha}$). What is the power-law index $p$ of its electron energy spectrum? [1]
>
> > [!mine]- Worked answer
> > $\alpha = (p-1)/2$
> > $p = 2\alpha + 1 = 2\times0.75 + 1$
> > $p = 2.5$
> > **Answer: 2.5**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
