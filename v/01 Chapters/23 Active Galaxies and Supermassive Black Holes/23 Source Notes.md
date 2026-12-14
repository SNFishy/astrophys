---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 23
page: "source"
tags: ["oc/ch23", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> **Source** [[23 Simple Notes|Simple]] [[23 Derivations|Derivations]] [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Source Notes|◀ 22]] [[24 Source Notes|24 ▶]]

# 23 · Active Galaxies and Supermassive Black Holes

> [!lede]
> The full notes for chapter 23, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 23, strip: true})
```

> [!hero] Chapter 23 · Source Notes
> Written for this site in plain words from Norton section 3.4; Winn lecture 22; Longair chapters 18–22, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 23, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 23})
```

## Contents
[[#23.1 What makes a galaxy active|23.1]] · [[#23.2 The central engine|23.2]] · [[#23.3 Anatomy of an AGN: the unified model|23.3]] · [[#23.4 Weighing supermassive black holes|23.4]] · [[#23.5 Jets and superluminal motion|23.5]] · [[#23.6 Evolution and feedback|23.6]]

## 23.1 What makes a galaxy active

> [!sec]- Read 23.1
> - An **active galactic nucleus** (AGN) is a compact central region emitting far more than its stars could, over the whole spectrum from radio to gamma rays, often variable and with strong emission lines.
> - **Quasars** (quasi-stellar objects) look star-like because the nucleus, up to $10^{40}$–$10^{41}$ W, outshines the host galaxy by factors of 100–1000. The first, 3C 273, was identified in 1963 at redshift 0.158. Quasars are now known beyond $z = 7$.
> - **Seyfert galaxies** are spirals with bright nuclei, less luminous than quasars. **Type 1** show both broad and narrow emission lines; **type 2** show only narrow lines.
> - **Radio galaxies** are usually giant ellipticals with **jets** feeding **lobes** that can extend over a megaparsec. **FR I** sources are brightest near the centre and fade outward (lower power); **FR II** sources such as Cygnus A have edge-brightened lobes with **hotspots** (higher power).
> - **Blazars** (BL Lac objects and flat-spectrum radio quasars) are extremely variable, highly polarised sources with featureless or weak-line spectra: jets pointing almost straight at us.
> - About 10% of quasars are **radio-loud**; the rest are **radio-quiet**.


## 23.2 The central engine

> [!sec]- Read 23.2
> - **Size from variability**: a source cannot vary coherently faster than light takes to cross it, so $R \lesssim c\,\Delta t$ (divided by $1 + z$ and modified by any beaming). Variations in a day imply $R \lesssim 3\times10^{13}$ m, about 170 AU: the power comes from a region the size of the Solar System.
> - **Mass from the Eddington limit**: $L \leq L_E = 1.26\times10^{31}(M/M_\odot)$ W, so a $10^{40}$ W quasar needs $M \geq 10^9M_\odot$.
> - **Energy requirement**: a quasar shining at $10^{39}$ W for $10^8$ years emits $3\times10^{54}$ J, equivalent to $3\times10^{37}$ kg $\approx 10^7M_\odot$ of rest mass. Fusion ($\eta = 0.007$) would need $10^9M_\odot$ of stars inside 170 AU, which is impossible. Accretion onto a black hole ($\eta \approx 0.1$) needs only a few solar masses per year: $\dot m = L/\eta c^2 \approx 10^{23}$ kg s⁻¹ for $10^{39}$ W.
> - The **Schwarzschild radius** $r_s = 2GM/c^2 = 2.95\text{ km}\times(M/M_\odot)$ is about 2 AU for $10^8M_\odot$, consistent with the variability limit.


## 23.3 Anatomy of an AGN: the unified model

> [!sec]- Read 23.3
> - **Black hole and accretion disc**: the disc radiates the **big blue bump** in the ultraviolet ($T \sim 10^5$ K, cooler than X-ray binary discs because $T \propto M^{-1/4}$, Chapter 19). A hot **corona** above it Comptonises disc photons into power-law X-rays.
> - **Broad-line region (BLR)**: dense gas clouds ($n \sim 10^{16}$ m⁻³) within light-days to light-weeks of the black hole, moving at 1000–10 000 km s⁻¹; their Doppler-broadened permitted lines are the broad lines.
> - **Dusty torus**: a thick ring of dust and gas at about 1–10 pc that absorbs ultraviolet and re-emits it in the infrared, and blocks our view of the BLR when seen edge-on.
> - **Narrow-line region (NLR)**: lower-density gas ($n \sim 10^{9}$–$10^{10}$ m⁻³) out to hundreds of parsecs, moving at hundreds of km s⁻¹; low density allows **forbidden lines** such as [O III] 500.7 nm.
> - **Jets**: twin relativistic outflows launched near the black hole, perpendicular to the disc.
> - **Unification by orientation**: seen face-on we see the disc and BLR (Seyfert 1, quasar); edge-on the torus hides them (Seyfert 2, narrow-line radio galaxy); looking down the jet gives a blazar. Polarised light from Seyfert 2s shows broad lines scattered into view, confirming that the BLR is hidden. Luminosity (accretion rate) separates Seyferts from quasars, and the presence of strong jets separates radio-loud from radio-quiet objects.


## 23.4 Weighing supermassive black holes

> [!sec]- Read 23.4
> - **Stellar and gas dynamics**: in nearby galaxies the velocity of stars or gas close to the nucleus gives $M \approx v^2r/G$. Our own Galaxy's black hole (Chapter 21) is the best case.
> - **Masers**: water masers in the galaxy NGC 4258 trace a perfectly Keplerian disc, giving $4\times10^7M_\odot$ and a precise geometric distance.
> - **Reverberation mapping**: when the continuum varies, the broad lines respond after a delay $\tau$, the light-travel time to the BLR. So $R_\text{BLR} = c\tau$, and with the line width $v$,
>   $M = f\dfrac{v^2R_\text{BLR}}{G}$,
>   where $f$ (of order 1) depends on the BLR geometry. A 20-day lag and $v = 3000$ km s⁻¹ give about $3\times10^7M_\odot$.
> - **Event Horizon Telescope**: very long baseline interferometry at 1.3 mm imaged the shadow of M87's black hole (2019; $6.5\times10^9M_\odot$, about 40 microarcseconds across) and Sgr A* (2022). The shadow diameter is about $10.4GM/c^2$, matching general relativity.
> - **Scaling relations**: black-hole mass correlates with the host bulge: $M_\text{BH} \approx 0.002M_\text{bulge}$ and $M_\text{BH} \propto \sigma^{4-5}$ (the **M–σ relation**). This suggests black holes and galaxies grow together, regulated by **feedback**.
> - The broad iron Kα line at 6.4 keV is distorted by Doppler shifts and gravitational redshift near the ISCO, allowing black-hole **spin** to be estimated.


## 23.5 Jets and superluminal motion

> [!sec]- Read 23.5
> - Radio jets are synchrotron sources (Chapter 18) carrying energy from the nucleus to lobes up to Mpc away. Lobe energies of $10^{52}$–$10^{54}$ J (minimum-energy argument) show the enormous power of the engine.
> - Jets may be powered by the black hole's spin through magnetic fields threading the horizon (the **Blandford–Znajek** process) or by the disc.
> - **Superluminal motion**: VLBI shows blobs in jets moving apparently faster than light. A blob moving at speed $\beta c$ at angle $\theta$ to the line of sight has apparent transverse speed
>   $\beta_\text{app} = \dfrac{\beta\sin\theta}{1 - \beta\cos\theta}$.
>   The blob nearly catches up with its own light, compressing the observed time interval. The maximum, at $\cos\theta = \beta$, is $\beta_\text{app} = \gamma\beta$. With $\beta = 0.99$ ($\gamma = 7.1$), $\beta_\text{app}$ reaches about 7.
> - **Doppler boosting**: radiation from the approaching jet is boosted by the Doppler factor $\delta = 1/\gamma(1 - \beta\cos\theta)$, strongly enhancing it, while the receding jet is dimmed. This explains one-sided jets and the brightness and rapid variability of blazars.
> - Blazars emit high-energy gamma rays by inverse Compton scattering (Chapter 18) in the jet; some even emit TeV photons and neutrinos.


## 23.6 Evolution and feedback

> [!sec]- Read 23.6
> - Quasars were far more common at redshifts 2–3 (about 10 billion years ago) than today. Most big galaxies today host dormant black holes, relics of past quasar activity: integrating the quasar light over cosmic time gives a black-hole mass density matching that found in local galaxies (the **Soltan argument**).
> - Activity is triggered when gas reaches the nucleus, often after galaxy mergers.
> - **AGN feedback**: radiation and jets heat and expel gas, shutting off star formation in massive galaxies and stopping cooling flows in clusters (X-ray cavities in the Perseus cluster are inflated by radio lobes).
> - Our own Galaxy shows the **Fermi bubbles**, gamma-ray lobes above and below the centre, from activity a few million years ago.
> - A star passing too close to a black hole is torn apart if its **tidal radius** $r_t \approx R_*(M/M_*)^{1/3}$ lies outside the horizon, producing a **tidal disruption event**; this is only visible for $M \lesssim 10^8M_\odot$, since bigger holes swallow stars whole.

## Key Terms

[[23 Definitions#Active galactic nucleus|active galactic nucleus]], [[23 Definitions#Supermassive black hole|supermassive black hole]], [[23 Definitions#Quasar|quasar]], [[23 Definitions#Seyfert galaxy|seyfert galaxy]], [[23 Definitions#Seyfert 1|seyfert 1]], [[23 Definitions#Seyfert 2|seyfert 2]], [[23 Definitions#Radio galaxy|radio galaxy]], [[23 Definitions#FR I source|fr i source]], [[23 Definitions#FR II source|fr ii source]], [[23 Definitions#Hotspot|hotspot]], [[23 Definitions#Blazar|blazar]], [[23 Definitions#Radio-loud|radio-loud]], [[23 Definitions#Broad-line region|broad-line region]], [[23 Definitions#Narrow-line region|narrow-line region]], [[23 Definitions#Forbidden line|forbidden line]], [[23 Definitions#Dusty torus|dusty torus]], [[23 Definitions#Unified model|unified model]], [[23 Definitions#Big blue bump|big blue bump]], [[23 Definitions#Reverberation mapping|reverberation mapping]], [[23 Definitions#Megamaser|megamaser]], [[23 Definitions#Event Horizon Telescope|event horizon telescope]], [[23 Definitions#Black-hole shadow|black-hole shadow]], [[23 Definitions#M–σ relation|m–σ relation]], [[23 Definitions#Superluminal motion|superluminal motion]], [[23 Definitions#Doppler factor|doppler factor]], [[23 Definitions#Doppler boosting|doppler boosting]], [[23 Definitions#Blandford–Znajek process|blandford–znajek process]], [[23 Definitions#Soltan argument|soltan argument]], [[23 Definitions#AGN feedback|agn feedback]], [[23 Definitions#Fermi bubbles|fermi bubbles]], [[23 Definitions#Tidal disruption event|tidal disruption event]]

## Summary

Every large galaxy hosts a supermassive black hole of $10^6$–$10^{10}M_\odot$; when it accretes, its disc can outshine the whole galaxy, producing quasars, Seyferts, radio galaxies and blazars that a unified model explains by orientation, with black-hole masses from reverberation mapping ($M = fv^2R/G$, $R = c\tau$) and relativistic jets whose apparent speeds exceed $c$.

---
Worked problems are in [[23 Practice Questions]] and the chapter paper is [[23 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 23})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 23, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
