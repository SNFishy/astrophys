---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 3
page: "questions"
tags: ["oc/ch03", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] [[03 Simple Notes|Simple]] [[03 Derivations|Derivations]] [[03 Flashcards|Flashcards]] **Questions** [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Practice Questions|◀ 2]] [[04 Practice Questions|4 ▶]]

# 3 · Practice Questions

> [!lede]
> 69 questions for chapter 3

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 3})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
> ### Question 3-1
> Derive Kepler's third law for a circular orbit and explain how it is used to measure masses. [4]
>
> > [!mine]- Mark scheme
> > - centripetal acceleration $v^2/r$ supplied by gravity $GM/r^2$ ✓
> > - $v = 2\pi r/P$ ✓
> > - gives $P^2 = 4\pi^2r^3/GM$ ✓
> > - measuring $P$ and $r$ of an orbiting body gives $M$ (e.g. Sun from Earth, planets from moons) ✓
>
>
> ### Question 3-2
> A comet has perihelion 0.5 AU and aphelion 9.5 AU. Find $a$, $e$ and the period. [3]
>
> > [!mine]- Mark scheme
> > - $a = (0.5 + 9.5)/2 = 5$ AU ✓
> > - $e = (r_a - r_p)/(r_a + r_p) = 0.9$ ✓
> > - $P = 5^{3/2} = 11.2$ yr ✓
>
>
> ### Question 3-3
> Explain, using the effective potential, why orbits are bounded and why dissipation circularises them. [4]
>
> > [!mine]- Mark scheme
> > - $E = \tfrac12mv_r^2 + U_\text{eff}$ with $U_\text{eff} = L^2/2mr^2 - GMm/r$ ✓
> > - for $E<0$, $r$ is confined between two turning points where $E = U_\text{eff}$ ✓
> > - circular orbit at the minimum of $U_\text{eff}$ is the lowest energy for given $L$ ✓
> > - dissipation removes energy at fixed $L$, so the orbit moves towards the minimum ⇒ circular ✓
>
>
> ### Question 3-4
> Describe how visual, spectroscopic and eclipsing binaries are used to find stellar masses. [5]
>
> > [!mine]- Mark scheme
> > - visual: angular orbit plus distance gives $a$ ✓
> > - Kepler's third law gives $M_1 + M_2$; distances from centre of mass give $M_1/M_2$ ✓
> > - spectroscopic: Doppler velocity curves give $v_1, v_2$ and $P$; $M_1v_1 = M_2v_2$ ✓
> > - only $M\sin^3i$ found because inclination unknown ✓
> > - eclipsing: $i \approx 90°$ so true masses (and radii from eclipse timing) ✓
>
>
> ### Question 3-5
> Show that the escape speed from the surface of a body is $\sqrt{2GM/R}$ and calculate it for Earth ($M = 6.0\times10^{24}$ kg, $R = 6.4\times10^6$ m). [3]
>
> > [!mine]- Mark scheme
> > - to escape, total energy $\tfrac12mv^2 - GMm/R \ge 0$ ✓
> > - so $v_\text{esc} = \sqrt{2GM/R}$ ✓
> > - $= \sqrt{2\times6.67\times10^{-11}\times6.0\times10^{24}/6.4\times10^6} = 1.1\times10^4$ m s⁻¹ ✓
>
>
> ### Question 3-6
> A moon orbits a planet in a circle of radius $4.0\times10^8$ m with period 27 days. Calculate the planet's mass. [3]
>
> > [!mine]- Mark scheme
> > - $M = 4\pi^2r^3/(GP^2)$ ✓
> > - $P = 2.33\times10^6$ s ✓
> > - $M = 6.0\times10^{24}$ kg ✓
>
>
> ### Question 3-7
> Show that the escape speed from Earth is about 11 km s⁻¹. ($M = 6.0\times10^{24}$ kg, $R = 6.4\times10^6$ m.) [2]
>
> > [!mine]- Mark scheme
> > - $v = \sqrt{2GM/R}$ ✓
> > - $= \sqrt{2\times6.67\times10^{-11}\times6.0\times10^{24}/6.4\times10^6} = 1.1\times10^4$ m s⁻¹ ✓
>
>
> ### Question 3-8
> Explain why Kepler's second law follows from conservation of angular momentum. [4]
>
> > [!mine]- Model answer
> > Gravity from the Sun points along the line to the Sun, so it is a central force with no torque, and the planet's angular momentum $L = mr^2\,d\theta/dt$ stays constant. The area swept per unit time is $\tfrac12r^2\,d\theta/dt = L/2m$, which is therefore constant: equal areas in equal times.
>
>
> ### Question 3-9
> Explain why outer planets have longer periods. [3]
>
> > [!mine]- Model answer
> > An outer planet has farther to travel round a bigger circle, and because gravity is weaker there it also moves more slowly, $v = \sqrt{GM/r}$. Together these give $P = 2\pi r/v \propto r^{3/2}$.
>
>
> ### Question 3-10
> Explain how Kepler's third law can be used to measure the mass of a star or planet. [4]
>
> > [!mine]- Model answer
> > Gravity provides the centripetal acceleration, giving $P^2 = 4\pi^2a^3/GM$. Measuring the period and semi-major axis of an orbiting body (a planet, moon or companion star) therefore gives the central mass, $M = 4\pi^2a^3/GP^2$, without needing to know what it is made of.
>
>
> ### Question 3-11
> Explain why an orbit's energy does not depend on its eccentricity. [4]
>
> > [!mine]- Model answer
> > At perihelion the planet is deeper in the potential well but moving faster; at aphelion it is higher but slower. Working through with conservation of angular momentum, the eccentricity terms cancel and $E = -GMm/2a$. So all orbits with the same $a$ share the same energy and period.
>
>
> ### Question 3-12
> Explain why a body with any angular momentum cannot fall directly onto the central mass. [4]
>
> > [!mine]- Model answer
> > Conservation of angular momentum forces the sideways speed to rise as $1/r$, so the sideways kinetic energy $L^2/2mr^2$ grows faster than the gravitational energy falls. This centrifugal barrier makes the body turn round before $r = 0$; only a body with exactly zero angular momentum hits the centre.
>
>
> ### Question 3-13
> Explain why orbits tend to become circular when energy is dissipated. [4]
>
> > [!mine]- Model answer
> > For a given angular momentum the circular orbit has the lowest energy, sitting at the bottom of the effective potential. Processes such as tides, gas drag or collisions remove energy but conserve angular momentum, so the orbit sinks towards the bottom of the bowl and its eccentricity falls.
>
>
> ### Question 3-14
> Explain why a spectroscopic binary gives only $M\sin^3i$. [4]
>
> > [!mine]- Model answer
> > The Doppler effect measures only the line-of-sight component of each star's velocity, $v\sin i$. Kepler's third law uses the true speeds, so the masses derived carry factors of $\sin^3i$. Unless the inclination is known (e.g. eclipses), only these lower limits can be found.
>
>
> ### Question 3-15
> Explain why eclipsing binaries give the most reliable stellar masses and radii. [4]
>
> > [!mine]- Model answer
> > Eclipses happen only when the orbit is nearly edge-on, so $\sin i \approx 1$ and the Doppler velocities are the true speeds, giving true masses. The durations of the eclipses and the speeds give the sizes of the stars directly.
>
>
> ### Question 3-16
> Explain why the escape speed is $\sqrt2$ times the circular speed. [4]
>
> > [!mine]- Model answer
> > Escape needs total energy zero: $\tfrac12v^2 = GM/r$, so $v_\text{esc} = \sqrt{2GM/r}$. A circular orbit has $v^2 = GM/r$. The ratio is therefore $\sqrt2$.
>
>
> ### Question 3-17
> Explain how the effective potential classifies orbits. [4]
>
> > [!mine]- Model answer
> > Radial motion is like a marble in a bowl of shape $U_\text{eff}(r)$. If $E$ equals the minimum the radius never changes (a circle). If $E$ is negative but above the minimum, $r$ oscillates between two turning points (an ellipse). If $E \ge 0$ there is only one turning point and the body escapes (parabola or hyperbola).
>
>
> ### Question 3-18
> Explain why in a binary the more massive star moves less. [4]
>
> > [!mine]- Model answer
> > Both stars orbit their common centre of mass with the same period, and $M_1a_1 = M_2a_2$. The heavier star is closer to the centre of mass, so it moves on a smaller orbit at a lower speed.
>
>
> ### Question 3-19
> Explain why Kepler's laws led Newton to an inverse-square law of gravity. [4]
>
> > [!mine]- Model answer
> > Calculating the acceleration of a body that moves on an ellipse with Kepler's timing shows that it always points at the Sun and is proportional to $1/r^2$, with a strength set by the constant in the third law. So Kepler's empirical laws require exactly an inverse-square central force, $GM/r^2$.
>
>
> ### Question 3-20
> Explain why planets move fastest when closest to the Sun. [4]
>
> > [!mine]- Model answer
> > Gravity is a central force so it exerts no torque about the Sun and angular momentum $L = mvr$ (at the ends of the orbit) is conserved. When $r$ is smallest, $v$ must be largest. Equivalently, potential energy falls as the planet approaches, so kinetic energy rises.
>
>
> ### Question 3-21
> Explain why an object in orbit is in free fall. [4]
>
> > [!mine]- Model answer
> > The only force on it is gravity, so it is continually accelerating towards the central body. Its sideways speed means it keeps missing, so it falls around the body rather than into it.
>
>
> ### Question 3-22
> Explain why the total energy of a bound orbit is negative. [4]
>
> > [!mine]- Model answer
> > Potential energy is defined as zero at infinite separation, so a bound object has negative potential energy. In a bound orbit the kinetic energy is too small to reach infinity, so kinetic plus potential energy is less than zero.
>
>
> ### Question 3-23
> Explain how the mass of the Sun can be found from Earth's orbit. [4]
>
> > [!mine]- Model answer
> > Gravity provides the centripetal force: $GMm/r^2 = mv^2/r$ with $v = 2\pi r/P$. This gives $M = 4\pi^2 r^3/(GP^2)$, so measuring 1 AU and one year gives the Sun's mass, about $2\times10^{30}$ kg.
>
>
> ### Question 3-24
> Explain why satellites lose energy but speed up when they experience atmospheric drag. [4]
>
> > [!mine]- Model answer
> > Drag removes energy, so the satellite drops to a lower orbit with more negative total energy. In a lower circular orbit the speed $\sqrt{GM/r}$ is higher: potential energy falls by twice as much as kinetic energy rises.
>
>
> ### Question 3-25
> Explain what the effective potential tells you about an orbit. [5]
>
> > [!mine]- Model answer
> > It adds a centrifugal term $L^2/2mr^2$ to the gravitational potential energy. Comparing the total energy with this curve shows the range of radii the object can reach: energy at the minimum gives a circular orbit, slightly above gives an ellipse, and zero or positive energy is unbound.
>
>
> ### Question 3-26
> True or false? The Sun lies at the centre of each planet's elliptical orbit. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It lies at one focus.
>
>
> ### Question 3-27
> True or false? Planets move fastest at perihelion. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Equal areas in equal times.
>
>
> ### Question 3-28
> True or false? Kepler's third law says $P \propto a^{3/2}$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Equivalent to $P^2 \propto a^3$.
>
>
> ### Question 3-29
> True or false? Kepler explained why his laws hold. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Newton did, with his laws of motion and gravity.
>
>
> ### Question 3-30
> True or false? Gravity from the Sun exerts a torque on a planet. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is a central force.
>
>
> ### Question 3-31
> True or false? An orbit's energy depends only on its semi-major axis. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $E = -GMm/2a$.
>
>
> ### Question 3-32
> True or false? Escape speed is twice the circular speed. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is $\sqrt2$ times.
>
>
> ### Question 3-33
> True or false? A parabolic orbit has zero total energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The boundary between bound and unbound.
>
>
> ### Question 3-34
> True or false? 'Oumuamua was bound to the Sun. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It followed a hyperbolic orbit.
>
>
> ### Question 3-35
> True or false? A circular orbit has the minimum energy for a given angular momentum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It sits at the bottom of the effective potential.
>
>
> ### Question 3-36
> True or false? In a binary, the more massive star moves faster. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It moves slower, nearer the centre of mass.
>
>
> ### Question 3-37
> True or false? Kepler's third law gives the sum of the masses in a binary. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $M_1 + M_2$.
>
>
> ### Question 3-38
> True or false? Eclipsing binaries are seen nearly edge-on. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** So $\sin i \approx 1$.
>
>
> ### Question 3-39
> True or false? The semi-minor axis of an ellipse is $a\sqrt{1-e^2}$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $b$.
>
>
> ### Question 3-40
> True or false? Orbits with the same $a$ but different $e$ have different periods. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** The period depends only on $a$.
>
>
> ### Question 3-41
> True or false? Earth's orbital eccentricity is about 0.017. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Nearly circular.
>
>
> ### Question 3-42
> True or false? A body with zero angular momentum falls straight into the central mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** No centrifugal barrier.
>
>
> ### Question 3-43
> True or false? Circular orbital speed increases with radius. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It falls as $r^{-1/2}$.
>
>
> ### Question 3-44
> True or false? Jupiter's moons obey $P \propto a^{3/2}$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** With a different constant set by Jupiter's mass.
>
>
> ### Question 3-45
> True or false? The velocity vector of a planet traces an ellipse. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It traces a circle.
>
>
> ### Question 3-46
> True or false? Kepler's laws apply only to the Solar System. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They apply to any two-body orbit under gravity.
>
>
> ### Question 3-47
> True or false? The Sun sits at the centre of a planet's elliptical orbit. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It sits at one focus.
>
>
> ### Question 3-48
> True or false? Astronauts in orbit are weightless because there is no gravity there. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Gravity is about 90% of surface value; they are in free fall.
>
>
> ### Question 3-49
> True or false? Escape speed does not depend on the mass of the escaping object. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $v_{esc} = \sqrt{2GM/r}$.
>
>
> ### Question 3-50
> True or false? An orbit with zero total energy is a parabola. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The boundary between bound and unbound.
>
>
> ### Question 3-51
> True or false? Kepler's third law in solar units is $P^2 = a^3/M$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** P in years, a in AU, M in solar masses.
>
>
> ### Question 3-52
> True or false? Both stars in a binary orbit their common centre of mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** The heavier star moves less.
>
>
> ### Question 3-53
> True or false? A higher circular orbit has a higher orbital speed. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $v \propto r^{-1/2}$.
>
>
> ### Question 3-54
> True or false? Gravity obeys an inverse-square law. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $F = GMm/r^2$.
>
>
> ### Question 3-55
> True or false? The semi-major axis is half the longest diameter of an ellipse. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** That defines $a$.
>
>
> ### Question 3-56
> A planet orbits a star of 1.5 solar masses with semi-major axis 0.35 AU. Find its orbital period in years. [2]
>
> > [!mine]- Worked answer
> > Kepler's third law in solar units: $P^2 = a^3/M$
> > $P^2 = 0.35^3/1.5 = 0.0286$
> > $P = 0.169$ yr
> > **Answer: 0.169 yr**
>
>
> ### Question 3-57
> Titan orbits Saturn with semi-major axis 1,221,870 km and period 15.95 days. Find the mass of Saturn. [3]
>
> > [!mine]- Worked answer
> > $M = 4\pi^2a^3/GP^2$
> > $a = 1.22\times10^{9}$ m, $P = 1.38\times10^{6}$ s
> > $M = 4\pi^2(1.22\times10^{9})^3/(6.67\times10^{-11}\times(1.38\times10^{6})^2)$
> > $M = 5.68\times10^{26}$ kg
> > **Answer: 5.68 × 10²⁶ kg**
>
>
> ### Question 3-58
> Find the speed of a circular orbit around the Earth (mass 5.97 × 10²⁴ kg) at a radius of 7.87 × 10⁶ m. [2]
>
> > [!mine]- Worked answer
> > $v = \sqrt{GM/r}$
> > $v = \sqrt{6.67\times10^{-11}\times5.97\times10^{24}/7.87\times10^{6}}$
> > $v = 7120$ m s⁻¹ $= 7.12$ km s⁻¹
> > **Answer: 7.12 km s⁻¹**
>
>
> ### Question 3-59
> Calculate the escape speed from the surface of Mars (mass 6.42 × 10²³ kg, radius 3390 km). [2]
>
> > [!mine]- Worked answer
> > $v_\text{esc} = \sqrt{2GM/R}$
> > $v = \sqrt{2\times6.67\times10^{-11}\times6.42\times10^{23}/3.39\times10^{6}}$
> > $v = 5.03$ km s⁻¹
> > **Answer: 5.03 km s⁻¹**
>
>
> ### Question 3-60
> A comet orbits the Sun with $a = 18$ AU and $e = 0.3$. Find its speed at perihelion. [3]
>
> > [!mine]- Worked answer
> > $r_p = a(1-e) = 12.6$ AU
> > Vis-viva: $v^2 = GM(2/r - 1/a)$
> > $v^2 = 1.33\times10^{20}(2/1.88\times10^{12} - 1/2.69\times10^{12})$
> > $v = 9.57$ km s⁻¹
> > **Answer: 9.57 km s⁻¹**
>
>
> ### Question 3-61
> An orbit has eccentricity 0.54. By what factor is the speed at perihelion greater than the speed at aphelion? [2]
>
> > [!mine]- Worked answer
> > Angular momentum: $v_pr_p = v_ar_a$
> > $v_p/v_a = r_a/r_p = (1+e)/(1-e)$
> > $v_p/v_a = 1.54/0.46 = 3.35$
> > **Answer: 3.35**
>
>
> ### Question 3-62
> A 780 kg satellite is in a circular orbit 9500 km above the Earth's surface. Find its total orbital energy. [3]
>
> > [!mine]- Worked answer
> > $E = -GMm/2a$
> > $a = 6.37\times10^{6} + 9.50\times10^{6} = 1.59\times10^{7}$ m
> > $E = -6.67\times10^{-11}\times5.97\times10^{24}\times780/(2\times1.59\times10^{7})$
> > $E = -9.79\times10^{9}$ J
> > **Answer: -9.79 × 10⁹ J**
>
>
> ### Question 3-63
> Two stars of 5.4 and 2.8 solar masses are 12 AU apart. How far is the heavier star from the centre of mass? [2]
>
> > [!mine]- Worked answer
> > $m_1r_1 = m_2r_2$, $r_1 + r_2 = a$
> > $r_1 = am_2/(m_1 + m_2)$
> > $r_1 = 12\times2.8/8.20 = 4.10$ AU
> > **Answer: 4.10 AU**
>
>
> ### Question 3-64
> A planet orbits a star of 2.0 solar masses with semi-major axis 1.7 AU. Find its orbital period in years. [2]
>
> > [!mine]- Worked answer
> > Kepler's third law in solar units: $P^2 = a^3/M$
> > $P^2 = 1.7^3/2.0 = 2.46$
> > $P = 1.57$ yr
> > **Answer: 1.57 yr**
>
>
> ### Question 3-65
> Ganymede orbits Jupiter with semi-major axis 1,070,400 km and period 7.155 days. Find the mass of Jupiter. [3]
>
> > [!mine]- Worked answer
> > $M = 4\pi^2a^3/GP^2$
> > $a = 1.07\times10^{9}$ m, $P = 6.18\times10^{5}$ s
> > $M = 4\pi^2(1.07\times10^{9})^3/(6.67\times10^{-11}\times(6.18\times10^{5})^2)$
> > $M = 1.90\times10^{27}$ kg
> > **Answer: 1.90 × 10²⁷ kg**
>
>
> ### Question 3-66
> Find the speed of a circular orbit around the Sun (mass 1.99 × 10³⁰ kg) at a radius of 1.65 × 10¹¹ m. [2]
>
> > [!mine]- Worked answer
> > $v = \sqrt{GM/r}$
> > $v = \sqrt{6.67\times10^{-11}\times1.99\times10^{30}/1.65\times10^{11}}$
> > $v = 2.84\times10^{4}$ m s⁻¹ $= 28.4$ km s⁻¹
> > **Answer: 28.4 km s⁻¹**
>
>
> ### Question 3-67
> Calculate the escape speed from the surface of Jupiter (mass 1.90 × 10²⁷ kg, radius 6.99 × 10⁴ km). [2]
>
> > [!mine]- Worked answer
> > $v_\text{esc} = \sqrt{2GM/R}$
> > $v = \sqrt{2\times6.67\times10^{-11}\times1.90\times10^{27}/6.99\times10^{7}}$
> > $v = 60.2$ km s⁻¹
> > **Answer: 60.2 km s⁻¹**
>
>
> ### Question 3-68
> A comet orbits the Sun with $a = 4$ AU and $e = 0.28$. Find its speed at perihelion. [3]
>
> > [!mine]- Worked answer
> > $r_p = a(1-e) = 2.88$ AU
> > Vis-viva: $v^2 = GM(2/r - 1/a)$
> > $v^2 = 1.33\times10^{20}(2/4.31\times10^{11} - 1/5.98\times10^{11})$
> > $v = 19.9$ km s⁻¹
> > **Answer: 19.9 km s⁻¹**
>
>
> ### Question 3-69
> An orbit has eccentricity 0.23. By what factor is the speed at perihelion greater than the speed at aphelion? [2]
>
> > [!mine]- Worked answer
> > Angular momentum: $v_pr_p = v_ar_a$
> > $v_p/v_a = r_a/r_p = (1+e)/(1-e)$
> > $v_p/v_a = 1.23/0.77 = 1.60$
> > **Answer: 1.60**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
