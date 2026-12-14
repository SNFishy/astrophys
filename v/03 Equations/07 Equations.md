---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 7
page: "eqns"
tags: ["oc/ch07", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] [[07 Derivations|Derivations]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] **Eqns** [[06 Equations|◀ 6]] [[08 Equations|8 ▶]]

# 7 · Equations

> [!hero] Chapter 7: Planets Around Other Stars

> [!lede]
> Chapter 7: Planets Around Other Stars

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Centre of mass condition
$$ m_\star a_\star = m_pa_p $$
where $a_\star$, $a_p$ = orbital radii of star and planet about the centre of mass.
Use it to find how far the star moves. Jupiter moves the Sun 0.005 AU.

### Radial velocity amplitude (circular orbit)
$$ K = \frac{2\pi a_\star\sin I}{P} \approx \left(\frac{2\pi G}{P}\right)^{1/3}\frac{m_p\sin I}{m_\star^{2/3}} $$
where $P$ = period, $I$ = inclination, $m_\star \gg m_p$.
Use it to get the minimum mass from a Doppler curve. Earth–Sun: 9 cm s⁻¹.

### Radial velocity scaling
$$ K \approx 9\text{ cm s}^{-1}\left(\frac{P}{1\text{ yr}}\right)^{-1/3}\left(\frac{m_\star}{M_\odot}\right)^{-2/3}\frac{m_p\sin I}{M_\oplus} $$
where masses are in solar and Earth units.
Use it for quick estimates. 318 Earth masses at 11.9 yr: 12.5 m s⁻¹.

### Doppler shift
$$ \frac{\Delta\lambda}{\lambda} = \frac{v_r}{c} $$
where $v_r$ = radial velocity.
Use it to convert a stellar wobble to a wavelength shift. 9 cm s⁻¹: $3\times10^{-10}$.

### Transit depth
$$ \frac{\Delta F}{F} = \left(\frac{R_p}{R_\star}\right)^2 $$
where $R_p$ = planet radius, $R_\star$ = star radius.
Use it to find a planet's radius. Earth–Sun: $8.4\times10^{-5}$.

### Transit probability
$$ p \approx \frac{R_\star}{a} $$
where $a$ = orbital radius.
Use it to know how many stars to survey. Earth–Sun: 1/215.

### Maximum transit duration
$$ t_\text{max} \approx \frac{2R_\star}{v_p} = 13\text{ h}\left(\frac{P}{1\text{ yr}}\right)^{1/3}\left(\frac{\rho_\star}{\rho_\odot}\right)^{-1/3} $$
where $v_p$ = orbital speed, $\rho_\star$ = stellar mean density.
Use it to plan observations. Earth: 13 h.

### Astrometric wobble
$$ \alpha = \frac{a_\star}{d} = \frac{m_p}{m_\star}\frac{a}{d} $$
where $d$ = distance; $\alpha$ in arcsec if $a$ in AU and $d$ in pc.
Use it for astrometric detection. Jupiter at 10 pc: 0.5 mas.

### Habitable zone scaling
$$ a_\text{HZ} \approx 1\text{ AU}\sqrt{\frac{L}{L_\odot}} $$
where $L$ = stellar luminosity.
Use it to locate liquid-water orbits. $L = 0.01\,L_\odot$: 0.1 AU.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
