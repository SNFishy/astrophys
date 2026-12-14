---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 11
page: "source"
tags: ["oc/ch11", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> **Source** [[11 Simple Notes|Simple]] [[11 Derivations|Derivations]] [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Source Notes|◀ 10]] [[12 Source Notes|12 ▶]]

# 11 · The Properties of Stars

> [!lede]
> The full notes for chapter 11, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 11, strip: true})
```

> [!hero] Chapter 11 · Source Notes
> Written for this site in plain words from Winn lecture 13; Norton §2.8–2.9, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 11})
```

## Contents
[[#11.1 Measuring luminosity, temperature and radius|11.1]] · [[#11.2 The Hertzsprung–Russell diagram|11.2]] · [[#11.3 Luminosity classes|11.3]] · [[#11.4 Nearest stars versus brightest stars|11.4]] · [[#11.5 Binary stars|11.5]] · [[#11.6 The two-body problem|11.6]] · [[#11.7 Weighing stars in practice|11.7]] · [[#11.8 Mass on the main sequence|11.8]]

## 11.1 Measuring luminosity, temperature and radius

> [!sec]- Read 11.1
> - **Luminosity**: measure the distance $d$ (for example by parallax) and the flux $F$, then $L = 4\pi d^2F$.
> - **Effective temperature**: from the spectral class (line strengths) or, more cheaply, from a **colour index** such as $B - V$.
> - **Radius**: stars are close to blackbodies, so $L = 4\pi R^2\sigma T_\text{eff}^4$ gives $R$. In solar units $\dfrac{L}{L_\odot} = \left(\dfrac{R}{R_\odot}\right)^2\left(\dfrac{T}{5800\text{ K}}\right)^4$.
> - Example: Sirius ($R = 1.7\,R_\odot$, $T = 9940$ K) has $L \approx 25\,L_\odot$.


## 11.2 The Hertzsprung–Russell diagram

> [!sec]- Read 11.2
> - A plot of luminosity (or absolute magnitude) against temperature (or spectral class, or colour), first drawn by **Hertzsprung** (1911) and **Russell** (1913). Both axes are logarithmic and, by tradition, **temperature increases to the left**.
> - Taking logs of $L = 4\pi R^2\sigma T^4$: $\log L = \log(4\pi\sigma) + 2\log R + 4\log T$. Lines of constant radius are straight diagonal lines.
> - Regions:
>   - **Main sequence**: a diagonal band from hot, luminous stars (upper left) to cool, faint stars (lower right), holding about 90% of stars, because stars spend most of their lives there fusing hydrogen. Upper main sequence stars are up to about 10 $R_\odot$; lower ones are the Sun's size or smaller.
>   - **Giants** and **supergiants**: cool but very luminous, so very large (10–1000 $R_\odot$), in the upper right.
>   - **White dwarfs**: hot but faint, so tiny (about Earth-sized), in the lower left.
> - Among the 1000 brightest stars (3000–30 000 K, about $\tfrac13$ to $10^5\,L_\odot$) the Sun is one of the least luminous.
> - The traditional HR diagram plots absolute visual magnitude $M_V$ against $B - V$. A small $B - V$ means blue and hot; a large one red and cool. Vega has $B - V = 0$ and the Sun 0.66.
> - For a **star cluster**, all stars are at the same distance, so apparent magnitudes can be plotted directly: $m - M$ is the same for all.


## 11.3 Luminosity classes

> [!sec]- Read 11.3
> - The full **MK classification** adds a Roman numeral luminosity class, read from line widths (giants have narrower lines because of lower atmospheric density):
>
> | Class | Meaning |
> |---|---|
> | Ia, Ib | supergiants |
> | II | bright giants |
> | III | giants |
> | IV | subgiants |
> | V | main sequence (dwarfs) |
> | VI | subdwarfs |
> | VII | white dwarfs |
>
> - The Sun is a **G2 V** star; Betelgeuse is M1–2 Ia.


## 11.4 Nearest stars versus brightest stars

> [!sec]- Read 11.4
> - In any volume of space, small, faint red dwarfs are most common; luminous stars are rare.
> - But luminous stars can be seen from far away, so they dominate the naked-eye sky: famous stars such as Betelgeuse, Arcturus and Aldebaran are giants, while most of the nearest stars need a telescope. This is a **selection effect** (Malmquist bias).


## 11.5 Binary stars

> [!sec]- Read 11.5
> - About half of the points of light in the sky are binary or multiple stars.
> - Types: **visual binaries** (both stars seen separately), **spectroscopic binaries** (two sets of Doppler-shifting lines in one spectrum), and **eclipsing binaries** (dips in brightness as one star passes in front of the other).
> - **Algol** in Perseus dims by about 30% every 2.9 days for about 10 hours: an eclipsing binary.


## 11.6 The two-body problem

> [!sec]- Read 11.6
> - Each star obeys $m\ddot{\vec r} = \vec F$ with equal and opposite forces (Newton's third law). Adding the equations shows that the **centre of mass** $\vec R_\text{com} = (m_1\vec r_1 + m_2\vec r_2)/(m_1 + m_2)$ does not accelerate.
> - Working from the centre of mass and subtracting the equations gives, for the separation $\vec r = \vec r_2 - \vec r_1$:
>   $\ddot{\vec r} = -\dfrac{G(m_1 + m_2)}{r^2}\hat r$.
>   This is the one-body problem with the total mass, so **Kepler's laws hold** for the relative orbit:
>   $a^3 = \dfrac{G(m_1 + m_2)}{4\pi^2}P^2$, with $a = a_1 + a_2$.
> - Each star moves on its own ellipse about the centre of mass: $\vec r_1 = -\dfrac{m_2}{m_1 + m_2}\vec r$ and $\vec r_2 = \dfrac{m_1}{m_1 + m_2}\vec r$. They are always on opposite sides.
> - **Mass ratio**: $\dfrac{m_1}{m_2} = \dfrac{a_2}{a_1} = \dfrac{v_2}{v_1}$. The heavier star moves less and more slowly; momenta are equal and opposite.
> - So the period and orbit size give the **total mass**, and the ratio of orbit sizes or speeds gives the **mass ratio**: together, both masses.


## 11.7 Weighing stars in practice

> [!sec]- Read 11.7
> - **Visual binary** example: Alpha Centauri A and B, 1.31 pc away, are 8.0″ and 9.7″ from their centre of mass with period 80.1 yr. So $a_1 = 1.58\times10^{12}$ m, $a_2 = 1.91\times10^{12}$ m, total mass $1.98\,M_\odot$, mass ratio 1.21: $1.08\,M_\odot$ and $0.90\,M_\odot$.
> - **Spectroscopic binaries**: the Doppler shift gives radial velocities, $\Delta\lambda/\lambda = v_r/c$. For circular orbits the measured speeds are $v_{1,2} = 2\pi a_{1,2}\sin i/P$. The inclination $i$ ($90°$ = edge-on) is usually unknown, so we get $m\sin^3 i$.
> - **Mass function** when only one star's lines are seen: $f(m_2) = \dfrac{m_2^3\sin^3i}{(m_1 + m_2)^2} = \dfrac{Pv_1^3}{2\pi G}$, a lower limit on the unseen companion's mass. Used to prove that some X-ray binaries contain black holes.
> - **Eclipsing spectroscopic binaries** are the gold standard: eclipses mean $i \approx 90°$, so the masses follow exactly, and the eclipse timings give the stars' radii (duration times orbital speed). Masses and radii can be measured to within a few per cent.


## 11.8 Mass on the main sequence

> [!sec]- Read 11.8
> - Stellar masses range from about $0.08\,M_\odot$ (below which hydrogen cannot fuse) to over $100\,M_\odot$.
> - Along the main sequence, more massive stars are hotter, bigger and much more luminous. The **mass–luminosity relation** is roughly $L \propto M^{3.5}$ (steeper than $M^3$, less than $M^4$, over most of the range).
> - Main-sequence lifetime $t \propto M/L \propto M^{-2.5}$: about 10 Gyr for the Sun, only a few Myr for a 30 $M_\odot$ star.
> - Mass is the single property that mainly determines where a star sits on the main sequence and how it will evolve.

## Key Terms

[[11 Definitions#Luminosity|luminosity]], [[11 Definitions#Effective temperature|effective temperature]], [[11 Definitions#Colour index|colour index]], [[11 Definitions#Hertzsprung–Russell diagram|hertzsprung–russell diagram]], [[11 Definitions#Main sequence|main sequence]], [[11 Definitions#Giant star|giant star]], [[11 Definitions#Supergiant|supergiant]], [[11 Definitions#White dwarf|white dwarf]], [[11 Definitions#Red dwarf|red dwarf]], [[11 Definitions#Luminosity class|luminosity class]], [[11 Definitions#MK classification|mk classification]], [[11 Definitions#Star cluster|star cluster]], [[11 Definitions#Malmquist bias|malmquist bias]], [[11 Definitions#Binary star|binary star]], [[11 Definitions#Visual binary|visual binary]], [[11 Definitions#Spectroscopic binary|spectroscopic binary]], [[11 Definitions#Double-lined binary|double-lined binary]], [[11 Definitions#Eclipsing binary|eclipsing binary]], [[11 Definitions#Algol|algol]], [[11 Definitions#Two-body problem|two-body problem]], [[11 Definitions#Centre of mass|centre of mass]], [[11 Definitions#Relative orbit|relative orbit]], [[11 Definitions#Mass ratio|mass ratio]], [[11 Definitions#Radial velocity curve|radial velocity curve]], [[11 Definitions#Inclination|inclination]], [[11 Definitions#Mass function|mass function]], [[11 Definitions#Mass–luminosity relation|mass–luminosity relation]], [[11 Definitions#Main-sequence lifetime|main-sequence lifetime]], [[11 Definitions#Hydrogen-burning limit|hydrogen-burning limit]]

## Summary

Distance and flux give luminosity, spectra give temperature, and $L = 4\pi R^2\sigma T^4$ gives radius; plotted on the Hertzsprung–Russell diagram most stars lie on the main sequence, and binary stars, through Kepler's third law with the total mass and the speed ratio $v_1/v_2 = m_2/m_1$, are how we weigh them.

---
Worked problems are in [[11 Practice Questions]] and the chapter paper is [[11 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 11})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
