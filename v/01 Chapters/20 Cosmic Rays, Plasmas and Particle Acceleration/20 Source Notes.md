---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "source"
tags: ["oc/ch20", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> **Source** [[20 Simple Notes|Simple]] [[20 Derivations|Derivations]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Source Notes|◀ 19]] [[21 Source Notes|21 ▶]]

# 20 · Cosmic Rays, Plasmas and Particle Acceleration

> [!lede]
> The full notes for chapter 20, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 20, strip: true})
```

> [!hero] Chapter 20 · Source Notes
> Written for this site in plain words from Longair chapters 7, 11 and 15–17, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 20, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 20})
```

## Contents
[[#20.1 What cosmic rays are|20.1]] · [[#20.2 Charged particles in magnetic fields|20.2]] · [[#20.3 Astrophysical plasmas|20.3]] · [[#20.4 Propagation in the Galaxy|20.4]] · [[#20.5 Shock waves|20.5]] · [[#20.6 Fermi acceleration|20.6]] · [[#20.7 The highest-energy cosmic rays|20.7]]

## 20.1 What cosmic rays are

> [!sec]- Read 20.1
> - **Cosmic rays** are high-energy charged particles arriving from space: about 90% protons, 9% helium nuclei, 1% heavier nuclei, plus about 1% electrons. Their energy density near the Sun is about 1 eV cm⁻³ ($10^6$ eV m⁻³), similar to the energy densities of starlight, the interstellar magnetic field and turbulent gas motions.
> - **Composition**: broadly like solar abundances, but lithium, beryllium and boron, and elements just below iron, are hugely over-abundant. These are **spallation** products, made when heavier nuclei (C, N, O, Fe) hit interstellar protons. The amount needed shows cosmic rays have passed through about 50–100 kg m⁻² (5–10 g cm⁻²) of matter.
> - **Radioactive clocks**: the abundance of unstable ¹⁰Be (half-life 1.4 Myr) compared with stable isotopes gives a **confinement time** of about $10^7$ years (about 15 Myr) in the Galaxy. Combined with the grammage, the mean density traversed is lower than in the disc, so cosmic rays spend much time in a low-density **halo**.
> - **Energy spectrum**: a power law $N(E) \propto E^{-2.7}$ from about 10 GeV up to the **knee** at $3\times10^{15}$ eV, steepening to $E^{-3.1}$ up to the **ankle** at about $3\times10^{18}$ eV, then flattening. The highest energies observed are about $3\times10^{20}$ eV (about 50 J in one particle).
> - **Solar modulation**: below about 1 GeV the solar wind sweeps cosmic rays out of the inner Solar System, so their flux at Earth is anticorrelated with solar activity. Earth's field also blocks low-**rigidity** particles near the equator.
> - **Isotropy**: arrival directions are almost perfectly isotropic, because magnetic fields scramble the paths of charged particles.


## 20.2 Charged particles in magnetic fields

> [!sec]- Read 20.2
> - A particle with charge $Ze$ and momentum $p$ gyrates with **gyroradius** $r_g = p_\perp/ZeB$. The **rigidity** $\mathcal R = pc/Ze$ (in volts) determines its path: particles with the same rigidity move identically.
> - For an ultra-relativistic particle, $r_g = E/ZecB \approx 0.1\text{ pc}\times(E/10^{15}\text{ eV})/(ZB/1\text{ nT})$. A $10^{15}$ eV proton in the Galactic field (about 0.3 nT) has $r_g \approx 0.4$ pc, so it is trapped. A $10^{20}$ eV proton has $r_g \approx 40$ kpc, larger than the Galaxy, so the highest-energy cosmic rays must be **extragalactic**.
> - The **Hillas criterion**: an accelerator can only reach energies for which particles still fit inside it, $E_\text{max} \approx ZecBR$. Very few objects can reach $10^{20}$ eV.
> - In slowly varying fields the quantity $p_\perp^2/B$ is conserved (an **adiabatic invariant**). Particles moving into stronger fields are reflected (**magnetic mirrors**), which traps particles in Earth's **Van Allen belts**.
> - Particles also **drift** across fields when there are gradients or electric fields; the $\vec E\times\vec B$ drift moves all charges together.


## 20.3 Astrophysical plasmas

> [!sec]- Read 20.3
> - A **plasma** is an ionised gas whose behaviour is dominated by collective electromagnetic effects.
> - **Debye length**: charges screen each other beyond $\lambda_D = (\varepsilon_0kT/n_ee^2)^{1/2} = 69(T/n_e)^{1/2}$ m. On larger scales the plasma is electrically neutral.
> - **Plasma frequency**: electrons oscillate about the ions at $\nu_p = (n_ee^2/\varepsilon_0m_e)^{1/2}/2\pi = 8.98\sqrt{n_e}$ Hz ($n_e$ in m⁻³). Radio waves below $\nu_p$ cannot propagate: the ionosphere ($n_e \sim 10^{12}$ m⁻³) reflects waves below about 10 MHz. Above $\nu_p$ the group velocity depends on frequency, causing pulsar **dispersion** (Chapter 16).
> - **Flux freezing**: in a highly conducting plasma, magnetic field lines are tied to the gas and move with it. The condition is a large **magnetic Reynolds number** $R_m = \mu_0\sigma vL \gg 1$, satisfied almost everywhere in astrophysics because $L$ is huge. Consequences: collapsing gas amplifies the field ($B \propto 1/R^2$ for conserved flux), and the solar wind drags the Sun's field out into a spiral.
> - **Magnetic pressure** $B^2/2\mu_0$ and **tension** act on the gas. The ratio of gas pressure to magnetic pressure is the **plasma beta**.
> - **Alfvén waves** travel along field lines at $v_A = B/(\mu_0\rho)^{1/2}$, about 10 km s⁻¹ in the interstellar medium.
> - **Reconnection**: where oppositely directed field lines meet, flux freezing breaks down and magnetic energy is released rapidly, powering solar flares.


## 20.4 Propagation in the Galaxy

> [!sec]- Read 20.4
> - Cosmic rays scatter off irregularities in the Galactic magnetic field, performing a random walk (**diffusion**). They leak slowly out of the Galaxy, which is why they are isotropic and confined for $10^7$ years.
> - Higher-energy particles escape faster: the escape time falls roughly as $E^{-0.6}$. Ratios of secondary to primary nuclei (e.g. B/C) fall with energy, measuring this.
> - The **leaky box** model treats the Galaxy as a volume from which cosmic rays escape with a characteristic time.
> - **Power needed**: to maintain the energy density against escape requires about $10^{34}$ W. Supernovae supply about $10^{35}$ W of kinetic energy ($10^{44}$ J roughly every 30 years), so if about 10% of it goes into cosmic rays, supernova remnants can supply them.
> - **Gamma rays** from cosmic-ray collisions with gas ($\pi^0 \to 2\gamma$) trace the cosmic-ray distribution throughout the Galaxy and show they are Galactic, not universal, at GeV energies.


## 20.5 Shock waves

> [!sec]- Read 20.5
> - A **shock** forms when gas is driven faster than the sound speed (Mach number $M > 1$). Supernova blast waves expand at thousands of km s⁻¹ into gas with sound speeds of 10 km s⁻¹.
> - Across a **strong shock** in a monatomic gas ($\gamma = 5/3$), the density jumps by the **compression ratio** $r = (\gamma + 1)/(\gamma - 1) = 4$, so the downstream gas moves away from the shock at $1/4$ of the upstream speed in the shock frame.
> - The post-shock temperature is $kT = \tfrac{3}{16}\mu m_pv_s^2$. A 5000 km s⁻¹ shock heats gas to about $3\times10^8$ K, producing X-rays.
> - Supernova remnants evolve through **free expansion**, the **Sedov–Taylor** (energy-conserving) phase with $R \propto (Et^2/\rho)^{1/5}$, and a radiative **snowplough** phase.


## 20.6 Fermi acceleration

> [!sec]- Read 20.6
> - **Second-order Fermi acceleration**: particles bouncing off randomly moving magnetised clouds gain energy on average, because head-on collisions are slightly more frequent than overtaking ones. The mean gain per collision is $\Delta E/E \sim (V/c)^2$, which is slow, and the resulting spectral index is not universal.
> - **First-order Fermi (diffusive shock) acceleration**: magnetic irregularities on both sides of a shock scatter particles back and forth across it. Every crossing is effectively head-on with converging flows, so the gain per round trip is $\Delta E/E \approx \tfrac43(v_1 - v_2)/c$, **first order** in the shock speed.
> - Each cycle a particle has a probability of being swept downstream and lost. Balancing gain against escape gives a power law
>   $N(E) \propto E^{-p}$, with $p = \dfrac{r + 2}{r - 1}$,
>   and for a strong shock ($r = 4$) $p = 2$, independent of the details. This explains why power laws are so common.
> - The source spectrum $E^{-2}$ is steepened to the observed $E^{-2.7}$ by energy-dependent escape from the Galaxy ($E^{-0.6}$ to $E^{-0.7}$).
> - **Evidence**: sharp X-ray synchrotron rims on remnants such as SN 1006 and Tycho require electrons of about 100 TeV in amplified fields; TeV gamma rays come from remnants; Fermi satellite spectra of remnants such as W44 and IC 443 show the pion-decay feature, proof of accelerated protons.
> - Remnant shocks can reach about $10^{15}$ eV for protons (the knee). Higher energies may come from more powerful Galactic sources and, above the ankle, extragalactic sources (active galaxies, gamma-ray bursts).


## 20.7 The highest-energy cosmic rays

> [!sec]- Read 20.7
> - Protons above about $5\times10^{19}$ eV collide with CMB photons, which look like gamma rays in the proton frame, producing pions and losing energy: the **GZK cut-off** (Greisen–Zatsepin–Kuzmin). Such particles must come from within about 100 Mpc.
> - They are detected through **extensive air showers**: a single particle makes a cascade of billions of secondaries spread over many km², sampled by arrays of ground detectors and by fluorescence telescopes (e.g. the Pierre Auger Observatory). A suppression of the flux near the GZK energy is observed.
> - Cosmic-ray interactions also make high-energy **neutrinos**, now detected by IceCube in the Antarctic ice, and a few have been traced to active galaxies.

## Key Terms

[[20 Definitions#Cosmic rays|cosmic rays]], [[20 Definitions#Spallation|spallation]], [[20 Definitions#Grammage|grammage]], [[20 Definitions#Confinement time|confinement time]], [[20 Definitions#Knee|knee]], [[20 Definitions#Ankle|ankle]], [[20 Definitions#Solar modulation|solar modulation]], [[20 Definitions#Rigidity|rigidity]], [[20 Definitions#Hillas criterion|hillas criterion]], [[20 Definitions#Adiabatic invariant|adiabatic invariant]], [[20 Definitions#Magnetic mirror|magnetic mirror]], [[20 Definitions#Van Allen belts|van allen belts]], [[20 Definitions#Debye length|debye length]], [[20 Definitions#Plasma frequency|plasma frequency]], [[20 Definitions#Flux freezing|flux freezing]], [[20 Definitions#Magnetic Reynolds number|magnetic reynolds number]], [[20 Definitions#Magnetic pressure|magnetic pressure]], [[20 Definitions#Plasma beta|plasma beta]], [[20 Definitions#Alfvén speed|alfvén speed]], [[20 Definitions#Magnetic reconnection|magnetic reconnection]], [[20 Definitions#Leaky box model|leaky box model]], [[20 Definitions#Shock wave|shock wave]], [[20 Definitions#Mach number|mach number]], [[20 Definitions#Compression ratio|compression ratio]], [[20 Definitions#Sedov–Taylor phase|sedov–taylor phase]], [[20 Definitions#Second-order Fermi acceleration|second-order fermi acceleration]], [[20 Definitions#Diffusive shock acceleration|diffusive shock acceleration]], [[20 Definitions#GZK cut-off|gzk cut-off]], [[20 Definitions#Extensive air shower|extensive air shower]]

## Summary

Cosmic rays are mostly protons with a power-law spectrum $N(E) \propto E^{-2.7}$ reaching $10^{20}$ eV; magnetic fields frozen into the interstellar plasma scramble their directions and hold them in the Galaxy for about $10^7$ years, and they are accelerated mainly at supernova shock waves, where first-order Fermi acceleration naturally gives $N(E) \propto E^{-2}$.

---
Worked problems are in [[20 Practice Questions]] and the chapter paper is [[20 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 20})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 20, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
