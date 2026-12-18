---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 4
page: "simple"
tags: ["oc/ch04", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] **Simple** [[04 Derivations|Derivations]] [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Simple Notes|◀ 3]] [[05 Simple Notes|5 ▶]]

# 4 · Tides, Black Holes and Gravitational Waves (simple)

> [!lede]
> Short notes for chapter 4: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 4, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 4, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 4})
```

> [!oneline] In one sentence
> Tides are gravity differences ($\propto M/r^3$) that set the Roche limit and ocean tides; inside $R_S = 2GM/c^2$ nothing escapes; and merging black holes and neutron stars send out gravitational waves with strains near $10^{-21}$.

## Tidal forces (4.1–4.2)
- [[04 Definitions#Tidal force|Tidal force]] $\Delta F = 2GMm\Delta r/r^3$.
- [[04 Definitions#Roche limit|Roche limit]] $2.44R_p(\rho_p/\rho_m)^{1/3}$: rings lie inside it.

**In plain words.** A tide is caused by the *difference* in gravity across an object, not by gravity itself. The side of Earth facing the Moon is pulled a little harder than Earth's centre, and the far side a little less. Relative to the centre, the near side is pulled towards the Moon and the far side is left behind, so Earth is stretched into a rugby-ball shape with two bulges.

The tidal acceleration across a body of size $\Delta r$ is about $2GM\Delta r/r^3$. The key is the $r^3$: tides weaken much faster with distance than ordinary gravity does, which is why the nearby Moon beats the far more massive Sun.

**In plain words.** A moon is held together by its own gravity. If it comes too close to a planet, the planet's tidal stretching becomes stronger than the moon's self-gravity, and the moon is pulled apart. The distance where this happens is the Roche limit, about 2.4 planet radii for a moon of similar density.

Rubble inside the Roche limit cannot clump into a moon, so it stays as a ring. Saturn's rings sit inside its Roche limit. Solid objects held together by rock strength, like satellites or people, can survive inside it, because the limit only applies to things held together by gravity alone.

> [!why] Why it matters
> Explains rings, tidal disruption and why small moons survive.

## Round bodies (4.3)
- Gravity beats chemical bonds above a few hundred km: big bodies are spheres.

**In plain words.** Small asteroids can be potato-shaped because rock is strong enough to hold any shape against their weak gravity. As bodies get bigger, the pressure at their centres grows, and above a few hundred kilometres across it exceeds the strength of rock. The material then flows, slowly, until it settles into a sphere, the shape where gravity pulls equally from all sides.

That is why all the planets and big moons are round, and part of how a "dwarf planet" is defined.

> [!why] Why it matters
> A good order-of-magnitude estimate question.

## Ocean tides (4.4)
- Two bulges; two high tides a day; [[04 Definitions#Spring tide|spring]] and [[04 Definitions#Neap tide|neap]] tides.
- Sun's tide ≈ 0.46 × Moon's; [[04 Definitions#Tidal locking|tidal locking]].

**In plain words.** Earth spins under its two tidal bulges, so most coasts get two high tides a day. When the Sun and Moon line up (new and full moon) their tides add, giving large spring tides; at quarter moon they partly cancel, giving small neap tides.

Friction between the oceans and the seabed drags the bulges slightly ahead of the Moon. That slowly brakes Earth's spin (days get longer by about 2 milliseconds per century) and pushes the Moon outwards by about 4 cm a year. The Moon already shows us one face because Earth's tides on it locked its spin long ago.

> [!why] Why it matters
> A classic explain-why question.

## Black holes (4.5–4.6)
- [[04 Definitions#Schwarzschild radius|$R_S = 2GM/c^2$]] = 3 km per $M_\odot$.
- [[04 Definitions#Sagittarius A*|Sgr A*]]: 4 million $M_\odot$ from S0-2's orbit.

**In plain words.** A black hole is a region where gravity is so strong that the escape speed is greater than the speed of light, so nothing gets out. Its boundary is the event horizon, at the Schwarzschild radius $R_S = 2GM/c^2$, about 3 km for every solar mass.

Far from a black hole, its gravity is exactly the same as any other object of the same mass, so it does not "suck things in". Near the horizon, time slows for outside observers, light is strongly redshifted, and tides can stretch infalling objects ("spaghettification"), especially near small black holes.

**In plain words.** At the centre of the Milky Way is a compact radio source called Sgr A*. For decades astronomers tracked individual stars orbiting it in the infrared, which gets through the dust. The star S2 completes an orbit in 16 years and passes within about 120 AU of the centre.

Kepler's third law then gives an enclosed mass of about four million Suns packed into a region smaller than the Solar System. Nothing except a black hole can be that massive, that small and that dark. In 2022 the Event Horizon Telescope imaged the glowing ring around its shadow.

> [!why] Why it matters
> Kepler's third law weighs the Milky Way's black hole.

## Relativity near black holes (4.7)
- [[04 Definitions#Innermost stable circular orbit|ISCO]] at $3R_S$; [[04 Definitions#Apsidal precession|precession]] (Mercury 43″/century).

**In plain words.** Close to a black hole, orbits behave very differently from Newton's predictions. Within three Schwarzschild radii there are no stable circular orbits: any tiny nudge sends material spiralling in. This innermost stable orbit sets the inner edge of accretion discs.

Orbits that are stable still precess, meaning the ellipse slowly rotates. Mercury shows a tiny version of this around the Sun, which was one of the first tests of general relativity. Near a black hole the effect is huge.

> [!why] Why it matters
> Sets the inner edge of accretion discs.

## Gravitational waves (4.8–4.9)
- [[04 Definitions#Strain|Strain]] $h \sim 10^{-21}$; [[04 Definitions#LIGO|LIGO]] interferometers.
- GW150914 (black holes); GW170817 (neutron stars + kilonova).

**In plain words.** Gravitational waves are ripples in spacetime itself, made when masses accelerate, especially two compact objects orbiting each other very fast. They travel at the speed of light and stretch space one way while squeezing it at right angles, then swap.

The effect is tiny: a strong wave changes the length of a 4 km detector arm by less than a thousandth of a proton's width. LIGO and Virgo measure this with laser interferometers. As two objects spiral together the wave frequency and strength rise to a "chirp", whose shape gives the masses.

**In plain words.** GW150914 was the first direct detection, in 2015: two black holes of about 36 and 29 solar masses merged into one of about 62. The missing three solar masses were turned into gravitational-wave energy in a fraction of a second.

GW170817 in 2017 was two neutron stars merging. This time light was also seen: a short gamma-ray burst two seconds later and a kilonova glowing for days. That proved gravitational waves travel at the speed of light and showed that such mergers make heavy elements like gold.

> [!why] Why it matters
> A new way to observe the Universe.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 4})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 4, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
