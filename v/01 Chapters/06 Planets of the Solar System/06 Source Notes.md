---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "source"
tags: ["oc/ch06", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> **Source** [[06 Simple Notes|Simple]] [[06 Derivations|Derivations]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Source Notes|◀ 5]] [[07 Source Notes|7 ▶]]

# 6 · Planets of the Solar System

> [!lede]
> The full notes for chapter 6, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 6, strip: true})
```

> [!hero] Chapter 6 · Source Notes
> Written for this site in plain words from Winn lecture 9; Norton §2.12, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 6})
```

## Contents
[[#6.1 Four planets compared|6.1]] · [[#6.2 Radiative equilibrium temperature|6.2]] · [[#6.3 Airless worlds: Mercury|6.3]] · [[#6.4 The greenhouse effect: Venus and Earth|6.4]] · [[#6.5 Why atmospheres differ|6.5]] · [[#6.6 Structure of terrestrial planets|6.6]] · [[#6.7 Giant planets|6.7]] · [[#6.8 Atmospheric scale height|6.8]] · [[#6.9 Why the giants are far from the Sun|6.9]]

## 6.1 Four planets compared

> [!sec]- Read 6.1
> The Solar System has four small rocky (**terrestrial**) planets close to the Sun and four **giant planets** further out. Comparing Mercury, Venus, Earth and Jupiter shows the main physics.
>
> | Planet | $a$ (AU) | $R$ ($R_\oplus$) | $M$ ($M_\oplus$) | Surface temperature | Atmosphere |
> |---|---|---|---|---|---|
> | Mercury | 0.39 | 0.38 | 0.055 | 100–725 K (night to noon) | essentially none |
> | Venus | 0.72 | 0.95 | 0.81 | 737 K | CO₂, about 90 times Earth's mass of gas |
> | Earth | 1.00 | 1.00 | 1.00 | 288 K | N₂ and O₂ |
> | Jupiter | 5.2 | 11.2 | 318 | 124 K (effective) | H₂ and He, no solid surface |
>
> - Earth and Venus are near twins in size and mass, but Venus is 2.6 times hotter at the surface.
> - Mercury looks like the Moon: cratered, airless and with huge day–night swings.
> - Jupiter is almost all atmosphere. Deep inside, hydrogen is squeezed until it becomes a liquid and then a **metal**.


## 6.2 Radiative equilibrium temperature

> [!sec]- Read 6.2
> - A planet absorbs sunlight and radiates heat. As it warms, its emission rises as $T^4$ until emission balances absorption: **radiative equilibrium**.
> - Power absorbed: the planet presents a disc of area $\pi R^2$ to the incoming flux $F_\text{in}$, so $P_\text{in} = (1 - A)F_\text{in}\pi R^2$, where $A$ is the **albedo** (fraction reflected).
> - Power emitted, if the whole surface is at one temperature: $P_\text{out} = 4\pi R^2\sigma T^4$.
> - Setting them equal: $T_\text{eq} = \left[\dfrac{(1-A)F_\text{in}}{4\sigma}\right]^{1/4}$. The factor 4 is the ratio of the sphere's area to its cross-section.
> - The flux at distance $a$ is $F_\text{in} = L_\odot/4\pi a^2$. Writing $L_\odot = 4\pi R_\odot^2\sigma T_\odot^4$ gives the neat result $T_\text{eq} = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$.
> - With $A = 0$: $T_\text{eq} \approx 280\text{ K}\,/\sqrt{a/1\text{ AU}}$. It does not depend on the planet's size.
> - Predictions with $A = 0$: Earth 280 K (true 288 K), Jupiter 123 K (true 124 K), Venus 330 K (true 737 K!) and Mercury 450 K (true 100–725 K). Venus and Mercury fail because of their atmospheres.
> - Including Earth's albedo of 0.3 lowers the prediction to about 255 K; the greenhouse effect makes up the difference.


## 6.3 Airless worlds: Mercury

> [!sec]- Read 6.3
> - Without an atmosphere, heat cannot be carried round the planet. Each patch of ground balances its own sunlight: **local re-radiation**.
> - At the sub-solar point (Sun overhead): $\sigma T_s^4 = F_\text{in}$, so $T_s = T_\odot\sqrt{R_\odot/a}$, larger than $T_\text{eq}$ by $\sqrt 2$.
> - For the hottest possible temperature use the closest approach, $a(1-e)$. Mercury ($e = 0.21$) gives about 710 K, close to the measured 725 K. The night side, with no heating, falls to about 100 K.


## 6.4 The greenhouse effect: Venus and Earth

> [!sec]- Read 6.4
> - CO₂, N₂ and O₂ have no electronic transitions at a few eV, so they are **transparent to visible sunlight**.
> - Molecules can still absorb small amounts of energy (a few hundredths of an eV) by **vibrating and rotating**. Those energies match **infrared** photons. A surface at about 300 K emits mostly at about 10 μm, where $kT \approx 1/40$ eV.
> - So sunlight passes through to the ground, the warm ground emits infrared, and the infrared is absorbed by the atmosphere, which radiates half of it back down.
> - **Single-layer model**: an atmosphere transparent to visible light and opaque to infrared, at temperature $T_a$.
>   - Surface balance: $\sigma T_s^4 = F + \sigma T_a^4$.
>   - Atmosphere balance (it radiates both up and down): $2\sigma T_a^4 = \sigma T_s^4$.
>   - Eliminating $T_a$: $\sigma T_s^4 = 2F$, so $T_s = 2^{1/4}T_\text{eq} \approx 1.19\,T_\text{eq}$.
> - The top of the atmosphere, at $T_a = T_\text{eq}$, is what an outside observer sees.
> - On Earth the natural greenhouse warming is about 30 K. Adding CO₂ makes the atmosphere more opaque to infrared and warms the surface further.
> - Venus's thick CO₂ atmosphere gives a warming of more than a factor of 2. Venus probably began with an Earth-like atmosphere but suffered a **runaway greenhouse**: warming evaporated oceans, water vapour trapped more heat, and eventually all surface water was lost.


## 6.5 Why atmospheres differ

> [!sec]- Read 6.5
> Three ingredients decide which gases a planet keeps: its temperature, the **Maxwell–Boltzmann distribution** of molecular speeds, and its escape speed.
> - The most probable molecular speed is the **thermal speed** $v_\text{th} = \sqrt{2kT/m}$. The distribution has a long tail, so some molecules move several times faster.
> - High in the atmosphere (the **exosphere**), collisions are rare and a fast molecule heading upwards escapes for good. This **thermal (Jeans) escape** removes light gases over billions of years.
> - Escape speed $v_\text{esc} = \sqrt{2GM/R}$: 11.2 km s⁻¹ for Earth.
> - H₂ at 300 K has $v_\text{th} \approx 1.6$ km s⁻¹, only 7 times less than Earth's escape speed, so Earth has lost its hydrogen.
> - Rule of thumb: a planet keeps a gas for the age of the Solar System if $v_\text{esc} > 10\,v_\text{th}$. This gives a minimum retainable molecular mass
>   $\dfrac{m}{m_p} > 100\,\dfrac{kTR}{GMm_p}$.
> - Results: Earth at 300 K keeps $m > 4m_p$ (helium marginal; N₂ = 28, O₂ = 32 safe). Venus keeps $m > 11m_p$ (so CO₂ = 44 stays). Mercury needs $m > 66m_p$ and keeps almost nothing. Jupiter's limit is below 1, so it holds even hydrogen.


## 6.6 Structure of terrestrial planets

> [!sec]- Read 6.6
> - **Mean density** $\bar\rho = 3M/4\pi R^3$ hints at composition: rock is about 3 g cm⁻³ and iron about 8 g cm⁻³. Earth's mean density is 5.5 g cm⁻³, so it has a dense iron core.
> - **Differentiation**: when young planets were molten, dense iron sank to form a **core**, leaving a rocky **mantle** and a thin **crust**.
> - Heat sources: **accretion** (impact energy), **differentiation** (gravitational energy released as iron sinks) and **radioactive decay** (uranium, thorium, potassium-40).
> - Small bodies cool faster because heat loss scales with surface area ($R^2$) while stored heat scales with volume ($R^3$). So the Moon and Mercury are geologically quiet while Earth is active.
> - Earth's interior is probed by **seismic waves**: shear (S) waves cannot cross the liquid outer core.
> - A liquid, convecting, electrically conducting core drives a **dynamo** and a magnetic field (Earth strongly, Mercury weakly).


## 6.7 Giant planets

> [!sec]- Read 6.7
> - **Gas giants** (Jupiter, Saturn) are mostly hydrogen and helium. **Ice giants** (Uranus, Neptune) contain larger fractions of water, ammonia and methane ices.
> - Mean densities are low: Saturn's 0.69 g cm⁻³ is less than water.
> - Inside Jupiter and Saturn, pressure turns hydrogen into **liquid metallic hydrogen**, an electrical conductor whose currents generate strong magnetic fields. Uranus and Neptune's fields probably arise in a layer of ionised liquid ices.
> - Jupiter, Saturn and Neptune emit more heat than they absorb from the Sun (a **heat excess**). Sources: leftover heat of formation and slow contraction; in Saturn also helium raining down through metallic hydrogen.
> - Atmospheres: H₂ and He, with methane (CH₄) and ammonia (NH₃). The top cloud deck is ammonia ice on Jupiter and Saturn and methane on Uranus and Neptune, which gives their blue colour.
> - Fast rotation and internal heat drive banded **zonal winds** up to about 500 m s⁻¹ on Saturn.
> - In a **troposphere** temperature falls with height close to the **adiabatic lapse rate**; higher up it rises again.


## 6.8 Atmospheric scale height

> [!sec]- Read 6.8
> - An isothermal atmosphere in hydrostatic balance has pressure $P = P_0e^{-z/H}$ with **scale height** $H = kT/\bar m g$.
> - Earth (N₂, 288 K): $H \approx 8.5$ km. Light, hot gases on low-gravity worlds have large scale heights.


## 6.9 Why the giants are far from the Sun

> [!sec]- Read 6.9
> - Planets form in a rotating disc of gas and dust around a young star. Dust grains settle to the mid-plane, stick together and grow into **planetesimals** and then planets.
> - Hydrogen and helium do not condense, so they take no part in the early growth.
> - Once a solid core is big enough that $v_\text{esc} > 10\,v_\text{th}$ for hydrogen, it can pull in gas from the disc and run away to become a giant.
> - Combining the retention condition with $T_\text{eq}(a)$ shows that a planet like Earth would keep hydrogen only beyond about **3.4 AU**, between Mars and Jupiter, which is where rocky planets give way to giants.
> - Further out, beyond the **snow line** (about 3 AU, where water ice condenses), extra solid ice also helps cores grow quickly.
> - Hydrogen and helium are by far the most common elements because they were made in the Big Bang; heavier elements are a percent or two by mass.

## Key Terms

[[06 Definitions#Terrestrial planet|terrestrial planet]], [[06 Definitions#Giant planet|giant planet]], [[06 Definitions#Gas giant|gas giant]], [[06 Definitions#Ice giant|ice giant]], [[06 Definitions#Radiative equilibrium|radiative equilibrium]], [[06 Definitions#Equilibrium temperature|equilibrium temperature]], [[06 Definitions#Albedo|albedo]], [[06 Definitions#Local re-radiation|local re-radiation]], [[06 Definitions#Sub-solar point|sub-solar point]], [[06 Definitions#Greenhouse effect|greenhouse effect]], [[06 Definitions#Greenhouse gas|greenhouse gas]], [[06 Definitions#Runaway greenhouse|runaway greenhouse]], [[06 Definitions#Thermal speed|thermal speed]], [[06 Definitions#Maxwell–Boltzmann distribution|maxwell–boltzmann distribution]], [[06 Definitions#Escape speed|escape speed]], [[06 Definitions#Thermal escape|thermal escape]], [[06 Definitions#Exosphere|exosphere]], [[06 Definitions#Retention criterion|retention criterion]], [[06 Definitions#Mean density|mean density]], [[06 Definitions#Differentiation|differentiation]], [[06 Definitions#Core|core]], [[06 Definitions#Mantle|mantle]], [[06 Definitions#Crust|crust]], [[06 Definitions#Planetary dynamo|planetary dynamo]], [[06 Definitions#Metallic hydrogen|metallic hydrogen]], [[06 Definitions#Heat excess|heat excess]], [[06 Definitions#Scale height|scale height]], [[06 Definitions#Adiabatic lapse rate|adiabatic lapse rate]], [[06 Definitions#Troposphere|troposphere]], [[06 Definitions#Planetesimal|planetesimal]], [[06 Definitions#Protoplanetary disc|protoplanetary disc]], [[06 Definitions#Snow line|snow line]], [[06 Definitions#Zonal winds|zonal winds]]

## Summary

A planet's temperature is set by balancing absorbed sunlight against $\sigma T^4$ emission, giving $T_\text{eq} \approx 280\text{ K}/\sqrt{a/\text{AU}}$; atmospheres raise the surface temperature by the greenhouse effect, and a planet keeps a gas only if its escape speed is many times the gas's thermal speed, which is why the inner planets are small and rocky and the outer ones are hydrogen giants.

---
Worked problems are in [[06 Practice Questions]] and the chapter paper is [[06 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 6})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
