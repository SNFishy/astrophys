---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 4
page: "questions"
tags: ["oc/ch04", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] [[04 Simple Notes|Simple]] [[04 Derivations|Derivations]] [[04 Flashcards|Flashcards]] **Questions** [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Practice Questions|◀ 3]] [[05 Practice Questions|5 ▶]]

# 4 · Practice Questions

> [!lede]
> 70 questions for chapter 4

> [!about]- How this page works
> 56 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 4})
```

> [!list]- Show all 70 questions as one long list (for searching or printing)
> ### Question 4-1
> Derive an expression for the tidal force across a body and explain why a Roche limit exists. [4]
>
> > [!mine]- Mark scheme
> > - $F = GMm/r^2$, so $\Delta F = |dF/dr|\Delta r = 2GMm\Delta r/r^3$ ✓
> > - self-gravity holding the body together $\sim Gm^2/\Delta r^2$ is independent of $r$ ✓
> > - tidal force grows as $1/r^3$ as $r$ decreases ✓
> > - below a critical distance tidal force exceeds self-gravity and the body is pulled apart (Roche limit $\approx 2.44R_p(\rho_p/\rho_m)^{1/3}$) ✓
>
>
> ### Question 4-2
> Explain why there are two high tides each day and why their height changes through the month. [4]
>
> > [!mine]- Mark scheme
> > - tidal force stretches Earth: net pull towards the Moon on the near side and away on the far side ✓
> > - water forms two bulges, and Earth rotates under them giving two high tides a day ✓
> > - the Sun also raises tides about half as large ✓
> > - aligned at new/full Moon → spring tides; at quarters partly cancel → neap tides ✓
>
>
> ### Question 4-3
> The star S0-2 orbits Sgr A* with period 16 yr and semi-major axis 1000 AU. Find the mass of Sgr A* and its Schwarzschild radius. [4]
>
> > [!mine]- Mark scheme
> > - $M = a^3/P^2$ in solar units ✓
> > - $= 10^9/256 = 3.9\times10^6\,M_\odot$ ✓
> > - $R_S = 2GM/c^2 = 3\,\text{km}\times3.9\times10^6$ ✓
> > - $= 1.2\times10^7$ km = 0.08 AU ✓
>
>
> ### Question 4-4
> Describe how LIGO detects gravitational waves and why two or more detectors are needed. [5]
>
> > [!mine]- Mark scheme
> > - laser split into two perpendicular 4 km arms with mirrors ✓
> > - beams recombined to interfere destructively (dark output) ✓
> > - gravitational wave stretches one arm and squeezes the other ✓
> > - path difference changes so light reaches the detector, oscillating at the wave frequency; strain $\sim10^{-21}$ ✓
> > - separate sites reject local noise and arrival-time differences locate the source ✓
>
>
> ### Question 4-5
> Explain what was learned from the neutron-star merger GW170817. [3]
>
> > [!mine]- Mark scheme
> > - gravitational waves accompanied by a short gamma-ray burst 1.7 s later, so neutron-star mergers cause short GRBs ✓
> > - gravitational waves travel at (essentially) the speed of light ✓
> > - a kilonova showed r-process heavy elements such as gold being made ✓
>
>
> ### Question 4-6
> Calculate the Schwarzschild radius of a $4.0\times10^6\,M_\odot$ black hole. ($M_\odot = 2.0\times10^{30}$ kg.) [2]
>
> > [!mine]- Mark scheme
> > - $R_S = 2GM/c^2 = 2\times6.67\times10^{-11}\times8.0\times10^{36}/(9.0\times10^{16})$ ✓
> > - $= 1.2\times10^{10}$ m ✓
>
>
> ### Question 4-7
> Show that the Moon's tidal effect on Earth is about twice the Sun's. ($M_{Moon} = 7.3\times10^{22}$ kg, $r = 3.8\times10^8$ m; $M_\odot = 2.0\times10^{30}$ kg, $r = 1.5\times10^{11}$ m.) [3]
>
> > [!mine]- Mark scheme
> > - tidal ∝ $M/r^3$ ✓
> > - Moon: $1.33\times10^{-3}$; Sun: $5.9\times10^{-4}$ (kg m⁻³) ✓
> > - ratio ≈ 2.2 ✓
>
>
> ### Question 4-8
> Explain why the Roche limit exists. [4]
>
> > [!mine]- Model answer
> > The tidal force across a moon grows as $1/r^3$ as it approaches the planet, while the moon's self-gravity holding it together stays the same. Below a certain distance the tidal stretching exceeds the self-gravity, so a body held together only by gravity is pulled apart; in orbit, its inner parts then drift ahead of its outer parts and form a ring.
>
>
> ### Question 4-9
> Explain why there are two tidal bulges on Earth. [4]
>
> > [!mine]- Model answer
> > In the frame rotating with the Earth–Moon system, the Moon's gravity and the centrifugal force balance at Earth's centre. On the near side gravity is stronger, giving a net pull towards the Moon; on the far side it is weaker, so the centrifugal force wins and the net pull is away from the Moon. Water piles up on both sides.
>
>
> ### Question 4-10
> Explain why spring tides are higher than neap tides. [4]
>
> > [!mine]- Model answer
> > At new and full Moon the Sun, Moon and Earth are in line, so the solar tidal bulges line up with the lunar ones and add. At quarter Moon the Sun is at 90° to the Moon and its bulges fall in the Moon's low tides, partly cancelling them.
>
>
> ### Question 4-11
> Explain why the ratio of solar to lunar tides equals the ratio of their densities. [4]
>
> > [!mine]- Model answer
> > Tidal force scales as $M/d^3$. Total eclipses show the Sun and Moon have the same angular size, so $R/d$ is the same for both, and $d^3 \propto R^3$. Then $M/d^3 \propto M/R^3 \propto \rho$, so the tide ratio is the density ratio.
>
>
> ### Question 4-12
> Explain how tidal friction makes the Moon recede. [4]
>
> > [!mine]- Model answer
> > Earth spins faster than the Moon orbits, so friction carries the tidal bulges slightly ahead of the Moon. The bulge's gravity pulls the Moon forward, increasing its orbital energy and angular momentum, so it moves outward. Earth loses the same angular momentum, so its rotation slows.
>
>
> ### Question 4-13
> Explain why large bodies are spherical but small ones are not. [4]
>
> > [!mine]- Model answer
> > Material forces between atoms are fixed at a fraction of an eV per atom, while the gravitational energy per atom, $GMm/R \propto R^2$, grows with size. Above a few hundred kilometres gravity dominates and pulls the body into the shape of lowest energy, a sphere; smaller bodies keep irregular shapes.
>
>
> ### Question 4-14
> Explain how the mass of Sgr A* is measured. [4]
>
> > [!mine]- Model answer
> > Stars near the Galactic centre such as S0-2 trace complete elliptical orbits around an unseen point. Measuring the period (16 yr) and, from the angular size and distance, the semi-major axis (about 1000 AU), Kepler's third law gives about 4 million solar masses.
>
>
> ### Question 4-15
> Explain why Sgr A* must be a black hole. [4]
>
> > [!mine]- Model answer
> > About 4 million solar masses lie within S0-2's closest approach of about 120 AU, yet almost no light comes from that spot. No cluster of stars or other known object could be so massive, so compact and so dark without collapsing or shining brightly, so it must be a black hole.
>
>
> ### Question 4-16
> Explain why black holes do not "suck in" everything around them. [3]
>
> > [!mine]- Model answer
> > Outside a spherical mass, gravity depends only on the mass and distance, so a black hole's gravity far away is the same as a star's of equal mass. Objects with angular momentum simply orbit; only within a few Schwarzschild radii, where relativity changes the effective potential, is capture unavoidable.
>
>
> ### Question 4-17
> Explain why there is an innermost stable circular orbit around a black hole. [4]
>
> > [!mine]- Model answer
> > General relativity adds a negative $1/r^3$ term to the effective potential. For small enough angular momentum this term removes the potential's minimum, so no stable circular orbit exists. For a non-rotating hole, stable circular orbits exist only beyond $3R_S$; material inside plunges in.
>
>
> ### Question 4-18
> Explain how LIGO detects gravitational waves. [5]
>
> > [!mine]- Model answer
> > A laser beam is split down two perpendicular 4 km arms, reflected and recombined so that the beams cancel. A passing gravitational wave stretches one arm and squeezes the other by about $10^{-21}$ of their length, changing the path difference so light leaks to the detector at the wave's frequency. Two distant sites must see the same signal.
>
>
> ### Question 4-19
> Explain why gravitational-wave strain falls as $1/d$ rather than $1/d^2$. [4]
>
> > [!mine]- Model answer
> > The energy flux of the waves falls as $1/d^2$, like light. But interferometers respond to the wave amplitude, the strain itself, and amplitude scales as the square root of flux, so the strain falls only as $1/d$. This lets detectors see very distant mergers.
>
>
> ### Question 4-20
> Explain why the neutron-star merger GW170817 was so important. [4]
>
> > [!mine]- Model answer
> > Unlike black-hole mergers it was also seen in light: a gamma-ray burst and a kilonova in a known galaxy. This proved that neutron-star mergers cause short gamma-ray bursts, showed that gravitational waves travel at the speed of light, and revealed r-process heavy elements like gold being made.
>
>
> ### Question 4-21
> Explain why tides are caused by differences in gravity rather than gravity itself. [4]
>
> > [!mine]- Model answer
> > The whole Earth falls towards the Moon with the acceleration at its centre. The near side is pulled slightly more and the far side slightly less, so relative to the centre the near side is pulled towards the Moon and the far side is left behind, producing two bulges.
>
>
> ### Question 4-22
> Explain why the Moon dominates Earth's tides despite the Sun's stronger pull. [4]
>
> > [!mine]- Model answer
> > Tidal acceleration scales as $M/r^3$, not $M/r^2$. The Sun is $2.7\times10^7$ times more massive but 390 times further away, and $390^3 \approx 6\times10^7$, so the Moon's tidal effect is about twice the Sun's.
>
>
> ### Question 4-23
> Explain why nothing can escape from inside the event horizon of a black hole. [4]
>
> > [!mine]- Model answer
> > At the Schwarzschild radius $R_S = 2GM/c^2$ the escape speed equals the speed of light. Inside it even light cannot get out, and since nothing travels faster than light, nothing can escape.
>
>
> ### Question 4-24
> Explain how stellar orbits prove there is a supermassive black hole at the Galactic centre. [5]
>
> > [!mine]- Model answer
> > Stars such as S2 orbit an invisible point in a few decades. Kepler's third law gives an enclosed mass of about $4\times10^6\,M_\odot$, and S2's closest approach shows it lies within about 120 AU, too dense for anything except a black hole.
>
>
> ### Question 4-25
> Explain why merging neutron stars produced both gravitational waves and light, unlike merging black holes. [4]
>
> > [!mine]- Model answer
> > Neutron stars are made of matter: when they collide, tidally ejected neutron-rich debris undergoes r-process nucleosynthesis and glows as a kilonova, and a jet produces gamma rays. Black holes have no matter outside the horizon to emit light.
>
>
> ### Question 4-26
> Explain why a black hole's tidal forces are gentler at the horizon of a very massive black hole. [4]
>
> > [!mine]- Model answer
> > Tidal acceleration at the horizon is about $GM\Delta r/R_S^3$, and $R_S \propto M$, so it scales as $1/M^2$. A supermassive black hole has a horizon so large that a person could cross it without being torn apart.
>
>
> ### Question 4-27
> True or false? Tidal forces fall off as the inverse square of distance. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** As the inverse cube.
>
>
> ### Question 4-28
> True or false? Saturn's rings lie inside its Roche limit. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 2.2 planetary radii.
>
>
> ### Question 4-29
> True or false? The Sun's tidal effect on Earth is larger than the Moon's. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 0.46 of the Moon's.
>
>
> ### Question 4-30
> True or false? Neap tides occur at quarter Moon. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Solar and lunar tides partly cancel.
>
>
> ### Question 4-31
> True or false? The Moon is slowly moving away from Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 3.8 cm per year.
>
>
> ### Question 4-32
> True or false? A black hole of 1 solar mass has a Schwarzschild radius of about 3 km. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $2GM/c^2$.
>
>
> ### Question 4-33
> True or false? A black hole pulls harder on a distant planet than a star of the same mass would. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Gravity far away is identical.
>
>
> ### Question 4-34
> True or false? Sagittarius A* has a mass of about 4 million solar masses. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** From stellar orbits.
>
>
> ### Question 4-35
> True or false? In Newtonian gravity, a body with angular momentum can hit the centre. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** The centrifugal barrier prevents it.
>
>
> ### Question 4-36
> True or false? The ISCO of a non-rotating black hole is at $3R_S$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Inside it orbits are unstable.
>
>
> ### Question 4-37
> True or false? Gravitational waves travel at the speed of light. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Confirmed by GW170817.
>
>
> ### Question 4-38
> True or false? LIGO measures the flux of gravitational waves. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It measures the strain (amplitude).
>
>
> ### Question 4-39
> True or false? GW150914 came from merging neutron stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It came from merging black holes.
>
>
> ### Question 4-40
> True or false? Neutron-star mergers make heavy elements such as gold. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Via the r-process.
>
>
> ### Question 4-41
> True or false? The Hulse–Taylor pulsar's orbit is shrinking. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It radiates gravitational waves.
>
>
> ### Question 4-42
> True or false? Black-hole mergers produce bright light. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They emit gravitational waves but essentially no light.
>
>
> ### Question 4-43
> True or false? Mercury's orbit precesses partly because of general relativity. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 43″ per century.
>
>
> ### Question 4-44
> True or false? Small asteroids are spherical because of gravity. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Small bodies keep irregular shapes.
>
>
> ### Question 4-45
> True or false? A gravitational wave stretches space equally in all directions. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It stretches one way and squeezes the perpendicular way.
>
>
> ### Question 4-46
> True or false? The Event Horizon Telescope is an optical telescope. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is a global radio interferometer.
>
>
> ### Question 4-47
> True or false? The Moon's tidal effect on Earth is larger than the Sun's. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About twice as large.
>
>
> ### Question 4-48
> True or false? Spring tides happen when the Sun and Moon are lined up. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** At new and full moon.
>
>
> ### Question 4-49
> True or false? Saturn's rings lie inside its Roche limit. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** So they cannot form a moon.
>
>
> ### Question 4-50
> True or false? A black hole sucks in everything nearby like a vacuum cleaner. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Far away its gravity is the same as any equal mass.
>
>
> ### Question 4-51
> True or false? The event horizon radius is proportional to the black hole's mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $R_S = 2GM/c^2$.
>
>
> ### Question 4-52
> True or false? Gravitational waves travel at the speed of light. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Confirmed by GW170817.
>
>
> ### Question 4-53
> True or false? LIGO measures length changes smaller than a proton. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About $10^{-18}$ m.
>
>
> ### Question 4-54
> True or false? Small asteroids are always spherical. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Their strength resists gravity.
>
>
> ### Question 4-55
> True or false? Earth's tides slow its rotation. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Tidal friction lengthens the day.
>
>
> ### Question 4-56
> True or false? The Moon is moving away from Earth. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 4 cm per year.
>
>
> ### Question 4-57
> Calculate the tidal acceleration across the Earth (radius 6371 km) due to the Moon (mass 7.35 × 10²² kg, distance 3.84 × 10⁸ m). [2]
>
> > [!mine]- Worked answer
> > $\Delta a = 2GMR/d^3$
> > $\Delta a = 2\times6.67\times10^{-11}\times7.35\times10^{22}\times6.37\times10^{6}/(3.84\times10^{8})^3$
> > $\Delta a = 1.10\times10^{-6}$ m s⁻²
> > **Answer: 1.10 × 10⁻⁶ m s⁻²**
>
>
> ### Question 4-58
> Find the fluid Roche limit for a moon of density 1500 kg m⁻³ orbiting Saturn (radius 58,232 km, density 687 kg m⁻³). [2]
>
> > [!mine]- Worked answer
> > $d = 2.44R(\rho_P/\rho_s)^{1/3}$
> > $d = 2.44\times58232\times(687/1500)^{1/3}$
> > $d = 1.10\times10^{5}$ km
> > **Answer: 1.10 × 10⁵ km**
>
>
> ### Question 4-59
> Find the Schwarzschild radius of a 24 solar-mass black hole. [2]
>
> > [!mine]- Worked answer
> > $R_S = 2GM/c^2$
> > $R_S = 2\times6.67\times10^{-11}\times4.77\times10^{31}/(3.00\times10^{8})^2$
> > $R_S = 7.09\times10^{4}$ m $= 70.9$ km
> > **Answer: 70.9 km**
>
>
> ### Question 4-60
> Using the masses and distances of the Sun and Moon, find the ratio of the solar tide to the lunar tide on Earth. [3]
>
> > [!mine]- Worked answer
> > Tidal acceleration $\propto M/d^3$
> > $\text{ratio} = (M_\odot/M_\text{Moon})(d_\text{Moon}/d_\odot)^3$
> > $= (1.99\times10^{30}/7.35\times10^{22})(3.84\times10^{8}/1.50\times10^{11})^3$
> > $= 0.459$
> > **Answer: 0.459**
>
>
> ### Question 4-61
> Two black holes of 24 solar masses each merge. Estimate the energy radiated in gravitational waves using $\Delta E \sim Mc^2/8$. [2]
>
> > [!mine]- Worked answer
> > $\Delta E \sim \tfrac18Mc^2$
> > $M = 24\times1.99\times10^{30} = 4.77\times10^{31}$ kg
> > $\Delta E = 4.77\times10^{31}\times(3.00\times10^{8})^2/8 = 5.36\times10^{47}$ J
> > **Answer: 5.36 × 10⁴⁷ J**
>
>
> ### Question 4-62
> Estimate the gravitational-wave strain at Earth from a 34 $M_\odot$ merger 260 Mpc away, using $h \sim GM/c^2d$. [3]
>
> > [!mine]- Worked answer
> > $h \sim GM/c^2d$
> > $GM/c^2 = 5.02\times10^{4}$ m
> > $d = 260\times3.09\times10^{22} = 8.02\times10^{24}$ m
> > $h \sim 6.26\times10^{-21}$
> > **Answer: 6.26 × 10⁻²¹**
>
>
> ### Question 4-63
> Two black holes with total mass 33 $M_\odot$ orbit with separation 0.018 AU. Find the orbital period in hours. [2]
>
> > [!mine]- Worked answer
> > $P^2 = a^3/M$ (years, AU, $M_\odot$)
> > $P = \sqrt{0.018^3/33} = 4.20\times10^{-4}$ yr
> > $P = 3.69$ h
> > **Answer: 3.69 h**
>
>
> ### Question 4-64
> Calculate the tidal acceleration across the Earth (radius 6371 km) due to the Moon (mass 7.35 × 10²² kg, distance 3.84 × 10⁸ m). [2]
>
> > [!mine]- Worked answer
> > $\Delta a = 2GMR/d^3$
> > $\Delta a = 2\times6.67\times10^{-11}\times7.35\times10^{22}\times6.37\times10^{6}/(3.84\times10^{8})^3$
> > $\Delta a = 1.10\times10^{-6}$ m s⁻²
> > **Answer: 1.10 × 10⁻⁶ m s⁻²**
>
>
> ### Question 4-65
> Find the fluid Roche limit for a moon of density 3300 kg m⁻³ orbiting Earth (radius 6,371 km, density 5514 kg m⁻³). [2]
>
> > [!mine]- Worked answer
> > $d = 2.44R(\rho_P/\rho_s)^{1/3}$
> > $d = 2.44\times6371\times(5514/3300)^{1/3}$
> > $d = 1.84\times10^{4}$ km
> > **Answer: 1.84 × 10⁴ km**
>
>
> ### Question 4-66
> Find the Schwarzschild radius of a 9.6 × 10⁷ solar-mass black hole. [2]
>
> > [!mine]- Worked answer
> > $R_S = 2GM/c^2$
> > $R_S = 2\times6.67\times10^{-11}\times1.91\times10^{38}/(3.00\times10^{8})^2$
> > $R_S = 2.84\times10^{11}$ m $= 2.84\times10^{8}$ km
> > **Answer: 2.84 × 10⁸ km**
>
>
> ### Question 4-67
> Using the masses and distances of the Sun and Moon, find the ratio of the solar tide to the lunar tide on Earth. [3]
>
> > [!mine]- Worked answer
> > Tidal acceleration $\propto M/d^3$
> > $\text{ratio} = (M_\odot/M_\text{Moon})(d_\text{Moon}/d_\odot)^3$
> > $= (1.99\times10^{30}/7.35\times10^{22})(3.84\times10^{8}/1.50\times10^{11})^3$
> > $= 0.459$
> > **Answer: 0.459**
>
>
> ### Question 4-68
> Two black holes of 41 solar masses each merge. Estimate the energy radiated in gravitational waves using $\Delta E \sim Mc^2/8$. [2]
>
> > [!mine]- Worked answer
> > $\Delta E \sim \tfrac18Mc^2$
> > $M = 41\times1.99\times10^{30} = 8.15\times10^{31}$ kg
> > $\Delta E = 8.15\times10^{31}\times(3.00\times10^{8})^2/8 = 9.16\times10^{47}$ J
> > **Answer: 9.16 × 10⁴⁷ J**
>
>
> ### Question 4-69
> Estimate the gravitational-wave strain at Earth from a 42 $M_\odot$ merger 1700 Mpc away, using $h \sim GM/c^2d$. [3]
>
> > [!mine]- Worked answer
> > $h \sim GM/c^2d$
> > $GM/c^2 = 6.20\times10^{4}$ m
> > $d = 1700\times3.09\times10^{22} = 5.25\times10^{25}$ m
> > $h \sim 1.18\times10^{-21}$
> > **Answer: 1.18 × 10⁻²¹**
>
>
> ### Question 4-70
> Two black holes with total mass 14 $M_\odot$ orbit with separation 0.01 AU. Find the orbital period in hours. [2]
>
> > [!mine]- Worked answer
> > $P^2 = a^3/M$ (years, AU, $M_\odot$)
> > $P = \sqrt{0.01^3/14} = 2.67\times10^{-4}$ yr
> > $P = 2.34$ h
> > **Answer: 2.34 h**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
