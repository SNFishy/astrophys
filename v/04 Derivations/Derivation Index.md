---
cssclasses: ["oc-wide", "oc-site"]
tags: ["oc/derivations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Derivation Index"]]})
```

> [!subnav]
> [[Chapters|Overview]] [[All Definitions|Definitions]] [[All Equations|Equations]] **Derivations**

# Derivation Index

> [!lede]
> All 73 derivations, chapter by chapter. Practise them in [[Build the Derivation]].

## Chapter 1 · Scales, Units and the Forces of Nature
- [[01 Derivations#Defining the parsec|Defining the parsec]] → $1\,\text{pc} = 206\,265\,\text{AU} = 3.09\times10^{16}\,\text{m}$
- [[01 Derivations#Electric versus gravitational force between protons|Electric versus gravitational force between protons]] → $F_e/F_g \approx 10^{36}$
- [[01 Derivations#Radius–mass law for constant density|Radius–mass law for constant density]] → $R \propto M^{1/3}$

## Chapter 2 · Mapping the Sky: Positions, Distances and Brightness
- [[02 Derivations#Distance modulus from the inverse-square law|Distance modulus from the inverse-square law]] → $m - M = 5\log_{10}(d/10\,\text{pc})$
- [[02 Derivations#The 4.74 factor in transverse velocity|The 4.74 factor in transverse velocity]] → $v_t = 4.74\,\mu\,d$
- [[02 Derivations#Magnitude step from Pogson's definition|Magnitude step from Pogson's definition]] → $m_1 - m_2 = -2.5\log_{10}(F_1/F_2)$

## Chapter 3 · Gravity, Orbits and Kepler's Laws
- [[03 Derivations#Kepler's third law for a circular orbit|Kepler's third law for a circular orbit]] → $P^2 = \dfrac{4\pi^2a^3}{GM}$
- [[03 Derivations#Equal areas from angular momentum|Equal areas from angular momentum]] → $\dfrac{dA}{dt} = \dfrac{L}{2m} = \text{constant}$
- [[03 Derivations#Energy of a circular orbit|Energy of a circular orbit]] → $E = -\dfrac{GMm}{2a}$
- [[03 Derivations#Escape speed|Escape speed]] → $v_\text{esc} = \sqrt{\dfrac{2GM}{r}}$

## Chapter 4 · Tides, Black Holes and Gravitational Waves
- [[04 Derivations#Tidal force between two halves of a moon|Tidal force between two halves of a moon]] → $\Delta F = \dfrac{2GMm\,\Delta r}{r^3}$
- [[04 Derivations#Schwarzschild radius from escape speed|Schwarzschild radius from escape speed]] → $R_S = \dfrac{2GM}{c^2}$
- [[04 Derivations#Mass of a black-hole binary from its chirp|Mass of a black-hole binary from its chirp]] → $M \approx \dfrac{c^3P}{\sqrt{128}\,\pi G}$

## Chapter 5 · Light, Photons and Thermal Radiation
- [[05 Derivations#Pressure of an ideal gas (one-dimensional model)|Pressure of an ideal gas (one-dimensional model)]] → $P = nkT$
- [[05 Derivations#Luminosity of a spherical blackbody|Luminosity of a spherical blackbody]] → $L = 4\pi R^2\sigma T^4$
- [[05 Derivations#Photon escape time by random walk|Photon escape time by random walk]] → $t \approx \dfrac{R^2}{\ell c}$

## Chapter 6 · Planets of the Solar System
- [[06 Derivations#Equilibrium temperature of a planet|Equilibrium temperature of a planet]] → $T_\text{eq} = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$
- [[06 Derivations#Single-layer greenhouse|Single-layer greenhouse]] → $T_s = 2^{1/4}T_\text{eq}$
- [[06 Derivations#Minimum molecular mass a planet retains|Minimum molecular mass a planet retains]] → $\dfrac{m}{m_p} > 100\dfrac{kTR}{GMm_p}$

## Chapter 7 · Planets Around Other Stars
- [[07 Derivations#Radial velocity amplitude|Radial velocity amplitude]] → $K = \left(\dfrac{2\pi G}{P}\right)^{1/3}\dfrac{m_p\sin I}{m_\star^{2/3}}$
- [[07 Derivations#Transit probability|Transit probability]] → $p = R_\star/a$
- [[07 Derivations#Maximum transit duration|Maximum transit duration]] → $t_\text{max} \approx 13\text{ h}\,(P/1\text{ yr})^{1/3}(\rho_\star/\rho_\odot)^{-1/3}$

## Chapter 8 · Optical Telescopes and Detectors
- [[08 Derivations#Signal-to-noise from Poisson statistics|Signal-to-noise from Poisson statistics]] → $\dfrac{S}{N} = \dfrac{N}{\sqrt{N + N_\text{sky}}}$
- [[08 Derivations#Plate scale of a telescope|Plate scale of a telescope]] → $I = 206\,265''/f_o$
- [[08 Derivations#Velocity precision from resolving power|Velocity precision from resolving power]] → $\Delta v \approx c/R$

## Chapter 9 · Telescopes Across the Spectrum
- [[09 Derivations#Optimal pinhole size|Optimal pinhole size]] → $D \sim \sqrt{\lambda F}$
- [[09 Derivations#Two-element interferometer response|Two-element interferometer response]] → $\theta \sim \lambda/B$
- [[09 Derivations#Matching waveband to temperature|Matching waveband to temperature]] → $\lambda_\text{max}T \approx 3\times10^6$ nm K

## Chapter 10 · The Message in a Spectrum
- [[10 Derivations#Wavelength of Hα from the energy levels|Wavelength of Hα from the energy levels]] → $\lambda = 656$ nm
- [[10 Derivations#Rydberg formula from the energy levels|Rydberg formula from the energy levels]] → $\dfrac1\lambda = R_H\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$
- [[10 Derivations#Thermal line broadening|Thermal line broadening]] → $\dfrac{\Delta\lambda}{\lambda} \approx \dfrac1c\sqrt{\dfrac{2kT}{m}}$

## Chapter 11 · The Properties of Stars
- [[11 Derivations#Reducing the two-body problem|Reducing the two-body problem]] → $\ddot{\vec r} = -\dfrac{G(m_1 + m_2)}{r^2}\hat r$
- [[11 Derivations#Individual orbits and the mass ratio|Individual orbits and the mass ratio]] → $\dfrac{m_1}{m_2} = \dfrac{a_2}{a_1} = \dfrac{v_2}{v_1}$
- [[11 Derivations#Mass function|Mass function]] → $\dfrac{m_2^3\sin^3 i}{(m_1 + m_2)^2} = \dfrac{Pv_1^3}{2\pi G}$

## Chapter 12 · Why Stars Shine
- [[12 Derivations#Energy available from hydrogen fusion|Energy available from hydrogen fusion]] → Only about 4% of the Sun's mass is needed.
- [[12 Derivations#Tunnelling energy estimate|Tunnelling energy estimate]] → $E \gtrsim 2m_p\left(\dfrac{\eta e^2}{h}\right)^2 \approx 2.5$ keV
- [[12 Derivations#Kelvin–Helmholtz timescale|Kelvin–Helmholtz timescale]] → $t_\text{KH} \approx 3\times10^7$ yr

## Chapter 13 · Simple Models of Stars
- [[13 Derivations#Estimating the free-fall time|Estimating the free-fall time]] → $t_\text{ff} = \dfrac\pi2\sqrt{\dfrac{R^3}{2GM}}$
- [[13 Derivations#Central temperature from hydrostatic balance|Central temperature from hydrostatic balance]] → $T_c \approx \dfrac{GM\bar m}{kR}$
- [[13 Derivations#Mass–luminosity relation from diffusion|Mass–luminosity relation from diffusion]] → $L \propto M^3$

## Chapter 14 · White Dwarfs and Degeneracy
- [[14 Derivations#Degeneracy pressure (non-relativistic)|Degeneracy pressure (non-relativistic)]] → $P_\text{deg} \sim \dfrac{\hbar^2n^{5/3}}{m}$
- [[14 Derivations#White dwarf mass–radius relation|White dwarf mass–radius relation]] → $R \propto M^{-1/3}$
- [[14 Derivations#The Chandrasekhar mass|The Chandrasekhar mass]] → $M_\text{Ch} \sim \left(\dfrac{\hbar c}{G}\right)^{3/2}\dfrac{1}{m_p^2} \approx 1.8\,M_\odot$ (exact 1.4 $M_\odot$)

## Chapter 15 · When Stars Grow Old
- [[15 Derivations#Core track during contraction|Core track during contraction]] → $\rho_c \propto T_c^3/M^2$
- [[15 Derivations#Degeneracy boundary|Degeneracy boundary]] → Boundary slopes 3/2 (non-relativistic) and 3 (relativistic)
- [[15 Derivations#Cluster age from the turn-off|Cluster age from the turn-off]] → $t_\text{cluster} \approx 10\text{ Gyr}\,(M_\text{TO}/M_\odot)^{-2.5}$

## Chapter 16 · Supernovae, Neutron Stars and Pulsars
- [[16 Derivations#Spin-up during collapse|Spin-up during collapse]] → $P_f = P_i\left(\dfrac{R_f}{R_i}\right)^2$
- [[16 Derivations#Pulsar spin-down power|Pulsar spin-down power]] → $\dot E = \dfrac{4\pi^2I\dot P}{P^3}$
- [[16 Derivations#Characteristic age|Characteristic age]] → $\tau = \dfrac{P}{2\dot P}$

## Chapter 17 · Radiation from Accelerated Charges
- [[17 Derivations#Larmor's formula|Larmor's formula]] → $P = \dfrac{q^2a^2}{6\pi\varepsilon_0c^3}$
- [[17 Derivations#Ionisation loss rate|Ionisation loss rate]] → $-\dfrac{dE}{dx} = \dfrac{z^2e^4n_e}{4\pi\varepsilon_0^2m_ev^2}\ln\dfrac{b_\text{max}}{b_\text{min}}$
- [[17 Derivations#Cooling time of hot gas|Cooling time of hot gas]] → $t_\text{cool} \propto T^{1/2}/n$

## Chapter 18 · Synchrotron Radiation and Compton Scattering
- [[18 Derivations#Synchrotron loss rate|Synchrotron loss rate]] → $-dE/dt = 1.06\times10^{-14}B^2\gamma^2$ W
- [[18 Derivations#Synchrotron spectral index|Synchrotron spectral index]] → $\alpha = (p-1)/2$
- [[18 Derivations#Inverse Compton energy boost|Inverse Compton energy boost]] → $\langle\varepsilon_1\rangle = \tfrac43\gamma^2\varepsilon_0$

## Chapter 19 · Accretion Power and X-ray Binaries
- [[19 Derivations#Eddington luminosity|Eddington luminosity]] → $L_E = 4\pi GMm_pc/\sigma_T$
- [[19 Derivations#Disc temperature profile|Disc temperature profile]] → $T = (3GM\dot m/8\pi\sigma R^3)^{1/4} \propto R^{-3/4}$
- [[19 Derivations#Accretion efficiency of a neutron star|Accretion efficiency of a neutron star]] → $\eta = GM/Rc^2 \approx 0.2$

## Chapter 20 · Cosmic Rays, Plasmas and Particle Acceleration
- [[20 Derivations#Gyroradius of a relativistic particle|Gyroradius of a relativistic particle]] → $r_g \approx E/ZecB$
- [[20 Derivations#Power-law spectrum from shock acceleration|Power-law spectrum from shock acceleration]] → $N(E)\,dE \propto E^{-2}dE$
- [[20 Derivations#Plasma frequency|Plasma frequency]] → $\omega_p = (n_ee^2/\varepsilon_0m_e)^{1/2}$

## Chapter 21 · The Milky Way and the Interstellar Medium
- [[21 Derivations#Virial mass estimate|Virial mass estimate]] → $M \approx \sigma_v^2R/G$
- [[21 Derivations#Mean free path of a star|Mean free path of a star]] → $\ell \approx 2\times10^{14}$ pc
- [[21 Derivations#Strömgren radius|Strömgren radius]] → $R_S = (3Q/4\pi n^2\alpha_B)^{1/3}$

## Chapter 22 · Galaxies, Clusters and Dark Matter
- [[22 Derivations#Mass from a flat rotation curve|Mass from a flat rotation curve]] → $M(r) = v^2r/G$, $\rho \propto r^{-2}$
- [[22 Derivations#Tully–Fisher relation|Tully–Fisher relation]] → $L \propto v^4$
- [[22 Derivations#Hubble time|Hubble time]] → $t_H \approx 14$ Gyr

## Chapter 23 · Active Galaxies and Supermassive Black Holes
- [[23 Derivations#Superluminal motion|Superluminal motion]] → $\beta_\text{app} = \beta\sin\theta/(1 - \beta\cos\theta)$, max $\gamma\beta$
- [[23 Derivations#Reverberation mass|Reverberation mass]] → $M = fv^2c\tau/G$
- [[23 Derivations#Fuel for a quasar|Fuel for a quasar]] → $\dot m \approx 2M_\odot$ yr⁻¹

## Chapter 24 · Cosmology and the History of the Universe
- [[24 Derivations#Friedmann equation (Newtonian)|Friedmann equation (Newtonian)]] → $H^2 = (\dot a/a)^2 = \dfrac{8\pi G}{3}\rho - \dfrac{kc^2}{a^2}$
- [[24 Derivations#Matter-dominated expansion|Matter-dominated expansion]] → $a \propto t^{2/3}$, $t_0 = 2/3H_0 \approx 9.3$ Gyr
- [[24 Derivations#Primordial helium fraction|Primordial helium fraction]] → $Y = 0.25$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
