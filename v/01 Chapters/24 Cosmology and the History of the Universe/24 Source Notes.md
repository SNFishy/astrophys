---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 24
page: "source"
tags: ["oc/ch24", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> **Source** [[24 Simple Notes|Simple]] [[24 Derivations|Derivations]] [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Source Notes|◀ 23]]

# 24 · Cosmology and the History of the Universe

> [!lede]
> The full notes for chapter 24, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 24, strip: true})
```

> [!hero] Chapter 24 · Source Notes
> Written for this site in plain words from Winn lectures 23 and 24; Norton sections 3.6–3.9; Longair chapter 23, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 24, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 24})
```

## Contents
[[#24.1 The cosmological principle and the expanding Universe|24.1]] · [[#24.2 The Friedmann equation|24.2]] · [[#24.3 Dark energy and cosmological distances|24.3]] · [[#24.4 The cosmic microwave background|24.4]] · [[#24.5 The first nuclei|24.5]] · [[#24.6 Inflation|24.6]] · [[#24.7 From the dark ages to galaxies|24.7]] · [[#24.8 Open questions|24.8]]

## 24.1 The cosmological principle and the expanding Universe

> [!sec]- Read 24.1
> - **Cosmological principle**: on large scales (above about 100 Mpc) the Universe is **homogeneous** (the same everywhere) and **isotropic** (the same in all directions). The CMB is isotropic to 1 part in $10^5$.
> - **Olbers' paradox**: in an infinite, eternal, static universe filled with stars, every line of sight would end on a star and the night sky would be as bright as a stellar surface. A dark sky shows the Universe has a finite age (and expands), so we see light only from a finite region.
> - **Scale factor**: distances between galaxies grow in proportion to $a(t)$, with $a = 1$ today. A galaxy at fixed **comoving** coordinate $s$ has physical distance $r = a(t)s$.
> - Differentiating gives Hubble's law, $v = \dot r = (\dot a/a)r = Hr$, with the **Hubble parameter** $H(t) = \dot a/a$, whose present value is $H_0 \approx 70$ km s⁻¹ Mpc⁻¹.
> - **Cosmological redshift**: light waves are stretched with space, so $1 + z = \lambda_\text{obs}/\lambda_\text{emit} = 1/a(t_\text{emit})$. A galaxy at $z = 1$ emitted its light when the Universe was half its present size. The redshift is not a Doppler shift through space, so $cz$ can exceed $c$ without contradiction.


## 24.2 The Friedmann equation

> [!sec]- Read 24.2
> - **Newtonian derivation**: a galaxy at the edge of a uniform expanding sphere of radius $r$ and density $\rho$ has energy per unit mass $\tfrac12\dot r^2 - \dfrac{GM}{r} = $ constant. With $M = \tfrac43\pi r^3\rho$ and $r = as$,
>   $H^2 = \left(\dfrac{\dot a}{a}\right)^2 = \dfrac{8\pi G}{3}\rho - \dfrac{kc^2}{a^2}$.
>   General relativity gives the same form, with $k$ the **curvature**: $k = 0$ flat, $k > 0$ closed (spherical), $k < 0$ open (hyperbolic).
> - **Critical density**: the universe is flat if $\rho = \rho_c = \dfrac{3H^2}{8\pi G}$. For $H_0 = 70$ km s⁻¹ Mpc⁻¹, $\rho_c = 9.2\times10^{-27}$ kg m⁻³, about 5.5 hydrogen atoms per cubic metre.
> - **Density parameters** $\Omega = \rho/\rho_c$ for each component. Measured values (Planck): ordinary matter $\Omega_b \approx 0.049$, dark matter $\Omega_\text{dm} \approx 0.26$, total matter $\Omega_m \approx 0.31$, dark energy $\Omega_\Lambda \approx 0.69$, radiation $\Omega_r \approx 9\times10^{-5}$; the total is 1 to within 0.5%: the Universe is **flat**.
> - **How densities change**: matter $\rho_m \propto a^{-3}$ (number diluted by volume); radiation $\rho_r \propto a^{-4}$ (diluted and each photon redshifted); a cosmological constant $\rho_\Lambda$ stays constant. So $H^2 = H_0^2(\Omega_r a^{-4} + \Omega_m a^{-3} + \Omega_\Lambda)$ for a flat universe.
> - **Solutions**: radiation-dominated $a \propto t^{1/2}$; matter-dominated $a \propto t^{2/3}$ (age $\tfrac23H_0^{-1}$, only 9.3 Gyr for $H_0 = 70$); $\Lambda$-dominated $a \propto e^{Ht}$ (exponential).
> - **Acceleration equation**: $\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3P/c^2)$. Ordinary matter and radiation decelerate expansion; a component with $P < -\rho c^2/3$ (dark energy, $P = -\rho c^2$) accelerates it.
> - **Eras**: radiation dominated until **matter–radiation equality** at $z \approx 3400$ (age about 50 000 years); matter dominated until dark energy took over at $z \approx 0.3$; the expansion began **accelerating** at $z \approx 0.6$, about 6 billion years ago.
> - **Age**: integrating the Friedmann equation with measured parameters gives $t_0 = 13.8$ billion years, close to $1/H_0$ by coincidence; consistent with the oldest stars (12–13 Gyr).


## 24.3 Dark energy and cosmological distances

> [!sec]- Read 24.3
> - In an expanding universe "distance" has several meanings. For a flat universe with **comoving distance** $D_C = c\int dz/H(z)$:
>   - **Luminosity distance** $D_L = (1 + z)D_C$, used in $F = L/4\pi D_L^2$ (photons lose energy and arrive less often).
>   - **Angular diameter distance** $D_A = D_C/(1 + z)$, used in $\theta = \ell/D_A$ (the object was closer when the light left).
>   - Surface brightness dims as $(1 + z)^{-4}$.
> - **Lookback time**: light from $z = 1$ left about 8 billion years ago; from $z = 6$, about 12.8 billion years ago.
> - In 1998 two teams found that distant Type Ia supernovae were about 0.25 magnitudes fainter than expected in a decelerating universe: the expansion is **accelerating** (Nobel Prize 2011). The cause, **dark energy**, behaves like Einstein's cosmological constant $\Lambda$, a vacuum energy with negative pressure. Its nature is unknown.
> - The **deceleration parameter** $q_0 = \Omega_m/2 - \Omega_\Lambda \approx -0.5$ (negative means accelerating).
> - **Baryon acoustic oscillations**: sound waves in the early Universe left a preferred separation of about 150 Mpc (comoving) in galaxy clustering, a **standard ruler** that confirms the supernova results.


## 24.4 The cosmic microwave background

> [!sec]- Read 24.4
> - Discovered in 1965 by Penzias and Wilson as an isotropic 3 K radio noise. COBE showed in 1990 that it is the most perfect **blackbody** known, with $T_0 = 2.725$ K, peaking at about 1 mm.
> - In the early Universe, matter and radiation were in equilibrium in a hot ionised plasma, opaque to light because of Thomson scattering by free electrons. As the Universe cooled to about 3000 K, electrons combined with nuclei (**recombination**) and photons stopped scattering (**decoupling**), at $z \approx 1100$, age about 380 000 years. We see this **last-scattering surface**.
> - Recombination happens at 3000 K rather than at $kT = 13.6$ eV ($1.6\times10^5$ K) because there are about $1.6\times10^9$ photons per baryon (baryon-to-photon ratio $\eta \approx 6\times10^{-10}$): even at 3000 K, enough photons in the Wien tail exceed 13.6 eV to keep hydrogen ionised until then.
> - The radiation's temperature falls as $T = T_0(1 + z)$; the blackbody shape is preserved because both $\lambda$ and $kT$ scale by $a$. Today there are about $4.1\times10^8$ photons per m³.
> - **Dipole anisotropy**: a $\pm3.4$ mK variation due to our motion at 370 km s⁻¹ relative to the CMB.
> - **Primary anisotropies**: temperature fluctuations of about 1 part in $10^5$, mapped by COBE, WMAP and Planck. They reflect density fluctuations at last scattering, the seeds of all structure. Their **power spectrum** shows **acoustic peaks** from sound waves in the photon–baryon fluid. The first peak at about 1° matches the angle subtended by the sound horizon in a **flat** universe; the peak heights give $\Omega_b$ and $\Omega_m$.


## 24.5 The first nuclei

> [!sec]- Read 24.5
> - In the radiation era the temperature falls as $T \approx 10^{10}\text{ K}\times(t/1\text{ s})^{-1/2}$.
> - At $T > 10^{10}$ K weak interactions keep neutrons and protons in equilibrium, $n/p = e^{-\Delta mc^2/kT}$ with $\Delta mc^2 = 1.29$ MeV. At about 1 s they **freeze out** at $n/p \approx 1/6$.
> - Deuterium (binding energy 2.22 MeV) forms only when the photons can no longer break it up. Because photons vastly outnumber baryons, this **deuterium bottleneck** lasts until $T \approx 10^9$ K, about 3 minutes, by which time neutron decay (lifetime 880 s) has reduced $n/p$ to about 1/7.
> - Nearly all remaining neutrons end up in helium-4. With $n/p = 1/7$, the helium mass fraction is
>   $Y = \dfrac{2(n/p)}{1 + n/p} = \dfrac{2/7}{8/7} = 0.25$,
>   matching the observed 24–25% in the oldest gas. Small amounts of deuterium (D/H $\approx 2.5\times10^{-5}$), helium-3 and lithium-7 are made.
> - The deuterium abundance falls steeply with baryon density, so it measures $\Omega_b \approx 0.049$, in agreement with the CMB: ordinary matter cannot be all the matter. (Predicted lithium is about 3 times too high: the **lithium problem**.)
> - **Big Bang nucleosynthesis (BBN)** stops after about 20 minutes because the density and temperature drop; there is no stable mass-5 or mass-8 nucleus to bridge the gap to heavier elements, which come from stars.


## 24.6 Inflation

> [!sec]- Read 24.6
> - The standard Big Bang leaves puzzles:
>   - **Horizon problem**: regions of the CMB more than about 2° apart were never in causal contact before last scattering, yet have the same temperature to $10^{-5}$.
>   - **Flatness problem**: any initial departure from $\Omega = 1$ grows with time, so to be near 1 today it must have been fine-tuned to 1 part in $10^{60}$ at early times.
>   - **Monopole problem**: grand unified theories predict relic particles that are not seen.
> - **Inflation** proposes a brief period of exponential expansion (by a factor of at least $e^{60}$) about $10^{-36}$–$10^{-32}$ s after the beginning, driven by a scalar field. It stretches a tiny causally connected region to beyond the observable Universe (solving horizon), flattens curvature (solving flatness) and dilutes relics.
> - Quantum fluctuations during inflation become the nearly scale-invariant density fluctuations seen in the CMB and galaxy distribution, a successful prediction.


## 24.7 From the dark ages to galaxies

> [!sec]- Read 24.7
> - After decoupling the Universe was neutral and dark (the **dark ages**). Dark matter, unaffected by radiation pressure, had already begun to clump; baryons fell into its potential wells after decoupling.
> - Fluctuations grow by gravitational instability; in the matter era the density contrast grows as $\delta \propto a$. From $10^{-5}$ at $z = 1100$ this would reach only $10^{-2}$ today without dark matter, which started growing earlier.
> - Structure grew **hierarchically** (bottom-up): small haloes formed first and merged into larger ones, as cold dark matter predicts.
> - The **first stars** (Population III, metal-free, probably very massive) formed at $z \approx 20$–30. Their ultraviolet light, and that of early galaxies and quasars, **reionised** the intergalactic hydrogen by $z \approx 6$–7. Quasars beyond $z \approx 6$ show a **Gunn–Peterson trough** (complete absorption blueward of Lyman-α) from residual neutral hydrogen; at lower redshift intervening clouds produce the **Lyman-α forest**.
> - Star formation and quasar activity peaked at $z \approx 2$ (**cosmic noon**) and have declined tenfold since.
> - **The future**: with dark energy dominating, expansion will continue to accelerate; distant galaxies will disappear beyond our horizon, star formation will end and the Universe will approach a cold, dark state.


## 24.8 Open questions

> [!sec]- Read 24.8
> - What are dark matter and dark energy (95% of the Universe's content)?
> - Why is there more matter than antimatter (about one extra baryon per billion photons)?
> - What drove inflation, and is it right?
> - Why do local and CMB-based values of $H_0$ disagree (the **Hubble tension**)?

## Key Terms

[[24 Definitions#Cosmological principle|cosmological principle]], [[24 Definitions#Homogeneous|homogeneous]], [[24 Definitions#Isotropic|isotropic]], [[24 Definitions#Olbers' paradox|olbers' paradox]], [[24 Definitions#Scale factor|scale factor]], [[24 Definitions#Comoving coordinates|comoving coordinates]], [[24 Definitions#Hubble parameter|hubble parameter]], [[24 Definitions#Cosmological redshift|cosmological redshift]], [[24 Definitions#Friedmann equation|friedmann equation]], [[24 Definitions#Curvature|curvature]], [[24 Definitions#Critical density|critical density]], [[24 Definitions#Density parameter|density parameter]], [[24 Definitions#Matter–radiation equality|matter–radiation equality]], [[24 Definitions#Acceleration equation|acceleration equation]], [[24 Definitions#Dark energy|dark energy]], [[24 Definitions#Cosmological constant|cosmological constant]], [[24 Definitions#Deceleration parameter|deceleration parameter]], [[24 Definitions#Luminosity distance|luminosity distance]], [[24 Definitions#Angular diameter distance|angular diameter distance]], [[24 Definitions#Lookback time|lookback time]], [[24 Definitions#Baryon acoustic oscillations|baryon acoustic oscillations]], [[24 Definitions#Cosmic microwave background|cosmic microwave background]], [[24 Definitions#Recombination|recombination]], [[24 Definitions#Decoupling|decoupling]], [[24 Definitions#Last-scattering surface|last-scattering surface]], [[24 Definitions#Baryon-to-photon ratio|baryon-to-photon ratio]], [[24 Definitions#CMB dipole|cmb dipole]], [[24 Definitions#Acoustic peaks|acoustic peaks]], [[24 Definitions#Big Bang nucleosynthesis|big bang nucleosynthesis]], [[24 Definitions#Neutron freeze-out|neutron freeze-out]], [[24 Definitions#Deuterium bottleneck|deuterium bottleneck]], [[24 Definitions#Helium mass fraction|helium mass fraction]], [[24 Definitions#Horizon problem|horizon problem]], [[24 Definitions#Flatness problem|flatness problem]], [[24 Definitions#Inflation|inflation]], [[24 Definitions#Dark ages|dark ages]], [[24 Definitions#Reionisation|reionisation]], [[24 Definitions#Gunn–Peterson trough|gunn–peterson trough]], [[24 Definitions#Lyman-α forest|lyman-α forest]], [[24 Definitions#Hierarchical structure formation|hierarchical structure formation]]

## Summary

The Universe expands with scale factor $a(t)$, redshift $1 + z = 1/a$ and rate set by the Friedmann equation $H^2 = 8\pi G\rho/3 - kc^2/a^2$; today it is flat with about 5% ordinary matter, 26% dark matter and 69% dark energy, 13.8 billion years old, and the 2.725 K microwave background, the 25% helium made in the first minutes and the growth of structure record its hot, dense beginning.

---
Worked problems are in [[24 Practice Questions]] and the chapter paper is [[24 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 24})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 24, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
