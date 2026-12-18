---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 11
page: "simple"
tags: ["oc/ch11", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] **Simple** [[11 Derivations|Derivations]] [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Simple Notes|◀ 10]] [[12 Simple Notes|12 ▶]]

# 11 · The Properties of Stars (simple)

> [!lede]
> Short notes for chapter 11: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 11, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 11})
```

> [!oneline] In one sentence
> $L = 4\pi d^2F$, $T$ from spectra or colour, $R$ from $L = 4\pi R^2\sigma T^4$; the HR diagram sorts stars into main sequence, giants and white dwarfs; binaries give masses via $a^3 = G(m_1 + m_2)P^2/4\pi^2$ and $m_1/m_2 = v_2/v_1$.

## Luminosity, temperature, radius (11.1)
- $L/L_\odot = (R/R_\odot)^2(T/5800)^4$.

**In plain words.** Three numbers describe a star's outside: luminosity, temperature and radius, linked by $L = 4\pi R^2\sigma T^4$. Measure any two and you get the third. Luminosity comes from flux and distance, temperature from colour or spectral type.

Radius is rarely measured directly because stars are too small on the sky; usually it is calculated. That one equation explains why a cool star can still be very luminous if it is enormous.

## HR diagram (11.2–11.3)
- [[11 Definitions#Main sequence|Main sequence]] (90%), [[11 Definitions#Giant star|giants]] upper right, [[11 Definitions#White dwarf|white dwarfs]] lower left.
- Constant-radius lines are diagonal; temperature increases leftwards.
- MK classes I–VII; Sun G2 V.

**In plain words.** The Hertzsprung–Russell (H–R) diagram plots luminosity against temperature, with hot stars on the left. Stars do not scatter at random: about 90% lie on a diagonal band, the main sequence, running from hot bright stars to cool dim ones.

Above it sit the giants and supergiants, cool but very luminous, so they must be huge. Below it sit the white dwarfs, hot but faint, so they must be tiny. Lines of constant radius run diagonally across the diagram. It is the single most useful chart in stellar astrophysics.

**In plain words.** Two stars of the same temperature can have very different sizes. Luminosity classes label this: I for supergiants, III for giants, V for main-sequence dwarfs, so the Sun is G2 V.

The class shows up in the spectrum. Giants have huge, puffy atmospheres with low gravity and low pressure, so their lines are narrower than a dwarf's. A spectral type plus a luminosity class places a star on the H–R diagram without knowing its distance.

## Brightest vs nearest (11.4)
- Bright stars are rare giants seen far away; nearby stars are mostly faint red dwarfs.

**In plain words.** List the stars nearest to the Sun and almost all are faint red dwarfs that you cannot see with the naked eye. List the brightest-looking stars and many are rare, luminous blue stars and giants far away.

This is a selection effect: very luminous stars can be seen from huge distances, so they are over-represented in what we notice. To learn what is typical, count all stars in a fixed volume, not the brightest ones.

## Binaries (11.5–11.7)
- Visual, spectroscopic, eclipsing.
- [[11 Definitions#Two-body problem|Two-body problem]]: centre of mass fixed; Kepler with total mass.
- $m_1/m_2 = a_2/a_1 = v_2/v_1$; mass function for single-lined binaries.

**In plain words.** Many stars come in pairs. Visual binaries are resolved as two points; spectroscopic binaries are too close to separate but show spectral lines shifting back and forth; eclipsing binaries dim regularly as one star passes in front of the other.

Each kind gives different information. Eclipses give sizes, line shifts give speeds, and orbits give masses. Binaries are our main source of reliable stellar masses and radii.

**In plain words.** Two stars orbit their common centre of mass, the balance point between them. The heavier star sits closer to it and moves more slowly; the lighter star swings round in a bigger, faster orbit. Both share the same period.

The maths reduces to one object orbiting the total mass, so Kepler's third law becomes $P^2 = a^3/(M_1 + M_2)$ in solar units, with $a$ the separation between the stars.

**In plain words.** In practice, the period comes from timing the line shifts or eclipses, and the speeds from the Doppler shifts of each star. The ratio of speeds gives the ratio of masses. With eclipses we know the orbit is nearly edge-on, so the speeds are true speeds, and the separation follows from speed × period.

Then Kepler's third law gives the total mass, and the ratio splits it into two. Eclipse durations give the stars' radii too.

## Mass (11.8)
- $0.08$ to $>100\,M_\odot$; $L \propto M^{3.5}$; lifetime $\propto M^{-2.5}$.

**In plain words.** Plot binary masses against luminosity for main-sequence stars and they follow a tight relation, roughly $L \propto M^{3.5}$. Mass is the master variable: it sets where a star sits on the main sequence, its temperature, radius and how long it lives.

A star ten times the Sun's mass is thousands of times more luminous, so it burns its fuel much faster and lives only tens of millions of years instead of ten billion.

> [!why] Why it matters
> Mass, radius, luminosity and temperature are the inputs and tests for every model of how stars work.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 11})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
