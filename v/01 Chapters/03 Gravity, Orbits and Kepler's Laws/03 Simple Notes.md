---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 3
page: "simple"
tags: ["oc/ch03", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] **Simple** [[03 Derivations|Derivations]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Simple Notes|◀ 2]] [[04 Simple Notes|4 ▶]]

# 3 · Gravity, Orbits and Kepler's Laws (simple)

> [!lede]
> Short notes for chapter 3: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 3, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 3})
```

> [!oneline] In one sentence
> Ellipses, equal areas and $P^2 \propto a^3$ all come from inverse-square gravity plus conservation of angular momentum and energy, and $P^2 = 4\pi^2a^3/GM$ weighs anything with an orbiting companion.

## Kepler's laws (3.1–3.2)
- Ellipse with the Sun at a [[03 Definitions#Focus|focus]]; equal areas in equal times; $P^2 \propto a^3$.
- $r_p = a(1-e)$, $r_a = a(1+e)$; [[03 Definitions#Eccentricity|eccentricity]] $e$.

**In plain words.** Kepler found three rules from careful observations of the planets. First, orbits are ellipses with the Sun at one focus, not circles. Second, a planet sweeps out equal areas in equal times, so it speeds up when close to the Sun and slows down when far away. Third, the square of the orbital period is proportional to the cube of the orbit's size: $P^2 \propto a^3$.

In solar units (years, AU, solar masses) the third law becomes $P^2 = a^3/M$. Kepler did not know why these rules worked; Newton later showed they all follow from an inverse-square gravitational force.

**In plain words.** An ellipse is a stretched circle. Its size is given by the semi-major axis $a$, half the longest width. How stretched it is is given by the eccentricity $e$: $e = 0$ is a circle, and values closer to 1 are long and thin.

The Sun sits at one focus, not the centre. The closest point to the Sun (perihelion) is at distance $a(1-e)$ and the furthest (aphelion) at $a(1+e)$. Earth's orbit has $e \approx 0.017$, so it is nearly circular; comets can have $e$ close to 1.

> [!why] Why it matters
> The language of every orbit question.

## Newton explains Kepler (3.3–3.4)
- Kepler's laws require a force $\propto 1/r^2$ towards the Sun.
- [[03 Definitions#Angular momentum|Angular momentum]] conserved under a [[03 Definitions#Central force|central force]] ⇒ second law.

**In plain words.** Newton's law of gravity says every mass pulls every other mass with a force $F = GMm/r^2$. Combine it with $F = ma$ and you can predict any orbit. Notice the planet's own mass $m$ cancels when you work out its acceleration, so a pebble and a planet orbit the same way at the same distance.

Newton also showed that a sphere pulls as if all its mass were at its centre. That is why we can treat the Sun and planets as points when working out orbits.

**In plain words.** Angular momentum is the "spinning-ness" of an orbit, $L = mvr$ for circular motion. Gravity always pulls straight towards the Sun, so it cannot twist the orbit, and angular momentum stays constant.

That single fact gives Kepler's second law. When the planet is close to the Sun ($r$ small), it must move faster to keep $mvr$ the same; when far away it moves slower. The same idea explains why ice skaters spin faster when they pull in their arms, and why collapsing stars end up spinning very fast.

> [!why] Why it matters
> Angular momentum conservation recurs in discs, collapsing stars and pulsars.

## Third law and weighing masses (3.5)
- $v_\text{circ} = \sqrt{GM/a}$; $P^2 = 4\pi^2a^3/G(M_1+M_2)$.

**In plain words.** For a circular orbit, gravity provides exactly the centripetal force needed: $GMm/r^2 = mv^2/r$. That gives the orbital speed $v = \sqrt{GM/r}$, so further-out planets move more slowly. Use $v = 2\pi r/P$ and you get Kepler's third law: $P^2 = 4\pi^2 r^3/GM$.

Turn it around and you can weigh things. Measure a moon's orbital radius and period and you get the planet's mass; do it for Earth's orbit and you get the Sun's mass, about $2\times10^{30}$ kg.

> [!why] Why it matters
> The main way to measure masses of stars, planets, black holes and galaxies.

## Orbital energy and escape (3.6–3.7)
- $E = -GMm/2a$; [[03 Definitions#Vis-viva equation|vis-viva]] $v^2 = GM(2/r - 1/a)$.
- $v_\text{esc} = \sqrt{2GM/r}$; $E<0$ ellipse, $=0$ parabola, $>0$ hyperbola.

**In plain words.** An orbiting body has kinetic energy (from moving) and gravitational potential energy, which is negative because we set it to zero at infinite distance. For a circular orbit the kinetic energy is exactly half the size of the potential energy, so the total energy is $-GMm/2r$, which is negative.

Negative total energy means the object is trapped (bound). Something odd follows: if you remove energy (say by drag), the orbit shrinks and the speed goes up. Satellites in the upper atmosphere speed up as they spiral down.

**In plain words.** Escape speed is the speed you need to coast away forever, reaching infinity with zero speed. Set kinetic energy equal to the potential energy you have to climb out of: $\tfrac12mv^2 = GMm/r$, so $v_{esc} = \sqrt{2GM/r}$, which is $\sqrt2$ times the circular orbit speed.

Total energy decides the orbit's shape: negative means an ellipse (bound), zero means a parabola (just escapes), positive means a hyperbola (flies past and leaves).

> [!why] Why it matters
> Speeds at any point and escape conditions are common calculations.

## Effective potential (3.8)
- [[03 Definitions#Effective potential|$U_\text{eff}$]] = centrifugal barrier + gravity; circular orbit at the minimum.
- Losing energy at fixed $L$ circularises orbits.

**In plain words.** The effective potential is a trick for understanding orbits on one graph. You add a "centrifugal" term from angular momentum to the gravitational potential energy. The curve has a dip: an object with energy exactly at the bottom of the dip moves in a circle, and one with a bit more energy rocks between two radii (an ellipse).

If its energy is zero or more, nothing stops it going out to infinity. The same picture later shows why orbits very close to a black hole become unstable.

> [!why] Why it matters
> Explains why orbits are bounded and why discs form.

## Binary stars (3.9)
- Visual, [[03 Definitions#Spectroscopic binary|spectroscopic]] and [[03 Definitions#Eclipsing binary|eclipsing]] binaries give stellar masses; $M_1a_1 = M_2a_2$.

**In plain words.** Binary stars are the only direct way to weigh stars. Both stars orbit their shared centre of mass, the heavier one moving in a smaller orbit. Measure the period and the size of the orbit, and Kepler's third law gives the total mass $M_1 + M_2$.

To split the total into the two masses, compare how far each star is from the centre of mass, or how fast each moves: $M_1/M_2 = v_2/v_1$. The heavier star moves more slowly. Almost every stellar mass we trust comes from this method.

> [!why] Why it matters
> All stellar masses ultimately come from binaries.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 3})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
