---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 2
page: "source"
tags: ["oc/ch02", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> **Source** [[02 Simple Notes|Simple]] [[02 Derivations|Derivations]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Source Notes|◀ 1]] [[03 Source Notes|3 ▶]]

# 2 · Mapping the Sky: Positions, Distances and Brightness

> [!lede]
> The full notes for chapter 2, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 2, strip: true})
```

> [!hero] Chapter 2 · Source Notes
> Written for this site in plain words from Winn lecture 3; Norton §1.11, §2.3, §2.5–2.7 and §3.3, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 2, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 2})
```

## Contents
[[#2.1 The celestial sphere and angles|2.1]] · [[#2.2 Angular resolution|2.2]] · [[#2.3 Flux, luminosity and the inverse-square law|2.3]] · [[#2.4 The magnitude scale|2.4]] · [[#2.5 Colours and extinction|2.5]] · [[#2.6 Motions of stars|2.6]] · [[#2.7 The distance ladder|2.7]]

## 2.1 The celestial sphere and angles

> [!sec]- Read 2.1
> - We see objects projected onto an imaginary **celestial sphere** centred on Earth. Directions are given by two angles, like latitude and longitude on Earth:
>   - **Declination** (δ): angle north (+) or south (−) of the **celestial equator**, from −90° to +90°.
>   - **Right ascension** (α): measured eastwards along the celestial equator from the **vernal equinox**, in hours (0–24 h, 1 h = 15°).
> - Local coordinates are **altitude** (angle above the horizon) and **azimuth** (bearing round the horizon); they change as Earth rotates.
> - Angles: 1° = 60 arcminutes (′); 1′ = 60 arcseconds (″). In radians, $1'' = 4.85\times10^{-6}$ rad, and $1\text{ rad} = 206\,265''$.
> - **Small-angle approximation**: for an object of size $S$ at distance $d$, its angular size is $\alpha \approx S/d$ (radians). The Moon and Sun are both about 0.5° across.
> - Angle alone cannot tell a small nearby object from a huge distant one: we need the distance.


## 2.2 Angular resolution

> [!sec]- Read 2.2
> - Light is a wave, so a telescope of diameter $D$ cannot focus a point source to a point. It makes a blob, the **Airy disc**, of angular radius $\theta \approx 1.22\lambda/D$: the **diffraction limit**.
> - A rough argument: two directions can only be told apart when the tilt puts a crest at one side of the aperture and a trough at the other, $\Delta\theta \sim \lambda/2D$; the full calculation gives $1.22\lambda/D$.
> - Ground-based images are also blurred by the turbulent atmosphere (**seeing**) to about 0.5–1″ even at good sites.


## 2.3 Flux, luminosity and the inverse-square law

> [!sec]- Read 2.3
> - **Luminosity** $L$ is the total power emitted (W). **Flux** $F$ is the power received per unit area (W m⁻²).
> - Light spreads over a sphere of area $4\pi d^2$, so $F = L/4\pi d^2$: the **inverse-square law**.
> - Measuring $F$ does not give $L$ unless $d$ is known, and vice versa: a bright star may be luminous and far, or faint and near.
> - For a **standard candle** of known $L$: $d = \sqrt{L/4\pi F}$.


## 2.4 The magnitude scale

> [!sec]- Read 2.4
> - Hipparchus ranked naked-eye stars from 1st (brightest) to 6th magnitude. Pogson (1856) made it precise: a difference of **5 magnitudes is a factor of exactly 100 in flux**, so 1 magnitude is a factor of $100^{1/5} = 2.512$.
> - **Apparent magnitude**: $m_1 - m_2 = -2.5\log_{10}(F_1/F_2)$. **Larger magnitude means fainter.** Very bright objects have negative magnitudes: Sirius −1.5, Venus up to −4.6, full Moon −12.7, Sun −26.7.
> - **Absolute magnitude** $M$ is the apparent magnitude a star would have at 10 pc, so it measures luminosity. The Sun has $M_V = +4.83$.
> - **Distance modulus**: $m - M = 5\log_{10}(d/10\,\text{pc})$. It is 0 at 10 pc and rises by 5 for every factor of 10 in distance.
> - **Bolometric** magnitude counts all wavelengths; magnitudes through filters (U, B, V, R, I) count part of the spectrum.


## 2.5 Colours and extinction

> [!sec]- Read 2.5
> - The **colour index** $B - V$ compares magnitudes in blue and visual filters. Hot blue stars have small or negative $B-V$; cool red stars have large positive $B-V$. It measures temperature without knowing the distance.
> - **Interstellar dust** absorbs and scatters starlight: **extinction** $A$ (in magnitudes) makes stars fainter, so $m - M = 5\log_{10}(d/10\,\text{pc}) + A$.
> - Dust scatters blue light more than red, so stars also look redder: **interstellar reddening**, measured by the **colour excess** $E(B-V) = (B-V)_\text{obs} - (B-V)_0$. In the Galaxy $A_V \approx 3.1\,E(B-V)$.
> - Extinction in the plane of the Milky Way is roughly 1–2 magnitudes per kpc in visible light.


## 2.6 Motions of stars

> [!sec]- Read 2.6
> - **Radial velocity** $v_r$ (along the line of sight) comes from the **Doppler shift** of spectral lines: $\Delta\lambda/\lambda = v_r/c$ for $v \ll c$. Red shift (longer wavelength) means receding; blue shift means approaching.
> - **Proper motion** μ is the slow angular drift of a star across the sky, in arcseconds per year. Converted to a speed it gives the **transverse velocity** $v_t = 4.74\,\mu d$ km s⁻¹ (μ in ″/yr, d in pc).
> - The **space velocity** is $v = \sqrt{v_r^2 + v_t^2}$. Barnard's Star has the largest proper motion, 10.4″ per year.


## 2.7 The distance ladder

> [!sec]- Read 2.7
> Each rung calibrates the next.
>
> | Rung | Method | Reach |
> |---|---|---|
> | 1 | **Radar ranging**: echo delay $\Delta t = 2d/c$ | Solar System (sets the AU) |
> | 2 | **Trigonometric parallax**: $d\,(\text{pc}) = 1/p\,('')$ | about 10 kpc with Gaia |
> | 3 | **Main-sequence fitting** of star clusters | across the Galaxy |
> | 4 | **Cepheid variables**: period–luminosity relation | about 50 Mpc |
> | 5 | **Tully–Fisher** and other galaxy relations | about 100 Mpc |
> | 6 | **Type Ia supernovae**: standard explosions | several Gpc |
> | 7 | **Hubble's law**: $v = H_0 d$ | the whole observable Universe |
>
> - **Radar**: the echo from Venus or Mars gives distances to a few parts in $10^{10}$, but the echo strength falls as $1/d^4$, so it only works nearby.
> - **Parallax**: as Earth orbits, a nearby star traces a small ellipse against distant stars. The parallax angle $p$ is half the yearly shift; $d = 1\text{ AU}/p$, so $d$ in parsecs is $1/p$ in arcseconds. Hipparcos reached milliarcseconds; **Gaia** (launched 2013) measures parallaxes near $10^{-4}$″ and maps the Galaxy out to about 10 kpc.
> - **Main-sequence fitting**: plot a cluster's colour–magnitude diagram, slide its main sequence vertically onto a calibrated one; the shift is the distance modulus.
> - **Cepheids**: pulsating supergiant stars with periods of days to weeks. **Henrietta Leavitt** (1912) found that longer-period Cepheids are more luminous. Measure the period, read off $L$, then use $F$ to get $d$. Hubble used them in 1923–24 to show that the Andromeda "nebula" is a separate galaxy.
> - **Tully–Fisher**: a spiral galaxy's luminosity rises steeply with its rotation speed ($L \propto v^4$ roughly), measured from the width of its 21 cm line.
> - **Type Ia supernovae**: exploding white dwarfs, as bright as about $5\times10^9\,L_\odot$ at peak. Brighter ones fade more slowly, so the light-curve shape gives the peak luminosity to a few per cent.
> - **Hubble's law**: distant galaxies recede with $v = H_0d$, $H_0 \approx 70$ km s⁻¹ Mpc⁻¹, so redshift gives distance.

## Key Terms

[[02 Definitions#Celestial sphere|celestial sphere]], [[02 Definitions#Celestial equator|celestial equator]], [[02 Definitions#Declination|declination]], [[02 Definitions#Right ascension|right ascension]], [[02 Definitions#Vernal equinox|vernal equinox]], [[02 Definitions#Altitude|altitude]], [[02 Definitions#Azimuth|azimuth]], [[02 Definitions#Arcsecond|arcsecond]], [[02 Definitions#Small-angle approximation|small-angle approximation]], [[02 Definitions#Diffraction limit|diffraction limit]], [[02 Definitions#Airy disc|airy disc]], [[02 Definitions#Seeing|seeing]], [[02 Definitions#Luminosity|luminosity]], [[02 Definitions#Flux|flux]], [[02 Definitions#Inverse-square law|inverse-square law]], [[02 Definitions#Standard candle|standard candle]], [[02 Definitions#Apparent magnitude|apparent magnitude]], [[02 Definitions#Absolute magnitude|absolute magnitude]], [[02 Definitions#Distance modulus|distance modulus]], [[02 Definitions#Bolometric magnitude|bolometric magnitude]], [[02 Definitions#Colour index|colour index]], [[02 Definitions#Extinction|extinction]], [[02 Definitions#Interstellar reddening|interstellar reddening]], [[02 Definitions#Colour excess|colour excess]], [[02 Definitions#Radial velocity|radial velocity]], [[02 Definitions#Proper motion|proper motion]], [[02 Definitions#Transverse velocity|transverse velocity]], [[02 Definitions#Radar ranging|radar ranging]], [[02 Definitions#Trigonometric parallax|trigonometric parallax]], [[02 Definitions#Cepheid variable|cepheid variable]], [[02 Definitions#Period–luminosity relation|period–luminosity relation]], [[02 Definitions#Main-sequence fitting|main-sequence fitting]], [[02 Definitions#Tully–Fisher relation|tully–fisher relation]], [[02 Definitions#Type Ia supernova|type ia supernova]], [[02 Definitions#Distance ladder|distance ladder]]

## Summary

Positions on the sky are angles on the celestial sphere, but distances need a ladder of methods (radar, parallax, Cepheids, Type Ia supernovae, Hubble's law), and brightness is measured as flux or on the backwards, logarithmic magnitude scale.

---
Worked problems are in [[02 Practice Questions]] and the chapter paper is [[02 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 2})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 2, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
