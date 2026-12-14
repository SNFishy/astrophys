---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 2
page: "eqns"
tags: ["oc/ch02", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] [[02 Simple Notes|Simple]] [[02 Derivations|Derivations]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] **Eqns** [[01 Equations|◀ 1]] [[03 Equations|3 ▶]]

# 2 · Equations

> [!hero] Chapter 2: Mapping the Sky: Positions, Distances and Brightness

> [!lede]
> Chapter 2: Mapping the Sky: Positions, Distances and Brightness

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Small-angle formula
$$ \alpha = \frac{S}{d} $$
where $\alpha$ = angular size (rad), $S$ = true size, $d$ = distance.
Use it to convert angular size to true size. The Sun ($1.39\times10^9$ m at 1 AU) subtends 0.53°.

### Diffraction limit
$$ \theta = 1.22\frac{\lambda}{D} $$
where $\theta$ = angular resolution (rad), $\lambda$ = wavelength, $D$ = aperture diameter.
Use it for the sharpest possible image. A 2.4 m telescope at 500 nm: 0.05″.

### Inverse-square law
$$ F = \frac{L}{4\pi d^2} $$
where $F$ = flux (W m⁻²), $L$ = luminosity (W), $d$ = distance (m).
Use it to link luminosity, flux and distance. The Sun at 1 AU: 1361 W m⁻².

### Magnitude difference
$$ m_1 - m_2 = -2.5\log_{10}\frac{F_1}{F_2} $$
where $m$ = apparent magnitude, $F$ = flux.
Use it to compare brightnesses. 5 magnitudes is a factor 100; 1 magnitude a factor 2.512.

### Distance modulus
$$ m - M = 5\log_{10}\left(\frac{d}{10\,\text{pc}}\right) + A $$
where $M$ = absolute magnitude, $d$ = distance, $A$ = extinction (mag).
Use it to find distances from magnitudes. $m - M = 10$ means 1 kpc (no dust).

### Parallax distance
$$ d\,(\text{pc}) = \frac{1}{p\,('')} $$
where $p$ = parallax angle in arcseconds.
Use it for nearby stars. Proxima Centauri, $p = 0.768''$: $d = 1.30$ pc.

### Radar ranging
$$ d = \frac{c\,\Delta t}{2} $$
where $\Delta t$ = round-trip echo delay, $c$ = speed of light.
Use it for Solar System distances. A 5 min echo means 0.30 AU.

### Doppler shift (non-relativistic)
$$ \frac{\Delta\lambda}{\lambda_0} = \frac{v_r}{c} $$
where $\Delta\lambda$ = observed − rest wavelength, $v_r$ = radial velocity (positive = receding).
Use it for line-of-sight speeds. Hα shifted by 0.10 nm: 46 km s⁻¹.

### Transverse velocity
$$ v_t = 4.74\,\mu\,d $$
where $v_t$ in km s⁻¹, $\mu$ = proper motion (″/yr), $d$ = distance (pc).
Use it with $v_r$ for the space velocity $v = \sqrt{v_r^2 + v_t^2}$.

### Colour excess and extinction
$$ A_V \approx 3.1\,E(B-V) $$
where $E(B-V)$ = colour excess (mag), $A_V$ = visual extinction (mag).
Use it to correct magnitudes for dust.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
