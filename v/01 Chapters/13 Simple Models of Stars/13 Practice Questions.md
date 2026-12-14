---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 13
page: "questions"
tags: ["oc/ch13", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Derivations|Derivations]] [[13 Flashcards|Flashcards]] **Questions** [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Practice Questions|◀ 12]] [[14 Practice Questions|14 ▶]]

# 13 · Practice Questions

> [!lede]
> 51 questions for chapter 13

> [!about]- How this page works
> 37 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 13})
```

> [!list]- Show all 51 questions as one long list (for searching or printing)
> ### Question 13-1
> Estimate the central temperature of a main-sequence star with $M = 10\,M_\odot$ and $R = 6\,R_\odot$, taking $\mu = 0.6$. ($M_\odot = 2.0\times10^{30}$ kg, $R_\odot = 7.0\times10^8$ m.) [3]
>
> > [!mine]- Mark scheme
> > - $T_c \approx GM\mu m_H/kR$ ✓
> > - $= 6.67\times10^{-11}\times2\times10^{31}\times0.6\times1.67\times10^{-27}/(1.38\times10^{-23}\times4.2\times10^9)$ ✓
> > - $\approx 2.3\times10^7$ K ✓
>
>
> ### Question 13-2
> Use hydrostatic equilibrium to estimate the central pressure of the Sun. ($\bar\rho = 1.4\times10^3$ kg m⁻³.) [4]
>
> > [!mine]- Mark scheme
> > - $dP/dr = -GM_r\rho/r^2$ ✓
> > - approximate $dP/dr \approx -P_c/R$, $M_r = M/2$, $r = R/2$, $\rho = \bar\rho$ ✓
> > - $P_c \approx 2GM\bar\rho/R$ ✓
> > - $= 2\times6.67\times10^{-11}\times2\times10^{30}\times1400/7\times10^8 \approx 5\times10^{14}$ Pa ✓
>
>
> ### Question 13-3
> Show that the root-mean-square distance in a random walk of $N$ steps is $\sqrt N\ell$, and hence estimate the photon diffusion time of the Sun for $\ell = 1$ mm. [5]
>
> > [!mine]- Mark scheme
> > - $\vec r = \sum\vec r_i$, so $r^2 = \sum r_i^2 + \sum_{i\ne j}\vec r_i\cdot\vec r_j$ ✓
> > - cross terms average to zero for random directions ✓
> > - $\langle r^2\rangle = N\ell^2$ so $d = \sqrt N\ell$ ✓
> > - $N = (R/\ell)^2$, time $= N\ell/c = R^2/\ell c$ ✓
> > - $= (7\times10^8)^2/(10^{-3}\times3\times10^8) \approx 1.6\times10^{12}$ s ≈ 50 000 yr ✓
>
>
> ### Question 13-4
> Explain how the simple stellar model predicts $L \propto M^3$ for main-sequence stars. [4]
>
> > [!mine]- Mark scheme
> > - $L \sim$ energy content / diffusion time $\sim aT_c^4R^3/(R^2/\ell c)$ ✓
> > - $\ell = 1/n\sigma \propto R^3/M$ ✓
> > - $T_c$ fixed by fusion thermostat, so $R \propto M$ ✓
> > - $L \propto R^4/M \propto M^3$ ✓
>
>
> ### Question 13-5
> Explain why a contracting cloud heats up, using the virial theorem. [3]
>
> > [!mine]- Mark scheme
> > - $2K + U = 0$ ✓
> > - contraction makes $U$ more negative, releasing energy ✓
> > - half is radiated and half increases $K$, so temperature rises ✓
>
>
> ### Question 13-6
> Explain why a star does not collapse under its own gravity. [4]
>
> > [!mine]- Model answer
> > As gravity compresses the gas, the particles collide more often, and the released gravitational energy heats them so collisions are more energetic. The pressure therefore rises inwards, and the outward pressure gradient balances gravity in hydrostatic equilibrium.
>
>
> ### Question 13-7
> Explain why pressure must decrease outwards in a star. [3]
>
> > [!mine]- Model answer
> > Each layer must be supported against the weight of the layers above it. Hydrostatic equilibrium, $dP/dr = -GM_r\rho/r^2$, shows that the pressure gradient is negative everywhere, with the highest pressure at the centre.
>
>
> ### Question 13-8
> Explain why the central temperature of a star can be estimated without knowing its energy source. [4]
>
> > [!mine]- Model answer
> > The estimate uses only hydrostatic balance (gravity versus pressure) and the ideal gas law. Whatever heats the gas, it must reach $kT_c \sim GM\bar m/R$ to supply enough pressure to hold the star up.
>
>
> ### Question 13-9
> Explain why main-sequence stars all have similar central temperatures. [4]
>
> > [!mine]- Model answer
> > Fusion rates rise steeply with temperature. If the core were cooler, fusion would slow, the star would contract and heat up; if hotter, fusion would surge, the star would expand and cool. So the core settles just above the hydrogen ignition temperature, about $10^7$ K.
>
>
> ### Question 13-10
> Explain why main-sequence stars have radii roughly proportional to their masses. [3]
>
> > [!mine]- Model answer
> > Hydrostatic balance gives $T_c \propto M/R$. Since fusion holds $T_c$ nearly constant for all hydrogen-burning stars, $M/R$ must be nearly constant, so $R \propto M$.
>
>
> ### Question 13-11
> Explain why photons take so long to escape from the Sun. [4]
>
> > [!mine]- Model answer
> > The interior is so dense and ionised that a photon travels only about a millimetre before being scattered or absorbed. Its path is a random walk, so its distance grows only as $\sqrt N$, and reaching the surface takes about $(R/\ell)^2$ steps, or tens of thousands of years.
>
>
> ### Question 13-12
> Explain why the Sun's surface is about 1000 times cooler than its core. [3]
>
> > [!mine]- Model answer
> > The core temperature is fixed near $10^7$ K by fusion. Heat diffuses out slowly, and the surface flux and temperature are set by how much leaks through the opaque interior. The ratio of temperatures scales as $(\ell/R)^{1/4} \approx (10^{-12})^{1/4} = 10^{-3}$.
>
>
> ### Question 13-13
> Explain why a star's luminosity is set by radiative diffusion rather than by its fusion rate. [3]
>
> > [!mine]- Model answer
> > Fusion self-regulates: if it produced more energy than leaked out, the core would expand, cool and slow the reactions. So in a steady state the fusion rate adjusts to match the rate at which radiation diffuses out, which depends on the star's mass, size and opacity.
>
>
> ### Question 13-14
> Explain how the simple model leads to $L \propto M^3$. [5]
>
> > [!mine]- Model answer
> > The radiation energy inside is about $aT_c^4R^3$ and leaks out over $R^2/\ell c$, so $L \sim acT_c^4R\ell$. The mean free path $\ell \propto R^3/M$, so $L \propto T_c^4R^4/M$. With $T_c$ constant and $R \propto M$, this gives $L \propto M^3$.
>
>
> ### Question 13-15
> Explain why a contracting star heats up rather than cools. [3]
>
> > [!mine]- Model answer
> > The virial theorem says $2K + U = 0$. As the star contracts, $U$ becomes more negative, releasing energy; half is radiated away and half goes into thermal energy $K$. So contraction raises the temperature, which is how protostars reach ignition.
>
>
> ### Question 13-16
> Explain why massive stars have convective cores while the Sun has a convective envelope. [3]
>
> > [!mine]- Model answer
> > In massive stars the CNO cycle is so temperature-sensitive that energy release is concentrated in a tiny core, demanding a steep temperature gradient that radiation cannot carry, so the core convects. In the Sun the outer layers are cool and very opaque, which makes the radiative gradient too steep there, so the envelope convects.
>
>
> ### Question 13-17
> Explain why the free-fall time shows that stars must be in equilibrium. [3]
>
> > [!mine]- Model answer
> > Without pressure the Sun would collapse in about half an hour. Yet the Sun has shone steadily for billions of years. So gravity must be almost exactly balanced by pressure at every radius: the Sun is in hydrostatic equilibrium.
>
>
> ### Question 13-18
> True or false? Without pressure the Sun would collapse in about 30 minutes. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Free-fall time.
>
>
> ### Question 13-19
> True or false? Pressure in a star increases outwards. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It decreases outwards.
>
>
> ### Question 13-20
> True or false? Gravity at radius $r$ depends only on the mass inside $r$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Shell theorem.
>
>
> ### Question 13-21
> True or false? The central temperature estimate requires knowing the energy source. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only hydrostatic balance and the gas law.
>
>
> ### Question 13-22
> True or false? Fully ionised hydrogen has mean molecular weight 1. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** 0.5.
>
>
> ### Question 13-23
> True or false? Contracting stars cool down. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They heat up (virial theorem).
>
>
> ### Question 13-24
> True or false? All hydrogen-burning stars have similar central temperatures. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Fusion thermostat.
>
>
> ### Question 13-25
> True or false? Main-sequence radius increases roughly in proportion to mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $R \propto M$.
>
>
> ### Question 13-26
> True or false? Photons travel straight out of the Sun in seconds. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They random-walk for millennia.
>
>
> ### Question 13-27
> True or false? In a random walk, distance grows linearly with time. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** As $\sqrt t$.
>
>
> ### Question 13-28
> True or false? The Sun's average photon mean free path is about 1 mm. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** From detailed opacity calculations.
>
>
> ### Question 13-29
> True or false? A star's luminosity is set by its fusion rate alone. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Fusion adjusts to the diffusion rate.
>
>
> ### Question 13-30
> True or false? The simple model gives $L \propto M^3$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** With $R \propto M$.
>
>
> ### Question 13-31
> True or false? The Sun's core is convective. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Its envelope is.
>
>
> ### Question 13-32
> True or false? Granulation shows convection at the Sun's surface. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Tops of convection cells.
>
>
> ### Question 13-33
> True or false? Massive stars have convective cores. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** CNO cycle.
>
>
> ### Question 13-34
> True or false? The lowest-mass red dwarfs are fully convective. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Convection throughout.
>
>
> ### Question 13-35
> True or false? Radiation pressure limits the maximum stellar mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Around 100 $M_\odot$.
>
>
> ### Question 13-36
> True or false? Betelgeuse is about 10 times the Sun's radius. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** About 1000 times.
>
>
> ### Question 13-37
> True or false? The true central pressure of the Sun is lower than the simple estimate. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Higher, about $2\times10^{16}$ Pa.
>
>
> ### Question 13-38
> Find the free-fall time of a cloud or star of mean density 1.00 × 10⁻¹⁷ kg m⁻³. [2]
>
> > [!mine]- Worked answer
> > $t_\text{ff} = \sqrt{3\pi/32G\rho}$
> > $= \sqrt{3\pi/(32\times6.67\times10^{-11}\times1.00\times10^{-17})}$
> > $= 2.10\times10^{13}$ s
> > **Answer: 2.10 × 10¹³ s**
>
>
> ### Question 13-39
> Estimate the central pressure of a star of 5.3 $M_\odot$ and 2.5 $R_\odot$ using $P_c \approx 2GM\bar\rho/R$. [3]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3 = 478$ kg m⁻³
> > $P_c \approx 2GM\bar\rho/R$
> > $P_c = 2\times6.67\times10^{-11}\times1.05\times10^{31}\times478/1.74\times10^{9} = 3.87\times10^{14}$ Pa
> > **Answer: 3.87 × 10¹⁴ Pa**
>
>
> ### Question 13-40
> Estimate the central temperature of a main-sequence star of 1.5 $M_\odot$ and radius 1.38 $R_\odot$, using $T_c \approx GM\mu m_H/kR$ with $\mu = 0.6$. [3]
>
> > [!mine]- Worked answer
> > $T_c \approx GM\mu m_H/kR$
> > $= 6.67\times10^{-11}\times2.98\times10^{30}\times0.6\times1.67\times10^{-27}/(1.38\times10^{-23}\times9.62\times10^{8})$
> > $T_c = 1.50\times10^{7}$ K
> > **Answer: 1.50 × 10⁷ K**
>
>
> ### Question 13-41
> Photons in a star of radius 2 $R_\odot$ have a mean free path of 0.0100 m. Estimate the photon diffusion time in years. [2]
>
> > [!mine]- Worked answer
> > $t \approx R^2/\ell c$
> > $= (1.39\times10^{9})^2/(0.0100\times3.00\times10^{8})$
> > $= 6.46\times10^{11}$ s $= 2.05\times10^{4}$ yr
> > **Answer: 2.05 × 10⁴ yr**
>
>
> ### Question 13-42
> Find the gravitational potential energy $3GM^2/5R$ of a uniform star of 2.8 $M_\odot$ and 1.8 $R_\odot$, and hence its thermal energy from the virial theorem. Give the thermal energy. [3]
>
> > [!mine]- Worked answer
> > $|E_g| = 3GM^2/5R$
> > $|E_g| = 3\times6.67\times10^{-11}\times(5.57\times10^{30})^2/(5\times1.25\times10^{9}) = 9.92\times10^{41}$ J
> > Virial: $E_\text{th} = |E_g|/2 = 4.96\times10^{41}$ J
> > **Answer: 4.96 × 10⁴¹ J**
>
>
> ### Question 13-43
> The diffusion model gives $L \propto M^3$. By what factor is the luminosity of a 2 $M_\odot$ star larger than the Sun's? [1]
>
> > [!mine]- Worked answer
> > $L \propto M^3$
> > $L/L_\odot = 2^3$
> > $= 8.00$
> > **Answer: 8.00**
>
>
> ### Question 13-44
> Find the free-fall time of a cloud or star of mean density 1410 kg m⁻³. [2]
>
> > [!mine]- Worked answer
> > $t_\text{ff} = \sqrt{3\pi/32G\rho}$
> > $= \sqrt{3\pi/(32\times6.67\times10^{-11}\times1410)}$
> > $= 1770$ s
> > **Answer: 1770 s**
>
>
> ### Question 13-45
> Estimate the central pressure of a star of 2.1 $M_\odot$ and 2.4 $R_\odot$ using $P_c \approx 2GM\bar\rho/R$. [3]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3 = 214$ kg m⁻³
> > $P_c \approx 2GM\bar\rho/R$
> > $P_c = 2\times6.67\times10^{-11}\times4.18\times10^{30}\times214/1.67\times10^{9} = 7.15\times10^{13}$ Pa
> > **Answer: 7.15 × 10¹³ Pa**
>
>
> ### Question 13-46
> Estimate the central temperature of a main-sequence star of 5.7 $M_\odot$ and radius 4.02 $R_\odot$, using $T_c \approx GM\mu m_H/kR$ with $\mu = 0.6$. [3]
>
> > [!mine]- Worked answer
> > $T_c \approx GM\mu m_H/kR$
> > $= 6.67\times10^{-11}\times1.13\times10^{31}\times0.6\times1.67\times10^{-27}/(1.38\times10^{-23}\times2.80\times10^{9})$
> > $T_c = 1.96\times10^{7}$ K
> > **Answer: 1.96 × 10⁷ K**
>
>
> ### Question 13-47
> Photons in a star of radius 0.5 $R_\odot$ have a mean free path of 1.00 × 10⁻³ m. Estimate the photon diffusion time in years. [2]
>
> > [!mine]- Worked answer
> > $t \approx R^2/\ell c$
> > $= (3.48\times10^{8})^2/(1.00\times10^{-3}\times3.00\times10^{8})$
> > $= 4.04\times10^{11}$ s $= 1.28\times10^{4}$ yr
> > **Answer: 1.28 × 10⁴ yr**
>
>
> ### Question 13-48
> Find the gravitational potential energy $3GM^2/5R$ of a uniform star of 4.7 $M_\odot$ and 2.4 $R_\odot$, and hence its thermal energy from the virial theorem. Give the thermal energy. [3]
>
> > [!mine]- Worked answer
> > $|E_g| = 3GM^2/5R$
> > $|E_g| = 3\times6.67\times10^{-11}\times(9.35\times10^{30})^2/(5\times1.67\times10^{9}) = 2.10\times10^{42}$ J
> > Virial: $E_\text{th} = |E_g|/2 = 1.05\times10^{42}$ J
> > **Answer: 1.05 × 10⁴² J**
>
>
> ### Question 13-49
> The diffusion model gives $L \propto M^3$. By what factor is the luminosity of a 3 $M_\odot$ star larger than the Sun's? [1]
>
> > [!mine]- Worked answer
> > $L \propto M^3$
> > $L/L_\odot = 3^3$
> > $= 27.0$
> > **Answer: 27.0**
>
>
> ### Question 13-50
> Find the free-fall time of a cloud or star of mean density 1410 kg m⁻³. [2]
>
> > [!mine]- Worked answer
> > $t_\text{ff} = \sqrt{3\pi/32G\rho}$
> > $= \sqrt{3\pi/(32\times6.67\times10^{-11}\times1410)}$
> > $= 1770$ s
> > **Answer: 1770 s**
>
>
> ### Question 13-51
> Estimate the central pressure of a star of 1.8 $M_\odot$ and 0.69 $R_\odot$ using $P_c \approx 2GM\bar\rho/R$. [3]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3 = 7730$ kg m⁻³
> > $P_c \approx 2GM\bar\rho/R$
> > $P_c = 2\times6.67\times10^{-11}\times3.58\times10^{30}\times7730/4.80\times10^{8} = 7.69\times10^{15}$ Pa
> > **Answer: 7.69 × 10¹⁵ Pa**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
