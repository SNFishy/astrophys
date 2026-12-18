---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "simple"
tags: ["oc/ch06", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] **Simple** [[06 Derivations|Derivations]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Simple Notes|◀ 5]] [[07 Simple Notes|7 ▶]]

# 6 · Planets of the Solar System (simple)

> [!lede]
> Short notes for chapter 6: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 6, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 6})
```

> [!oneline] In one sentence
> Balance sunlight in against $\sigma T^4$ out to get $T_\text{eq} = 280\text{ K}/\sqrt{a}$; a greenhouse layer multiplies it by $2^{1/4}$; and a planet keeps a gas only if $v_\text{esc} > 10\,v_\text{th}$.

## Four planets (6.1)
- Mercury airless, Venus hot with thick CO₂, Earth temperate, Jupiter a hydrogen giant.

**In plain words.** The four inner planets (Mercury, Venus, Earth, Mars) are small, rocky and dense. The four outer planets are giants made mostly of hydrogen and helium (Jupiter, Saturn) or ices (Uranus, Neptune), with many moons and rings.

Comparing them is like a natural experiment. They formed from the same disc, so their differences come from distance from the Sun, size and history. This chapter explains those differences with simple physics: energy balance, gravity and gas behaviour.

## Equilibrium temperature (6.2)
- [[06 Definitions#Radiative equilibrium|Radiative equilibrium]]: $(1-A)F\pi R^2 = 4\pi R^2\sigma T^4$.
- $T_\text{eq} = T_\odot\sqrt{R_\odot/2a}\,(1-A)^{1/4} \approx 280\text{ K}/\sqrt{a/\text{AU}}$; independent of planet size.

**In plain words.** A planet's temperature is set by balance: energy absorbed from sunlight equals energy radiated as infrared. The absorbed power depends on the sunlight reaching it, which falls as $1/d^2$, and on its albedo $A$ (the fraction reflected). The emitted power is $\sigma T^4$ over its surface.

Balancing them gives $T \propto (1-A)^{1/4}d^{-1/2}$. Notice the planet's size cancels out. For Earth this gives about 255 K, colder than the real average of 288 K, and the difference is the greenhouse effect.

## Airless worlds (6.3)
- No heat transport: sub-solar $T = \sqrt2\,T_\text{eq}$; use perihelion for the maximum.

**In plain words.** Mercury is small and close to the Sun, with almost no atmosphere. Without air to carry heat around or trap it, the sunlit side bakes at about 700 K while the night side drops to about 100 K.

It shows what a planet is like when it simply absorbs and re-radiates sunlight. Its low gravity and high temperature mean any gas escapes quickly, so it is a good example of how atmospheres are lost.

## Greenhouse effect (6.4)
- Visible passes; infrared absorbed by molecular vibrations.
- One opaque layer: $T_s = 2^{1/4}T_\text{eq}$. Venus: [[06 Definitions#Runaway greenhouse|runaway greenhouse]].

**In plain words.** Sunlight is mostly visible, which passes through air and warms the ground. The ground re-radiates in the infrared, which carbon dioxide and water vapour absorb. They re-emit some of it back down, so the surface warms until enough energy escapes to balance the books. That is the greenhouse effect.

Earth's natural greenhouse effect adds about 33 K and makes liquid water possible. Venus has a crushing CO₂ atmosphere, 90 times Earth's pressure, and a runaway greenhouse that makes it hotter than Mercury at about 740 K.

## Keeping an atmosphere (6.5)
- $v_\text{th} = \sqrt{2kT/m}$, $v_\text{esc} = \sqrt{2GM/R}$; need $v_\text{esc} > 10\,v_\text{th}$.
- Minimum mass kept: Earth 4, Venus 11, Mercury 66, Jupiter < 1 (in $m_p$).

**In plain words.** Whether a planet keeps its air is a contest between gravity and gas speed. Gas molecules move faster when hot and when light: their typical speed is about $\sqrt{3kT/m}$. If that is more than roughly a sixth of the escape speed, the gas leaks away over billions of years.

So big, cold planets keep everything, even hydrogen; Earth keeps nitrogen and oxygen but lost its hydrogen; small, warm bodies like Mercury and the Moon keep almost nothing. Mars lost much of its air partly because it is small and has no magnetic field to shield it.

## Interiors (6.6–6.7)
- Density reveals composition; [[06 Definitions#Differentiation|differentiation]] makes iron cores.
- Giants: metallic hydrogen, heat excess, banded winds.

**In plain words.** Rocky planets are layered. When they were young they were hot enough to melt, so heavy iron and nickel sank to the middle while lighter rock floated up. The result is a metal core, a rocky mantle and a thin crust.

Average density gives a clue to what is inside: Earth's mean density of 5500 kg m⁻³ is much more than surface rock at about 3000, so the inside must be denser. Earthquake waves confirm a liquid outer core and a solid inner core.

**In plain words.** Jupiter and Saturn are mostly hydrogen and helium, the same mix as the Sun. They have no solid surface: the gas just gets denser with depth until hydrogen becomes a liquid metal, which generates huge magnetic fields. Deep inside there may be a core of rock and ice.

Uranus and Neptune are smaller and contain much more water, ammonia and methane ices. Jupiter still glows in the infrared because it is slowly shrinking and releasing heat left over from its formation.

## Scale height and formation (6.8–6.9)
- $H = kT/\bar mg$ ≈ 8.5 km on Earth.
- Giants form beyond about 3 AU where cores can hold hydrogen and ice helps them grow.

**In plain words.** Air gets thinner as you go up because each layer has to hold up the weight of the air above it. The pressure falls by the same fraction for every equal step in height, which gives an exponential: $P = P_0e^{-z/H}$.

The scale height $H = kT/mg$ is the height over which pressure drops by a factor of $e$ (about 2.7). On Earth it is about 8 km. It is larger for hotter atmospheres, lighter gases and weaker gravity, so puffed-up atmospheres are easiest to spot on exoplanets.

**In plain words.** The planets formed from a disc of gas and dust around the young Sun. Close in, it was too hot for ices to freeze, so only rock and metal could clump, giving small rocky planets. Beyond the "snow line", about 3 AU, water froze too, giving far more solid material.

Out there, cores grew to about ten Earth masses quickly enough to pull in hydrogen and helium gas before the disc disappeared, making the giants. This explains the layout of our Solar System, though exoplanets show planets can later migrate.

> [!why] Why it matters
> The same balance of absorbed and emitted power gives the temperature of any planet, exoplanet or dust grain.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 6})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
