---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 19
page: "eqns"
tags: ["oc/ch19", "oc/equations"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] [[19 Derivations|Derivations]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] **Eqns** [[18 Equations|◀ 18]] [[20 Equations|20 ▶]]

# 19 · Equations

> [!hero] Chapter 19: Accretion Power and X-ray Binaries

> [!lede]
> Chapter 19: Accretion Power and X-ray Binaries

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Accretion luminosity
$$ L = \eta\dot mc^2, \qquad \eta \approx \frac{GM}{Rc^2} $$
where $\dot m$ = accretion rate, $R$ = radius of the accretor.
Use it for accretion power. Neutron star: $\eta \approx 0.2$.

### Energy released per unit mass
$$ \frac{\Delta E}{m} = \frac{GM}{R} $$
where $M$, $R$ = mass and radius of the accretor.
Use it to compare with fusion. Neutron star: $1.9\times10^{16}$ J kg⁻¹.

### Eddington luminosity
$$ L_E = \frac{4\pi GMm_pc}{\sigma_T} = 1.26\times10^{31}\frac{M}{M_\odot}\ \text{W} $$
where $\sigma_T$ = Thomson cross-section.
Use it for maximum steady luminosities. $10M_\odot$: $1.3\times10^{32}$ W.

### Eddington accretion rate
$$ \dot m_E = \frac{L_E}{\eta c^2} $$
where $\eta$ = efficiency.
Use it for maximum feeding rates. $1.4M_\odot$ neutron star, $\eta = 0.1$: $2\times10^{15}$ kg s⁻¹.

### Blackbody temperature of an emitting surface
$$ T = \left(\frac{L}{4\pi R^2\sigma}\right)^{1/4} $$
where $R$ = emitting radius.
Use it to estimate accretion temperatures. $L_E$ from a 10 km neutron star: $2\times10^7$ K.

### Thin-disc temperature profile
$$ T(R) = \left(\frac{3GM\dot m}{8\pi\sigma R^3}\right)^{1/4} \propto R^{-3/4} $$
where $R \gg R_*$.
Use it for disc spectra. Halving $R$ raises $T$ by $2^{3/4} = 1.68$.

### Disc luminosity
$$ L_\text{disc} = \frac{GM\dot m}{2R_*} $$
where $R_*$ = inner edge of the disc.
Use it for disc power. The other half goes to the boundary layer.

### Roche-lobe radius (approximation)
$$ \frac{r_L}{a} \approx 0.46\left(\frac{q}{1+q}\right)^{1/3} $$
where $q = M_2/M_1$, $a$ = separation.
Use it for mass-transfer conditions. $q = 0.5$: $r_L = 0.32a$.

### Mass function
$$ f(M) = \frac{PK^3}{2\pi G} = \frac{M_1^3\sin^3i}{(M_1 + M_2)^2} $$
where $P$ = period, $K$ = companion's velocity semi-amplitude.
Use it to weigh compact objects. V404 Cyg: $6M_\odot$, a black hole.

### Schwarzschild ISCO
$$ r_\text{ISCO} = \frac{6GM}{c^2} = 3r_s $$
where $r_s$ = Schwarzschild radius.
Use it for black-hole disc edges. $10M_\odot$: 89 km.

### Bondi radius and rate
$$ r_B \approx \frac{2GM}{c_s^2}, \qquad \dot m \approx \frac{4\pi G^2M^2\rho}{c_s^3} $$
where $c_s$ = sound speed, $\rho$ = gas density.
Use it for spherical accretion. $\dot m \propto M^2$.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
