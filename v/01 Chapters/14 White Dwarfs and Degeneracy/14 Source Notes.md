---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "source"
tags: ["oc/ch14", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> **Source** [[14 Simple Notes|Simple]] [[14 Derivations|Derivations]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Source Notes|◀ 13]] [[15 Source Notes|15 ▶]]

# 14 · White Dwarfs and Degeneracy

> [!lede]
> The full notes for chapter 14, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 14, strip: true})
```

> [!hero] Chapter 14 · Source Notes
> Written for this site in plain words from Winn lecture 17; Norton §2.11, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 14})
```

## Contents
[[#14.1 A star with no power source|14.1]] · [[#14.2 Degeneracy pressure from the uncertainty principle|14.2]] · [[#14.3 Building a star from degeneracy pressure|14.3]] · [[#14.4 Extreme conditions|14.4]] · [[#14.5 How white dwarfs form|14.5]] · [[#14.6 Relativity and the Chandrasekhar limit|14.6]]

## 14.1 A star with no power source

> [!sec]- Read 14.1
> - A **white dwarf** has about the Sun's mass packed into a planet-sized ball. It fuses nothing; it simply cools.
> - An ordinary star stays up because fusion keeps its interior hot, maintaining gas pressure. When fuel runs out, radiated energy is not replaced, pressure falls and the core contracts.
> - At high enough density, quantum mechanics takes over: the **Pauli exclusion principle** says no two electrons can share the same quantum state. The same principle builds up the periodic table.
> - Electrons squeezed together are forced into higher-momentum states, which creates **degeneracy pressure**, independent of temperature.


## 14.2 Degeneracy pressure from the uncertainty principle

> [!sec]- Read 14.2
> - **Heisenberg's uncertainty principle**: $\Delta p\,\Delta x \gtrsim \hbar$, with $\hbar = h/2\pi$.
> - At number density $n$, each particle is confined to a volume $1/n$, so $\Delta x \sim n^{-1/3}$ and $\Delta p \sim \hbar n^{1/3}$.
> - Speeds are therefore $v \sim \hbar n^{1/3}/m$ even in a cold gas.
> - Pressure is $nm\langle v^2\rangle$ (as for an ideal gas), so the **non-relativistic degeneracy pressure** is
>   $P_\text{deg} \sim \dfrac{\hbar^2n^{5/3}}{m}$.
> - Three key features:
>   1. It is **independent of temperature**, so it can support a dead, cooling star.
>   2. It is inversely proportional to particle mass, so in a gas of electrons and ions the **electrons** provide almost all of it (they are 1800 times lighter than protons).
>   3. It rises as $n^{5/3}$, faster than ideal gas pressure ($\propto n$), so at high enough density it always wins.
> - Matter is **degenerate** when the Fermi energy (the energy of the most energetic electrons, set by density) exceeds $kT$.


## 14.3 Building a star from degeneracy pressure

> [!sec]- Read 14.3
> - Set the central pressure from hydrostatic balance, $P_c \sim 2GM\bar\rho/R$, equal to the electron degeneracy pressure $\hbar^2n_e^{5/3}/m_e$.
> - Electrons give the pressure but ions give the mass. In carbon and oxygen there are two nucleons per electron, so $\rho = 2m_pn_e$ (the electron mean molecular weight $\mu_e = 2$).
> - Substituting $\rho \sim M/R^3$ and solving gives the **mass–radius relation**
>   $R \sim \dfrac{\hbar^2}{Gm_em_p^{5/3}M^{1/3}}$, i.e. $R \propto M^{-1/3}$.
> - **More massive white dwarfs are smaller.** Adding mass increases gravity; to push back, electrons must move faster, which by Heisenberg needs a smaller spacing, so the star shrinks.
> - With proper factors, a $1\,M_\odot$ white dwarf has $R \approx 5800$ km, about Earth's size. Observations of many white dwarfs confirm that bigger masses mean smaller sizes.


## 14.4 Extreme conditions

> [!sec]- Read 14.4
> - Mean density about $2\times10^9$ kg m⁻³ (2 tonnes per cubic centimetre): a teaspoon weighs about 10 tonnes.
> - Surface gravity about $4\times10^6$ m s⁻², some 400 000 times Earth's.
> - Escape speed about 7000 km s⁻¹, about 2% of the speed of light.
> - **Gravitational redshift**: light climbing out loses energy, shifting lines by $\Delta\lambda/\lambda \approx GM/Rc^2$, equivalent to about 80 km s⁻¹. This has been measured for Sirius B.
> - **Sirius B**, the companion of Sirius, was first detected from the wobble of Sirius (1844). It has about $1\,M_\odot$, surface temperature about 25 000 K and luminosity about $0.025\,L_\odot$, implying a radius of about 5800 km.


## 14.5 How white dwarfs form

> [!sec]- Read 14.5
> - After about 10 Gyr, a Sun-like star's core is all helium. Fusion stops, the core contracts and, because bound systems have **negative heat capacity**, it **heats up** as it loses energy.
> - At about $10^8$ K, helium ignites by the triple-alpha process, making carbon and then oxygen.
> - Meanwhile the outer layers swell to about 100 times their former size: the star becomes a **red giant**.
> - The outer layers become so loosely bound that they are driven off by radiation pressure and pulsations, exposing the hot core.
> - The core is now so dense that degeneracy pressure halts its contraction before carbon can ignite. Once helium runs out it is an inert **carbon–oxygen white dwarf**.
> - The hot core's ultraviolet light ionises the expelled layers, which glow with an emission-line spectrum as a **planetary nebula** (no connection with planets), visible for some tens of thousands of years.
> - The white dwarf then **cools** over billions of years, from white-hot towards a dark "black dwarf"; the Universe is not yet old enough for any to have finished cooling. The coolest white dwarfs give ages for the Galaxy's oldest populations. As they cool, their interiors **crystallise**.
> - This is the Sun's fate.


## 14.6 Relativity and the Chandrasekhar limit

> [!sec]- Read 14.6
> - The non-relativistic formula lets $v \sim \hbar n^{1/3}/m_e$ grow without limit, but nothing exceeds $c$.
> - Setting $v \approx c/2$ gives a critical density $\rho \approx 7\times10^9$ kg m⁻³ ($7\times10^6$ g cm⁻³), only about three times the density of a $1\,M_\odot$ white dwarf. Since $\rho \propto M/R^3 \propto M^2$, electrons become relativistic at about $1.7\,M_\odot$ by this estimate.
> - For particles moving at about $c$, the pressure is $P \sim pnc$ with $p \sim \hbar n^{1/3}$:
>   **relativistic degeneracy pressure** $P \sim \hbar cn^{4/3}$.
> - Pressure now rises only as $n^{4/3}$. Inserting this into hydrostatic balance, the radius **cancels**: there is only one mass at which balance is possible,
>   $M_\text{Ch} \sim \left(\dfrac{\hbar c}{G}\right)^{3/2}\dfrac{1}{m_p^2} \approx 2\times10^{57}m_p \approx 1.8\,M_\odot$.
> - A careful calculation (with $\mu_e = 2$) gives the **Chandrasekhar limit** $M_\text{Ch} \approx 1.4\,M_\odot$. On the exact mass–radius curve the radius shrinks to zero as $M \to 1.4\,M_\odot$.
> - Above this mass, electron degeneracy cannot support the star. Chandrasekhar concluded that massive stars must end differently: in collapse to neutron stars or black holes.
> - A white dwarf in a binary that gains mass up to the limit can explode as a **Type Ia supernova**.

## Key Terms

[[14 Definitions#White dwarf|white dwarf]], [[14 Definitions#Pauli exclusion principle|pauli exclusion principle]], [[14 Definitions#Heisenberg uncertainty principle|heisenberg uncertainty principle]], [[14 Definitions#Reduced Planck constant|reduced planck constant]], [[14 Definitions#Fermion|fermion]], [[14 Definitions#Degenerate matter|degenerate matter]], [[14 Definitions#Degeneracy pressure|degeneracy pressure]], [[14 Definitions#Electron degeneracy pressure|electron degeneracy pressure]], [[14 Definitions#Fermi energy|fermi energy]], [[14 Definitions#Electron mean molecular weight|electron mean molecular weight]], [[14 Definitions#Mass–radius relation|mass–radius relation]], [[14 Definitions#Negative heat capacity|negative heat capacity]], [[14 Definitions#Red giant|red giant]], [[14 Definitions#Helium flash|helium flash]], [[14 Definitions#Planetary nebula|planetary nebula]], [[14 Definitions#Carbon–oxygen white dwarf|carbon–oxygen white dwarf]], [[14 Definitions#Black dwarf|black dwarf]], [[14 Definitions#Crystallisation|crystallisation]], [[14 Definitions#Gravitational redshift|gravitational redshift]], [[14 Definitions#Sirius B|sirius b]], [[14 Definitions#Relativistic degeneracy|relativistic degeneracy]], [[14 Definitions#Chandrasekhar limit|chandrasekhar limit]], [[14 Definitions#Subrahmanyan Chandrasekhar|subrahmanyan chandrasekhar]], [[14 Definitions#Type Ia supernova|type ia supernova]], [[14 Definitions#Cooling age|cooling age]]

## Summary

When fusion ends, a Sun-like star's core is squeezed until the Pauli exclusion principle and Heisenberg's uncertainty principle give its electrons a temperature-independent degeneracy pressure $P \sim \hbar^2n^{5/3}/m_e$; balancing gravity gives Earth-sized white dwarfs with $R \propto M^{-1/3}$, but once the electrons become relativistic $P \sim \hbar cn^{4/3}$ and no balance exists above the Chandrasekhar limit of $1.4\,M_\odot$.

---
Worked problems are in [[14 Practice Questions]] and the chapter paper is [[14 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 14})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
