---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "source"
tags: ["oc/ch18", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> **Source** [[18 Simple Notes|Simple]] [[18 Derivations|Derivations]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Source Notes|◀ 17]] [[19 Source Notes|19 ▶]]

# 18 · Synchrotron Radiation and Compton Scattering

> [!lede]
> The full notes for chapter 18, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 18, strip: true})
```

> [!hero] Chapter 18 · Source Notes
> Written for this site in plain words from Longair chapters 8 and 9, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 18})
```

## Contents
[[#18.1 Motion in a magnetic field|18.1]] · [[#18.2 Synchrotron power|18.2]] · [[#18.3 The synchrotron spectrum|18.3]] · [[#18.4 Polarisation and Faraday rotation|18.4]] · [[#18.5 Self-absorption and the minimum-energy argument|18.5]] · [[#18.6 Thomson and Compton scattering|18.6]] · [[#18.7 Inverse Compton scattering|18.7]] · [[#18.8 Comptonisation and the Sunyaev–Zeldovich effect|18.8]] · [[#18.9 Other high-energy photon processes|18.9]]

## 18.1 Motion in a magnetic field

> [!sec]- Read 18.1
> - A charge moving in a uniform magnetic field $B$ feels the force $q\vec v\times\vec B$, which is always perpendicular to its velocity, so its speed (and $\gamma$) stays constant. It moves on a **helix** at **pitch angle** $\alpha$ to the field.
> - It circles at the **gyrofrequency** $\nu_g = qB/2\pi\gamma m$. For a non-relativistic electron $\nu_g = eB/2\pi m_e = 28$ GHz per tesla, i.e. 2.8 MHz for $B = 10^{-4}$ T (1 gauss).
> - Non-relativistic electrons emit **cyclotron radiation** at exactly $\nu_g$, a single line. Cyclotron lines in the X-ray spectra of accreting neutron stars give $B \sim 10^8$ T.
> - The **gyroradius** is $r_g = p_\perp/qB$; relativistic particles have much larger gyroradii.


## 18.2 Synchrotron power

> [!sec]- Read 18.2
> - For an ultra-relativistic electron the acceleration perpendicular to $v$ is enormous and the Larmor power is boosted by $\gamma^4$ in the lab frame.
> - The energy-loss rate for an electron with pitch angle $\alpha$ is $-dE/dt = 2\sigma_Tc\,u_\text{mag}\gamma^2\sin^2\alpha$ (for $v \approx c$), where $\sigma_T = 6.65\times10^{-29}$ m² is the **Thomson cross-section** and $u_\text{mag} = B^2/2\mu_0$ is the magnetic energy density.
> - Averaged over an isotropic distribution of pitch angles ($\langle\sin^2\alpha\rangle = 2/3$):
>   $-\dfrac{dE}{dt} = \dfrac43\sigma_Tc\,u_\text{mag}\gamma^2 = 1.06\times10^{-14}B^2\gamma^2$ W ($B$ in tesla).
> - The **synchrotron lifetime** $\tau = E/(dE/dt) \approx 7.7/(B^2\gamma)$ s. In a 1 nT (10 μG) field an electron with $\gamma = 10^4$ lasts about $2\times10^7$ years. More energetic electrons die faster, so radio sources that are not resupplied age from the top of the spectrum down (**spectral ageing**).


## 18.3 The synchrotron spectrum

> [!sec]- Read 18.3
> - Beaming confines the radiation to a cone of half-angle $1/\gamma$, so the observer sees a brief flash once per orbit. Its duration is shortened by a further factor $\gamma^2$ (the electron nearly keeps up with its own radiation), so the spectrum extends up to about $\gamma^3$ times the relativistic gyrofrequency, i.e. $\gamma^2$ times $\nu_g$.
> - The **critical frequency** is
>   $\nu_c = \tfrac32\gamma^2\nu_g\sin\alpha = 4.2\times10^{10}\gamma^2B\sin\alpha$ Hz.
>   The single-electron spectrum rises as $\nu^{1/3}$, peaks at $0.29\nu_c$ and falls exponentially above $\nu_c$.
> - To radiate at 1 GHz in a 1 nT field an electron needs $\gamma \approx 5000$ (energy about 2.5 GeV). X-ray synchrotron needs $\gamma \sim 10^8$ in similar fields, with lifetimes of only years.
> - **Power-law spectrum**: cosmic-ray electrons have $N(E)\,dE = \kappa E^{-p}dE$. Each electron radiates mostly near $\nu \propto E^2$, so the emission is
>   $J_\nu \propto \kappa B^{(p+1)/2}\nu^{-(p-1)/2}$.
>   The **spectral index** is $\alpha = (p-1)/2$ (with $S_\nu \propto \nu^{-\alpha}$). Typical radio sources have $\alpha \approx 0.75$, so $p \approx 2.5$, similar to cosmic rays at Earth.
> - Ageing steepens the spectrum by 0.5 above a **break frequency** that falls with time; the break gives the source age.


## 18.4 Polarisation and Faraday rotation

> [!sec]- Read 18.4
> - Synchrotron radiation is **linearly polarised**, with $E$ perpendicular to the projected magnetic field. For a power law in a uniform field the fractional polarisation is $(p+1)/(p+7/3)$, about 70% for $p = 2.5$. Observed values are lower because fields are tangled.
> - The plane of polarisation rotates when the wave passes through magnetised plasma (**Faraday rotation**): $\Delta\chi = \text{RM}\,\lambda^2$, with **rotation measure** $\text{RM} = 2.6\times10^{-13}\int n_eB_\parallel\,dl$ rad m⁻² (SI units). Measuring $\chi$ at several wavelengths gives $\text{RM}$, and combined with the dispersion measure of a pulsar (Chapter 16), the mean field along the line of sight. The Galactic field is about 0.2–0.6 nT.


## 18.5 Self-absorption and the minimum-energy argument

> [!sec]- Read 18.5
> - At low frequencies a synchrotron source can absorb its own radiation (**synchrotron self-absorption**). The optically thick spectrum is $I_\nu \propto \nu^{5/2}B^{-1/2}$, not $\nu^2$, because the electrons radiating at each frequency have a "temperature" that rises with frequency. Compact sources show a turnover; its frequency and flux give $B$ and the angular size.
> - The **brightness temperature** $T_b = c^2I_\nu/2k\nu^2$ of a self-absorbed source cannot exceed the electron energy $\sim\gamma m_ec^2/k$, and the inverse Compton catastrophe caps it near $10^{12}$ K. Higher values imply relativistic beaming.
> - **Minimum energy**: the luminosity fixes only the product $\kappa B^{(p+1)/2}$. The total energy in particles plus field, $W = W_\text{particles} + VB^2/2\mu_0$, has a minimum when the two are roughly equal (**equipartition**), with $B_\text{min} \propto (L/V)^{2/7}$. Giant radio lobes need $10^{52}$–$10^{54}$ J, showing the enormous energy output of active galaxies.


## 18.6 Thomson and Compton scattering

> [!sec]- Read 18.6
> - An electron in an electromagnetic wave oscillates and re-radiates: **Thomson scattering**, cross-section $\sigma_T = 8\pi r_e^2/3 = 6.65\times10^{-29}$ m², where $r_e = e^2/4\pi\varepsilon_0m_ec^2 = 2.82\times10^{-15}$ m is the classical electron radius. It is independent of frequency.
> - At high photon energies the photon recoils off the electron: **Compton scattering**, $\Delta\lambda = (h/m_ec)(1 - \cos\theta)$, with Compton wavelength $h/m_ec = 2.43\times10^{-12}$ m. The cross-section falls below $\sigma_T$ when $h\nu \gtrsim m_ec^2$ (**Klein–Nishina** regime).
> - Thomson scattering by free electrons supplies the opacity in hot stars and sets the Eddington limit (Chapter 19). The Sun's interior photons random-walk because of it.


## 18.7 Inverse Compton scattering

> [!sec]- Read 18.7
> - When a relativistic electron scatters a low-energy photon, the photon gains energy: **inverse Compton scattering**. In the electron's frame the photon has energy $\gamma\varepsilon$; after scattering and transforming back, it has about $\gamma^2\varepsilon$. The average boost is $\tfrac43\gamma^2$ and the maximum $4\gamma^2$.
> - The electron's energy-loss rate is
>   $-\dfrac{dE}{dt} = \dfrac43\sigma_Tc\,u_\text{rad}\gamma^2$,
>   identical in form to synchrotron losses with $u_\text{mag}$ replaced by the radiation energy density $u_\text{rad}$. So
>   $\dfrac{P_\text{IC}}{P_\text{sync}} = \dfrac{u_\text{rad}}{u_\text{mag}}$.
> - The cosmic microwave background has $u_\text{rad} = aT^4 = 4.2\times10^{-14}$ J m⁻³ (more at high redshift, $\propto(1+z)^4$), equal to the magnetic energy density of a 0.32 nT (3.2 μG) field. Electrons with $\gamma \sim 1000$ scatter CMB photons (about $6\times10^{-4}$ eV) into soft X-rays.
> - A power law of electrons gives an inverse Compton spectrum with the same index $\alpha = (p-1)/2$ as its synchrotron spectrum.
> - **Synchrotron self-Compton (SSC)**: in a compact source the electrons scatter their own synchrotron photons. If $T_b$ exceeds about $10^{12}$ K, the scattered power exceeds the synchrotron power and the electrons cool catastrophically (**inverse Compton catastrophe**).


## 18.8 Comptonisation and the Sunyaev–Zeldovich effect

> [!sec]- Read 18.8
> - In a hot plasma, photons repeatedly scatter off thermal electrons, gaining a fractional energy about $4kT_e/m_ec^2$ per scattering. The **Compton $y$ parameter** $y = \int(kT_e/m_ec^2)\,n_e\sigma_T\,dl$ measures the total effect.
> - Hot gas in galaxy clusters scatters CMB photons to higher energies: the **Sunyaev–Zeldovich (SZ) effect**. At low frequencies the CMB intensity falls by $\Delta T/T = -2y$ (typically $y \sim 10^{-4}$, a decrement of about 0.5 mK); above 218 GHz there is an excess. The effect does not dim with redshift, so SZ surveys find distant clusters.


## 18.9 Other high-energy photon processes

> [!sec]- Read 18.9
> - **Cherenkov radiation**: a particle moving faster than light does in a medium ($v > c/n$) emits a cone of blue light at $\cos\theta = 1/n\beta$. Air showers from TeV gamma rays produce Cherenkov flashes detected by ground-based gamma-ray telescopes.
> - **Pair production**: a photon can create an electron–positron pair near a nucleus if $h\nu > 2m_ec^2 = 1.02$ MeV, or by colliding with another photon if $\varepsilon_1\varepsilon_2(1 - \cos\theta) \geq 2(m_ec^2)^2$. TeV gamma rays from distant galaxies are absorbed by the extragalactic background light.
> - **Annihilation**: positrons annihilate with electrons, producing the 511 keV line, seen from the Galactic centre.
> - **Pion decay**: cosmic-ray protons colliding with gas make neutral pions, which decay into two gamma rays ($\pi^0 \to 2\gamma$), each 67.5 MeV in the pion's rest frame. This produces the diffuse gamma-ray glow of the Galactic plane.

## Key Terms

[[18 Definitions#Pitch angle|pitch angle]], [[18 Definitions#Gyrofrequency|gyrofrequency]], [[18 Definitions#Gyroradius|gyroradius]], [[18 Definitions#Cyclotron radiation|cyclotron radiation]], [[18 Definitions#Synchrotron radiation|synchrotron radiation]], [[18 Definitions#Magnetic energy density|magnetic energy density]], [[18 Definitions#Synchrotron lifetime|synchrotron lifetime]], [[18 Definitions#Spectral ageing|spectral ageing]], [[18 Definitions#Critical frequency|critical frequency]], [[18 Definitions#Power-law electron spectrum|power-law electron spectrum]], [[18 Definitions#Spectral index|spectral index]], [[18 Definitions#Break frequency|break frequency]], [[18 Definitions#Linear polarisation|linear polarisation]], [[18 Definitions#Faraday rotation|faraday rotation]], [[18 Definitions#Rotation measure|rotation measure]], [[18 Definitions#Synchrotron self-absorption|synchrotron self-absorption]], [[18 Definitions#Brightness temperature|brightness temperature]], [[18 Definitions#Equipartition|equipartition]], [[18 Definitions#Minimum energy|minimum energy]], [[18 Definitions#Thomson scattering|thomson scattering]], [[18 Definitions#Thomson cross-section|thomson cross-section]], [[18 Definitions#Classical electron radius|classical electron radius]], [[18 Definitions#Compton scattering|compton scattering]], [[18 Definitions#Klein–Nishina regime|klein–nishina regime]], [[18 Definitions#Inverse Compton scattering|inverse compton scattering]], [[18 Definitions#Synchrotron self-Compton|synchrotron self-compton]], [[18 Definitions#Inverse Compton catastrophe|inverse compton catastrophe]], [[18 Definitions#Compton y parameter|compton y parameter]], [[18 Definitions#Sunyaev–Zeldovich effect|sunyaev–zeldovich effect]], [[18 Definitions#Cherenkov radiation|cherenkov radiation]], [[18 Definitions#Pair production|pair production]], [[18 Definitions#Pion decay|pion decay]]

## Summary

Relativistic electrons spiralling in magnetic fields emit synchrotron radiation, losing energy at $1.06\times10^{-14}B^2\gamma^2$ W and radiating near $\nu_c \approx 4.2\times10^{10}\gamma^2B$ Hz, so a power law of electrons ($N \propto E^{-p}$) gives a power-law spectrum with index $\alpha = (p-1)/2$; the same electrons boost low-energy photons by about $\gamma^2$ through inverse Compton scattering, with power ratio $u_\text{rad}/u_\text{mag}$.

---
Worked problems are in [[18 Practice Questions]] and the chapter paper is [[18 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 18})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
