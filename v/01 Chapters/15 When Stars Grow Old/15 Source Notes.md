---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "source"
tags: ["oc/ch15", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> **Source** [[15 Simple Notes|Simple]] [[15 Derivations|Derivations]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Source Notes|◀ 14]] [[16 Source Notes|16 ▶]]

# 15 · When Stars Grow Old

> [!lede]
> The full notes for chapter 15, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 15, strip: true})
```

> [!hero] Chapter 15 · Source Notes
> Written for this site in plain words from Winn lecture 18; Norton §2.10, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 15})
```

## Contents
[[#15.1 Star formation|15.1]] · [[#15.2 The core's path: density against temperature|15.2]] · [[#15.3 Degeneracy and radiation zones|15.3]] · [[#15.4 Fates decided by mass|15.4]] · [[#15.5 What we see at the surface: a Sun-like star|15.5]] · [[#15.6 Massive stars|15.6]] · [[#15.7 Star clusters as clocks|15.7]]

## 15.1 Star formation

> [!sec]- Read 15.1
> - Stars form in cold, dense **molecular clouds** (dark nebulae) of hydrogen and helium with a little dust. Clouds can be stable for millions of years until a compression (a cloud collision or a nearby supernova) makes a region too dense.
> - The region collapses if its gravity beats its thermal pressure. The minimum mass that can collapse is the **Jeans mass**, of order $M_J \sim \left(\dfrac{kT}{G\mu m_H}\right)^{3/2}\rho^{-1/2}$: cold, dense clouds collapse most easily.
> - The collapsing cloud **fragments** into clumps of different sizes, giving stars of many masses (a cluster). Low-mass stars are far more common than high-mass ones.
> - A **protostar** contracts and heats (virial theorem) for millions of years, often surrounded by a disc, until its centre reaches about $10^7$ K and hydrogen ignites.
> - On the HR diagram, a contracting Sun-like protostar first descends at nearly constant $T_\text{eff}$ of 3000–4000 K (fully convective, the **Hayashi track**), then moves left to hotter temperatures as its interior becomes radiative, reaching the **zero-age main sequence** after about 10–50 million years.


## 15.2 The core's path: density against temperature

> [!sec]- Read 15.2
> - Track a star's core on a log–log plot of central density $\rho_c$ against central temperature $T_c$. The Sun's core is at about $10^2$ g cm⁻³ (more precisely 150) and $10^7$ K.
> - **Ignition lines** are nearly vertical: hydrogen at $10^7$ K, helium at $10^8$ K (higher charge, higher barrier), carbon and oxygen at about $10^9$ K, and heavier elements hotter still.
> - Energy is lost slowly, so the star stays in **quasi-equilibrium**: it adjusts its structure in hours while its fuel changes over millions of years.
> - Hydrostatic balance with gas pressure gives $T_c \propto M/R$. Cubing and writing $M/R^3 \propto \rho_c$: $\rho_c \propto T_c^3/M^2$, i.e. $\log\rho_c = 3\log T_c - 2\log M + $ const. **The core moves along a line of slope 3**, and lower-mass stars lie on higher lines.
> - The cycle: contract and heat until ignition → pause while fuel lasts → fuel exhausted → contract and heat to the next ignition.
> - Each later stage is shorter: helium burning releases only about a tenth as much energy per kilogram as hydrogen burning, and later fuels less still while luminosity grows.


## 15.3 Degeneracy and radiation zones

> [!sec]- Read 15.3
> - **Degeneracy boundary**: equate $\hbar^2n^{5/3}/m_e \propto \rho^{5/3}$ with gas pressure $\propto \rho T$: $\rho \propto T^{3/2}$ (slope 3/2). It runs from about $10^2$ g cm⁻³ at $10^6$ K to about $10^8$ g cm⁻³ at $10^{10}$ K. Above it, degeneracy pressure dominates.
> - At densities above about $10^7$ g cm⁻³, electrons are relativistic, $P \propto \rho^{4/3}$, so the boundary becomes $\rho \propto T^3$ (slope 3): a **kink**.
> - **Radiation pressure** $P_\text{rad} = \tfrac13aT^4 = \dfrac{4\sigma}{3c}T^4$ beats gas pressure where $\rho \propto T^3$ is low enough: the lower-right of the diagram. Stars supported mainly by radiation pressure are unstable, which is why stars above about 100 $M_\odot$ are almost never found.


## 15.4 Fates decided by mass

> [!sec]- Read 15.4
> - **Very low mass** ($< 0.08\,M_\odot$): the track lies high and enters the degeneracy zone before reaching $10^7$ K. Contraction halts without hydrogen ignition: a **brown dwarf**, which simply cools.
> - **About 1 $M_\odot$**: ignites hydrogen, then helium, but after helium the core enters the degeneracy zone before reaching carbon ignition. Degeneracy pressure supports it forever: a **white dwarf**, which then moves left (cooling at fixed density).
> - **Chandrasekhar mass**: the track that just grazes the kink in the degeneracy boundary. More massive cores never become degenerate.
> - **High mass** (core above 1.4 $M_\odot$, from stars above about 8 $M_\odot$): the track passes below the degeneracy zone, igniting carbon, neon, oxygen and silicon, ever faster, until the core is **iron and nickel** at nearly $10^{10}$ K. Fusion beyond iron absorbs energy, so the core collapses in less than a second.
> - **Mass loss** complicates things: stars lose much of their mass as giants, so stars up to about 8 $M_\odot$ initially can still end as white dwarfs below 1.4 $M_\odot$.


## 15.5 What we see at the surface: a Sun-like star

> [!sec]- Read 15.5
> - **Main sequence**: about 10 Gyr of core hydrogen burning, slowly brightening.
> - **Subgiant and red giant branch**: when the inner 10% of the mass is helium, fusion moves to a **hydrogen-burning shell** around an inert, contracting helium core. The shell grows hotter and denser, pumping energy into the envelope, which swells: the star becomes a **red giant**, a dense hot core inside a huge cool envelope.
> - **Helium flash**: in stars like the Sun the helium core is nearly degenerate, so when it reaches $10^8$ K helium ignites explosively. Degenerate gas does not expand when heated, so the burning runs away until degeneracy is lifted.
> - **Horizontal branch**: steady core helium burning, with hydrogen still burning in a shell. The star shrinks and fades somewhat from the red giant tip: a "helium main sequence" at higher luminosity.
> - **Asymptotic giant branch (AGB)**: when core helium runs out, the star burns helium and hydrogen in shells around an inert carbon–oxygen core and swells again, more than before. The Sun will reach about 200 times its present radius, engulfing Mercury and Venus and possibly Earth, at about 2000 times its present luminosity.
> - **Mass loss**: strong winds and pulsations remove the envelope; a Sun-like star loses about half its mass. The envelope becomes a **planetary nebula**; the exposed core becomes a **white dwarf**.


## 15.6 Massive stars

> [!sec]- Read 15.6
> - Evolve across the top of the HR diagram as **supergiants**, alternating between blue and red supergiant phases.
> - Successive burning stages build an **onion-skin structure**: shells of H, He, C, Ne, O and Si around an iron core.
> - Stages accelerate dramatically. For a 25 $M_\odot$ star: hydrogen about 7 Myr, helium about 0.5 Myr, carbon centuries, neon about a year, oxygen months, silicon about a day.
> - Main-sequence lifetimes: 10 Gyr for the Sun, a few Myr for 30 $M_\odot$.
> - The iron core grows to the Chandrasekhar mass and collapses, producing a **core-collapse supernova** (next chapter).


## 15.7 Star clusters as clocks

> [!sec]- Read 15.7
> - All stars in a cluster formed together, at the same distance and with the same composition, so their HR diagram is a snapshot of stars of different masses at one age.
> - Massive stars leave the main sequence first. The **main-sequence turn-off** moves down the main sequence with time.
> - The cluster's age is the main-sequence lifetime of stars at the turn-off: $t \approx 10\text{ Gyr}\,(M_\text{TO}/M_\odot)^{-2.5}$.
> - Young **open clusters** (such as the Pleiades) still have blue main-sequence stars; old **globular clusters** have turn-offs below the Sun's mass, with ages of 10–13 Gyr, and show prominent red giant and horizontal branches.

## Key Terms

[[15 Definitions#Molecular cloud|molecular cloud]], [[15 Definitions#Jeans mass|jeans mass]], [[15 Definitions#Fragmentation|fragmentation]], [[15 Definitions#Protostar|protostar]], [[15 Definitions#Hayashi track|hayashi track]], [[15 Definitions#Zero-age main sequence|zero-age main sequence]], [[15 Definitions#Quasi-equilibrium|quasi-equilibrium]], [[15 Definitions#Ignition temperature|ignition temperature]], [[15 Definitions#Degeneracy boundary|degeneracy boundary]], [[15 Definitions#Radiation-pressure dominated|radiation-pressure dominated]], [[15 Definitions#Shell burning|shell burning]], [[15 Definitions#Subgiant|subgiant]], [[15 Definitions#Red giant branch|red giant branch]], [[15 Definitions#Helium flash|helium flash]], [[15 Definitions#Horizontal branch|horizontal branch]], [[15 Definitions#Asymptotic giant branch|asymptotic giant branch]], [[15 Definitions#Stellar wind|stellar wind]], [[15 Definitions#Mass loss|mass loss]], [[15 Definitions#Supergiant|supergiant]], [[15 Definitions#Onion-skin structure|onion-skin structure]], [[15 Definitions#Iron core|iron core]], [[15 Definitions#Core collapse|core collapse]], [[15 Definitions#Main-sequence turn-off|main-sequence turn-off]], [[15 Definitions#Open cluster|open cluster]], [[15 Definitions#Globular cluster|globular cluster]], [[15 Definitions#Initial mass|initial mass]]

## Summary

A star's core contracts and heats along $\rho_c \propto T_c^3/M^2$, pausing at each ignition temperature ($10^7$ K for hydrogen, $10^8$ K for helium, $10^9$ K for carbon); low-mass cores run into the degeneracy zone and become brown dwarfs or white dwarfs, while cores above the Chandrasekhar mass burn all the way to iron and collapse, and on the HR diagram this appears as main sequence, red giant, horizontal branch, asymptotic giant and white dwarf.

---
Worked problems are in [[15 Practice Questions]] and the chapter paper is [[15 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 15})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
