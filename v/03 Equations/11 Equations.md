---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 11
page: "eqns"
tags: ["oc/ch11", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] [[11 Simple Notes|Simple]] [[11 Derivations|Derivations]] [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] **Eqns** [[10 Equations|◀ 10]] [[12 Equations|12 ▶]]

# 11 · Equations

> [!hero] Chapter 11: The Properties of Stars

> [!lede]
> Chapter 11: The Properties of Stars

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Luminosity from flux and distance
$$ L = 4\pi d^2F $$
where $d$ = distance, $F$ = measured flux.
Use it once parallax gives the distance. $F = 10^{-9}$ W m⁻², $d = 10$ pc: $1.1\times10^{27}$ W.

### Stefan–Boltzmann law for a star
$$ L = 4\pi R^2\sigma T_\text{eff}^4 $$
where $R$ = radius, $T_\text{eff}$ = effective temperature.
Use it to find stellar radii. Sirius: $25\,L_\odot$.

### Solar-unit form
$$ \frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2\left(\frac{T}{5800\text{ K}}\right)^4 $$
where quantities are relative to the Sun.
Use it for quick ratios. $T = 3500$ K, $L = 10^5\,L_\odot$: $R \approx 870\,R_\odot$.

### HR diagram in logs
$$ \log L = \log(4\pi\sigma) + 2\log R + 4\log T $$
where all quantities are in consistent units.
Use it to draw lines of constant radius. Slope 4 in $\log L$–$\log T$.

### Absolute magnitude
$$ M = m - 5\log_{10}\left(\frac{d}{10\text{ pc}}\right) $$
where $m$ = apparent magnitude, $d$ = distance.
Use it for HR diagrams in magnitudes. $m = 5$ at 100 pc: $M = 0$.

### Kepler's third law for binaries
$$ a^3 = \frac{G(m_1 + m_2)}{4\pi^2}P^2, \qquad a = a_1 + a_2 $$
where $a$ = semimajor axis of the relative orbit, $P$ = period.
Use it to find total mass. Alpha Cen: $1.98\,M_\odot$.

### Mass ratio
$$ \frac{m_1}{m_2} = \frac{a_2}{a_1} = \frac{v_2}{v_1} $$
where $a_i$, $v_i$ = orbit sizes and speeds about the centre of mass.
Use it to split the total mass. 24.4 and 414 km s⁻¹: $q = 0.059$.

### Observed orbital speed
$$ v_\text{obs} = \frac{2\pi a\sin i}{P} $$
where $i$ = inclination.
Use it to turn velocity curves into orbit sizes. Edge-on: $\sin i = 1$.

### Mass function
$$ f(m_2) = \frac{m_2^3\sin^3 i}{(m_1 + m_2)^2} = \frac{Pv_1^3}{2\pi G} $$
where $v_1$ = visible star's speed amplitude.
Use it to set a minimum companion mass. A large $f$ suggests a black hole.

### Mass–luminosity and lifetime
$$ L \propto M^{3.5}, \qquad t_\text{MS} \approx 10\text{ Gyr}\left(\frac{M}{M_\odot}\right)^{-2.5} $$
where $M$ = stellar mass.
Use it for main-sequence stars. $M = 10\,M_\odot$: $L \approx 3000\,L_\odot$, $t \approx 30$ Myr.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
