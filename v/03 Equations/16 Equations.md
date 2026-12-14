---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 16
page: "eqns"
tags: ["oc/ch16", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] [[16 Derivations|Derivations]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] **Eqns** [[15 Equations|◀ 15]] [[17 Equations|17 ▶]]

# 16 · Equations

> [!hero] Chapter 16: Supernovae, Neutron Stars and Pulsars

> [!lede]
> Chapter 16: Supernovae, Neutron Stars and Pulsars

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Free-fall time of a collapsing core
$$ t_\text{ff} \sim \sqrt{\frac{R^3}{2GM}} $$
where $R$ = core radius, $M$ = core mass.
Use it for collapse timescales. Earth-sized core of $5\,M_\odot$: 0.5 s.

### Gravitational binding energy of a neutron star
$$ E \sim \frac{GM^2}{R} $$
where $M$ = neutron star mass, $R$ = radius.
Use it for supernova energy budgets. $1.4\,M_\odot$, 10 km: $5\times10^{46}$ J.

### Neutron star radius scaling
$$ R_\text{NS} \sim R_\text{WD}\frac{m_e}{m_n} $$
where $m_e$, $m_n$ = electron and neutron masses.
Use it to estimate neutron star sizes. 6000 km × 1/1800: about 3 km (real: 10 km).

### Spin-up by collapse
$$ \omega_f = \omega_i\left(\frac{R_i}{R_f}\right)^2, \qquad P_f = P_i\left(\frac{R_f}{R_i}\right)^2 $$
where $R_i$, $R_f$ = initial and final radii.
Use it for newborn pulsar periods. 1 day, $10^4$ km → 10 km: 86 ms.

### Magnetic field amplification
$$ B_f = B_i\left(\frac{R_i}{R_f}\right)^2 $$
where $B_i$ = initial field.
Use it for pulsar fields. 0.01 T × $10^{10}$: $10^8$ T.

### Rotational kinetic energy
$$ E = \tfrac12I\omega^2 = \frac{2\pi^2I}{P^2}, \quad I = \tfrac25MR^2 $$
where $P$ = rotation period.
Use it for a pulsar's energy store. Crab: $2\times10^{42}$ J.

### Spin-down power
$$ \dot E = \frac{4\pi^2I\dot P}{P^3} $$
where $\dot P$ = rate of change of period.
Use it to power pulsar wind nebulae. Crab: $5\times10^{31}$ W.

### Characteristic age
$$ \tau = \frac{P}{2\dot P} $$
where $P$, $\dot P$ = period and its derivative.
Use it to date pulsars. Crab: about 1200 yr.

### Pulsar magnetic field
$$ B \approx 3.2\times10^{15}\sqrt{P\dot P}\ \text{T} $$
where $P$ in s, $\dot P$ in s s⁻¹.
Use it to estimate surface fields. Crab: $4\times10^8$ T.

### Dispersion delay
$$ \Delta t \approx 4.15\text{ ms}\times\text{DM}\times\left(\frac{\nu}{\text{GHz}}\right)^{-2} $$
where DM = dispersion measure in pc cm⁻³, $\nu$ = frequency.
Use it to find pulsar distances. DM = 50 at 1 GHz: 0.21 s.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
