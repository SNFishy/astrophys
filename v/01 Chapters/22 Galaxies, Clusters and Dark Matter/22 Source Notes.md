---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 22
page: "source"
tags: ["oc/ch22", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> **Source** [[22 Simple Notes|Simple]] [[22 Derivations|Derivations]] [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Source Notes|◀ 21]] [[23 Source Notes|23 ▶]]

# 22 · Galaxies, Clusters and Dark Matter

> [!lede]
> The full notes for chapter 22, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 22, strip: true})
```

> [!hero] Chapter 22 · Source Notes
> Written for this site in plain words from Winn lecture 22; Norton sections 3.2, 3.3 and 3.5; Longair chapters 3 and 4, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 22, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 22})
```

## Contents
[[#22.1 Types of galaxy|22.1]] · [[#22.2 Distances to galaxies|22.2]] · [[#22.3 The expanding Universe|22.3]] · [[#22.4 Mass-to-light ratios|22.4]] · [[#22.5 Rotation curves and dark-matter haloes|22.5]] · [[#22.6 Clusters of galaxies|22.6]] · [[#22.7 Gravitational lensing|22.7]] · [[#22.8 What is dark matter?|22.8]] · [[#22.9 Large-scale structure|22.9]]

## 22.1 Types of galaxy

> [!sec]- Read 22.1
> - **Hubble's tuning fork** classifies galaxies by appearance:
>   - **Ellipticals** (E0–E7, the number being $10(1 - b/a)$ for apparent axis ratio $b/a$): smooth, red, old stars, little gas, random orbits (dynamically hot). Masses range from dwarfs of $10^7M_\odot$ to giants of over $10^{12}M_\odot$.
>   - **Lenticulars** (S0): a disc and bulge but no spiral arms and little gas.
>   - **Spirals** (Sa–Sc) and **barred spirals** (SBa–SBc): from Sa (large bulge, tightly wound arms, less gas) to Sc (small bulge, open arms, more gas and star formation).
>   - **Irregulars**: no regular structure, often gas-rich and star-forming (e.g. the Magellanic Clouds).
> - The sequence is not an evolutionary one. Ellipticals are thought to form largely through **mergers** of disc galaxies; mergers randomise orbits and use up or expel the gas.
> - **Surface brightness profiles**: ellipticals and bulges follow the de Vaucouleurs $r^{1/4}$ law, $\log I \propto -r^{1/4}$; discs are **exponential**, $I = I_0e^{-r/h}$, with scale length $h$ of a few kpc.
> - The **luminosity function** (number of galaxies per unit luminosity) has the Schechter form $\phi(L) \propto (L/L^*)^\alpha e^{-L/L^*}$, with $L^* \approx 2\times10^{10}L_\odot$ and $\alpha \approx -1$: faint galaxies are most numerous, but most light comes from galaxies near $L^*$.
> - **Interacting galaxies** show tidal tails, bridges and rings; collisions trigger bursts of star formation (**starbursts**). Andromeda, 0.78 Mpc away, approaches us at 110 km s⁻¹ and will merge with the Milky Way in 4–5 billion years.


## 22.2 Distances to galaxies

> [!sec]- Read 22.2
> - Distances build up as a **distance ladder**, each rung calibrating the next:
>   - **Parallax** (to a few kpc with Gaia) calibrates nearby stars.
>   - **Cepheid variables**: the period–luminosity relation, calibrated by parallax, gives distances to about 40 Mpc with Hubble Space Telescope.
>   - **Tip of the red giant branch**: the brightest red giants have a nearly fixed luminosity (helium flash), giving another standard candle to about 20 Mpc.
>   - **Type Ia supernovae**: thermonuclear explosions of white dwarfs with peak absolute magnitude about $-19.3$ after correcting for light-curve width (brighter ones fade more slowly). Visible to billions of parsecs.
>   - **Scaling relations**: Tully–Fisher (spirals) and Faber–Jackson or fundamental plane (ellipticals).
>   - **Hubble's law** $v = H_0d$ for the most distant galaxies, once $H_0$ is calibrated.
> - **Tully–Fisher relation**: a spiral's luminosity scales roughly as the fourth power of its rotation speed, $L \propto v_\text{max}^4$. Rotation speed comes from the width of the 21 cm line, so measuring it and the apparent brightness gives the distance.
> - **Faber–Jackson relation**: for ellipticals $L \propto \sigma_v^4$.
> - Simple reasoning: $v^2 = GM/R$; if $M/L$ and surface brightness $L/R^2$ are the same for all galaxies, then $L \propto v^4$.


## 22.3 The expanding Universe

> [!sec]- Read 22.3
> - The spectra of distant galaxies are redshifted, $z = \Delta\lambda/\lambda_0$. For small $z$, the recession speed $v = cz$.
> - **Hubble's law**: $v = H_0d$, with $H_0 \approx 70$ km s⁻¹ Mpc⁻¹ (local measurements give about 73, the CMB about 67, an unresolved **Hubble tension**).
> - If galaxies had moved at constant speed from one point, the time since would be $1/H_0 \approx 14$ billion years (the **Hubble time**), close to the true age of 13.8 billion years.
> - Nearby galaxies have **peculiar velocities** of a few hundred km s⁻¹ on top of the expansion, so Hubble's law only becomes reliable beyond about 10–20 Mpc. Andromeda's blueshift is a peculiar velocity.
> - Cosmology is developed further in Chapter 24.


## 22.4 Mass-to-light ratios

> [!sec]- Read 22.4
> - The **mass-to-light ratio** $M/L$ (in solar units) compares a system's mass with its luminosity. Stars in the solar neighbourhood give about 2; the stellar populations of ellipticals give about 5–10.
> - Dynamical masses are much larger: for whole galaxies including their haloes $M/L \sim 30$–$100$; for clusters of galaxies $M/L \sim 300$.


## 22.5 Rotation curves and dark-matter haloes

> [!sec]- Read 22.5
> - For a circular orbit, $v(r) = \sqrt{GM(r)/r}$, where $M(r)$ is the mass enclosed. If most mass were in the visible disc, beyond it $v \propto r^{-1/2}$ (**Keplerian decline**).
> - Observed rotation curves (from 21 cm emission far beyond the stars, pioneered optically by Vera Rubin) stay **flat** to the largest radii. Constant $v$ means $M(r) = v^2r/G \propto r$: mass keeps growing where there is little light.
> - A flat curve corresponds to a density $\rho \propto r^{-2}$ (an **isothermal sphere**) in a **dark-matter halo** extending to hundreds of kpc. Simulations predict haloes with the **NFW profile**, $\rho \propto r^{-1}$ inside and $r^{-3}$ outside.
> - The Milky Way's halo has a total mass of about $10^{12}M_\odot$, about ten times its stars.


## 22.6 Clusters of galaxies

> [!sec]- Read 22.6
> - Galaxies cluster: **groups** (tens of galaxies, like our **Local Group** with the Milky Way, Andromeda, M33 and many dwarfs), **clusters** (hundreds to thousands, e.g. Virgo at 16.5 Mpc and Coma at 100 Mpc), and **superclusters**.
> - **Virial masses**: in the 1930s Fritz Zwicky measured the velocity dispersion of the Coma cluster galaxies (about 1000 km s⁻¹) and found a mass far larger than the stars could supply, the first evidence for dark matter. With modern numbers ($R \approx 3$ Mpc) $M \approx \sigma^2R/G \approx 10^{15}M_\odot$.
> - **Hot gas**: clusters are filled with $10^7$–$10^8$ K gas emitting thermal bremsstrahlung X-rays (Chapter 17). Its mass exceeds that in the galaxies by about a factor of 5–10. Assuming **hydrostatic equilibrium**, the gas temperature and density profile give the total mass:
>   $M(r) = -\dfrac{kTr}{G\mu m_p}\left(\dfrac{d\ln\rho}{d\ln r} + \dfrac{d\ln T}{d\ln r}\right)$.
>   The result again exceeds the visible mass (galaxies plus gas) by about a factor of 6.
> - The gas fraction of clusters, about 0.15, matches the cosmic ratio of ordinary to total matter.


## 22.7 Gravitational lensing

> [!sec]- Read 22.7
> - Mass bends light (general relativity), by an angle $\alpha = 4GM/c^2b$ for a ray passing at impact parameter $b$ (twice the Newtonian value).
> - A source directly behind a lens forms an **Einstein ring** of angular radius
>   $\theta_E = \sqrt{\dfrac{4GM}{c^2}\dfrac{D_{LS}}{D_LD_S}}$,
>   where the $D$s are distances to the lens, the source, and between them.
> - **Strong lensing** by clusters produces giant arcs and multiple images tens of arcseconds across; **weak lensing** slightly distorts the shapes of many background galaxies; **microlensing** by a star or compact object passing in front of a background star briefly brightens it.
> - Lensing measures mass directly, whatever it is made of, and confirms the cluster masses from galaxy motions and X-ray gas.
> - The **Bullet Cluster** (two clusters that have collided) shows the lensing mass offset from the X-ray gas, which was slowed by the collision, and following the galaxies. The dominant mass is collisionless, as expected for dark matter and hard to explain by modified gravity.


## 22.8 What is dark matter?

> [!sec]- Read 22.8
> - Overall, matter is about 5–6 times more abundant than ordinary (baryonic) matter, as also shown by the CMB and Big Bang nucleosynthesis (Chapter 24).
> - **Baryonic candidates** like faint stars, brown dwarfs and black holes (**MACHOs**) were searched for by microlensing towards the Magellanic Clouds and found to be far too rare.
> - The favoured idea is new **non-baryonic** particles that feel gravity but interact weakly or not at all with light: **WIMPs** (weakly interacting massive particles), **axions** or others. They must be **cold** (slow-moving) to allow small structures to form. Direct-detection experiments, accelerators and searches for annihilation products have not yet found them.
> - **Modified gravity** (e.g. MOND) can fit many rotation curves but struggles with clusters, lensing and the CMB.


## 22.9 Large-scale structure

> [!sec]- Read 22.9
> - Redshift surveys reveal a **cosmic web**: galaxies lie along **filaments** and **walls**, around **voids** tens of Mpc across, with clusters at the intersections.
> - The clustering is measured by the **two-point correlation function**, the excess probability of finding a galaxy at distance $r$ from another: $\xi(r) \approx (r/r_0)^{-1.8}$ with $r_0 \approx 7$ Mpc.
> - On scales above about 100 Mpc the Universe becomes smooth (**homogeneous**), supporting the cosmological principle (Chapter 24). Structure grew by gravity from small density fluctuations, with dark matter forming the scaffolding.

## Key Terms

[[22 Definitions#Hubble sequence|hubble sequence]], [[22 Definitions#Elliptical galaxy|elliptical galaxy]], [[22 Definitions#Lenticular galaxy|lenticular galaxy]], [[22 Definitions#Spiral galaxy|spiral galaxy]], [[22 Definitions#Barred spiral|barred spiral]], [[22 Definitions#Irregular galaxy|irregular galaxy]], [[22 Definitions#de Vaucouleurs law|de vaucouleurs law]], [[22 Definitions#Exponential disc|exponential disc]], [[22 Definitions#Luminosity function|luminosity function]], [[22 Definitions#Starburst|starburst]], [[22 Definitions#Distance ladder|distance ladder]], [[22 Definitions#Tip of the red giant branch|tip of the red giant branch]], [[22 Definitions#Type Ia supernova|type ia supernova]], [[22 Definitions#Tully–Fisher relation|tully–fisher relation]], [[22 Definitions#Faber–Jackson relation|faber–jackson relation]], [[22 Definitions#Hubble's law|hubble's law]], [[22 Definitions#Hubble constant|hubble constant]], [[22 Definitions#Hubble time|hubble time]], [[22 Definitions#Peculiar velocity|peculiar velocity]], [[22 Definitions#Mass-to-light ratio|mass-to-light ratio]], [[22 Definitions#Flat rotation curve|flat rotation curve]], [[22 Definitions#Dark matter|dark matter]], [[22 Definitions#Dark-matter halo|dark-matter halo]], [[22 Definitions#NFW profile|nfw profile]], [[22 Definitions#Local Group|local group]], [[22 Definitions#Cluster of galaxies|cluster of galaxies]], [[22 Definitions#Hydrostatic equilibrium|hydrostatic equilibrium]], [[22 Definitions#Gravitational lensing|gravitational lensing]], [[22 Definitions#Einstein ring|einstein ring]], [[22 Definitions#Weak lensing|weak lensing]], [[22 Definitions#Microlensing|microlensing]], [[22 Definitions#Bullet Cluster|bullet cluster]], [[22 Definitions#WIMP|WIMP]], [[22 Definitions#Cold dark matter|cold dark matter]], [[22 Definitions#Cosmic web|cosmic web]], [[22 Definitions#Two-point correlation function|two-point correlation function]]

## Summary

Galaxies come as ellipticals, spirals and irregulars, grouped into clusters and a cosmic web; their distances come from a ladder of Cepheids, Type Ia supernovae and scaling laws like Tully–Fisher, and flat rotation curves ($M \propto r$), virial cluster masses, hot X-ray gas and gravitational lensing all show that about five-sixths of the matter is invisible dark matter.

---
Worked problems are in [[22 Practice Questions]] and the chapter paper is [[22 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 22})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 22, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
