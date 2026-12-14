---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 6
page: "questions"
tags: ["oc/ch06", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] [[06 Simple Notes|Simple]] [[06 Derivations|Derivations]] [[06 Flashcards|Flashcards]] **Questions** [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Practice Questions|◀ 5]] [[07 Practice Questions|7 ▶]]

# 6 · Practice Questions

> [!lede]
> 51 questions for chapter 6

> [!about]- How this page works
> 37 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 6})
```

> [!list]- Show all 51 questions as one long list (for searching or printing)
> ### Question 6-1
> Show that the equilibrium temperature of a planet with zero albedo is $T_\text{eq} = T_\odot\sqrt{R_\odot/2a}$, and evaluate it for Mars at 1.52 AU. ($T_\odot = 5800$ K, $R_\odot = 6.96\times10^8$ m, 1 AU $= 1.50\times10^{11}$ m.) [4]
>
> > [!mine]- Mark scheme
> > - absorbed $F\pi R^2$ = emitted $4\pi R^2\sigma T^4$ ✓
> > - $F = 4\pi R_\odot^2\sigma T_\odot^4/4\pi a^2$ ✓
> > - gives $T^4 = T_\odot^4R_\odot^2/4a^2$, so $T = T_\odot\sqrt{R_\odot/2a}$ ✓
> > - Mars: $5800\sqrt{6.96\times10^8/(2\times2.28\times10^{11})} \approx 227$ K ✓
>
>
> ### Question 6-2
> Use a single-layer model to show that a greenhouse atmosphere raises the surface temperature by a factor $2^{1/4}$. [4]
>
> > [!mine]- Mark scheme
> > - atmosphere transparent to visible, opaque to IR, temperature $T_a$ ✓
> > - surface: $\sigma T_s^4 = F + \sigma T_a^4$ ✓
> > - atmosphere: $2\sigma T_a^4 = \sigma T_s^4$ ✓
> > - eliminate: $\sigma T_s^4 = 2F$ so $T_s = 2^{1/4}T_\text{eq}$ ✓
>
>
> ### Question 6-3
> Calculate the thermal speed of N₂ at 288 K and comment on whether Earth can retain it. ($m_{N_2} = 28m_p$, $m_p = 1.67\times10^{-27}$ kg, $v_\text{esc} = 11.2$ km s⁻¹.) [3]
>
> > [!mine]- Mark scheme
> > - $v_\text{th} = \sqrt{2kT/m} = \sqrt{2\times1.38\times10^{-23}\times288/(28\times1.67\times10^{-27})}$ ✓
> > - $\approx 410$ m s⁻¹ ✓
> > - $v_\text{esc}/v_\text{th} \approx 27 > 10$, so retained ✓
>
>
> ### Question 6-4
> Explain why the inner planets of the Solar System are rocky while the outer planets are giants. [4]
>
> > [!mine]- Mark scheme
> > - H and He most abundant but do not condense; solid cores form from dust ✓
> > - to capture H a core needs $v_\text{esc} > 10\,v_\text{th}$ ✓
> > - $v_\text{th}$ falls with temperature, which falls with distance ✓
> > - beyond ~3 AU cores could capture gas (and ices helped growth) ✓
>
>
> ### Question 6-5
> Calculate the mean density of Jupiter and state what it implies. ($M = 1.90\times10^{27}$ kg, $R = 7.0\times10^7$ m.) [3]
>
> > [!mine]- Mark scheme
> > - $\bar\rho = 3M/4\pi R^3$ ✓
> > - $= 3\times1.90\times10^{27}/(4\pi\times3.43\times10^{23}) \approx 1300$ kg m⁻³ ✓
> > - far below rock, so mostly hydrogen and helium ✓
>
>
> ### Question 6-6
> Explain why a planet's equilibrium temperature does not depend on its size. [3]
>
> > [!mine]- Model answer
> > The power it absorbs is the solar flux times its cross-sectional area $\pi R^2$, and the power it emits is $\sigma T^4$ times its surface area $4\pi R^2$. Both scale as $R^2$, so the radius cancels and only the distance and albedo matter.
>
>
> ### Question 6-7
> Explain why Mercury's day side is much hotter than its equilibrium temperature. [4]
>
> > [!mine]- Model answer
> > Mercury has no atmosphere to carry heat around, so each patch of ground must balance its own sunlight. Near noon the full flux falls on a surface that radiates only from one side, so the temperature is $\sqrt2$ times $T_\text{eq}$, and higher still at perihelion.
>
>
> ### Question 6-8
> Explain why Mercury's night side is so cold. [3]
>
> > [!mine]- Model answer
> > No sunlight reaches it and there is no atmosphere or ocean to bring heat from the day side, so the ground radiates its heat into space and cools to about 100 K.
>
>
> ### Question 6-9
> Explain how the greenhouse effect warms a planet's surface. [5]
>
> > [!mine]- Model answer
> > The atmosphere is transparent to visible sunlight, which warms the ground. The warm ground emits infrared, which greenhouse molecules absorb through vibrations. The atmosphere then radiates some of this energy back down, so the surface receives sunlight plus back-radiation and must be hotter to balance it.
>
>
> ### Question 6-10
> Explain why visible light passes through CO₂ but infrared does not. [4]
>
> > [!mine]- Model answer
> > Absorbing a photon needs a transition of matching energy. CO₂'s electrons need tens of eV to be excited, far more than visible photons carry, but its bonds can vibrate and rotate with energies of a few hundredths of an eV, matching infrared photons.
>
>
> ### Question 6-11
> Explain why Venus is so much hotter than Earth despite similar size. [4]
>
> > [!mine]- Model answer
> > Venus is a little closer to the Sun, but the main reason is its massive CO₂ atmosphere, about 90 times Earth's. Its very strong greenhouse effect traps infrared and raises the surface to about 737 K, probably after a runaway greenhouse boiled off its oceans.
>
>
> ### Question 6-12
> Explain why Earth has lost its hydrogen but kept its nitrogen. [4]
>
> > [!mine]- Model answer
> > Thermal speed scales as $1/\sqrt m$. Hydrogen molecules are light, moving at about 1.6 km s⁻¹ at 300 K, so the fast tail exceeds Earth's 11.2 km s⁻¹ escape speed over billions of years. Nitrogen is 14 times heavier and about 4 times slower, far below the escape speed.
>
>
> ### Question 6-13
> Explain why the retention criterion uses $v_\text{esc} > 10\,v_\text{th}$ rather than $v_\text{esc} > v_\text{th}$. [3]
>
> > [!mine]- Model answer
> > The Maxwell–Boltzmann distribution has a long high-speed tail, and collisions keep refilling it. Over billions of years even a small escaping fraction drains the gas, so the escape speed must be far above the typical speed for the gas to survive.
>
>
> ### Question 6-14
> Explain why Jupiter is made mostly of hydrogen and helium while Earth is rocky. [4]
>
> > [!mine]- Model answer
> > H and He are the most common elements but cannot condense into solids. Rocky cores formed everywhere, but only far from the Sun, where it is cold, could a core grow massive enough for its escape speed to exceed ten times hydrogen's thermal speed and then sweep up gas from the disc.
>
>
> ### Question 6-15
> Explain how mean density tells us about a planet's interior. [4]
>
> > [!mine]- Model answer
> > Rock has a density of about 3 g cm⁻³ and iron about 8. A mean density like Earth's 5.5 g cm⁻³ requires a dense iron core under the rock, while very low densities like Saturn's 0.69 require mostly hydrogen and helium.
>
>
> ### Question 6-16
> Explain why the Moon is geologically dead but Earth is active. [3]
>
> > [!mine]- Model answer
> > Heat content scales with volume ($R^3$) and heat loss with surface area ($R^2$), so the cooling time scales with $R$. The small Moon has lost its internal heat while Earth still has a hot convecting mantle and liquid core.
>
>
> ### Question 6-17
> Explain why giant planets have strong magnetic fields. [5]
>
> > [!mine]- Model answer
> > Deep inside Jupiter and Saturn, hydrogen becomes liquid metallic hydrogen, an excellent conductor. Convection in this rapidly rotating conducting layer drives a powerful dynamo. Uranus and Neptune have conducting layers of ionised ices.
>
>
> ### Question 6-18
> True or false? Venus and Earth have similar radii and masses. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 0.95 and 0.81 Earth values.
>
>
> ### Question 6-19
> True or false? Mercury has a thick atmosphere. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It has essentially none.
>
>
> ### Question 6-20
> True or false? The equilibrium temperature of a planet depends on its radius. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Radius cancels.
>
>
> ### Question 6-21
> True or false? $T_\text{eq} \propto a^{-1/2}$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** From $F \propto a^{-2}$ and $T \propto F^{1/4}$.
>
>
> ### Question 6-22
> True or false? A higher albedo makes a planet cooler. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Less sunlight absorbed.
>
>
> ### Question 6-23
> True or false? Mercury's maximum temperature is reached at aphelion. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** At perihelion.
>
>
> ### Question 6-24
> True or false? CO₂ is opaque to visible light. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Transparent to visible, absorbs infrared.
>
>
> ### Question 6-25
> True or false? The greenhouse effect is entirely caused by humans. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** There is a natural greenhouse of about 30 K.
>
>
> ### Question 6-26
> True or false? In the single-layer model the top of the atmosphere is at $T_\text{eq}$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** That is what space sees.
>
>
> ### Question 6-27
> True or false? Lighter molecules move faster at the same temperature. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $v_\text{th} \propto m^{-1/2}$.
>
>
> ### Question 6-28
> True or false? Earth has kept most of its primordial hydrogen. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Hydrogen escapes.
>
>
> ### Question 6-29
> True or false? Jupiter can retain hydrogen. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Cold and massive.
>
>
> ### Question 6-30
> True or false? A planet keeps a gas if $v_\text{esc}$ just exceeds $v_\text{th}$. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It needs about 10 times.
>
>
> ### Question 6-31
> True or false? Iron is denser than rock. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 8 vs 3 g cm⁻³.
>
>
> ### Question 6-32
> True or false? Small planets stay geologically active longer than large ones. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They cool faster.
>
>
> ### Question 6-33
> True or false? S waves travel through liquids. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Liquids cannot support shear.
>
>
> ### Question 6-34
> True or false? Jupiter has a solid surface. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is gas and liquid all the way down to any core.
>
>
> ### Question 6-35
> True or false? Methane makes Uranus and Neptune look blue. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** It absorbs red light.
>
>
> ### Question 6-36
> True or false? The scale height is larger for heavier gases. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $H \propto 1/\bar m$.
>
>
> ### Question 6-37
> True or false? Hydrogen and helium are the most common elements in the Universe. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Made in the Big Bang.
>
>
> ### Question 6-38
> Find the equilibrium temperature of Uranus (distance 19.19 AU, Bond albedo 0.3), assuming heat is spread over the whole surface. [3]
>
> > [!mine]- Worked answer
> > $T = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$
> > $T = 5772\times(1-0.3)^{1/4}\sqrt{6.96\times10^{8}/(2\times2.87\times10^{12})}$
> > $T = 58.1$ K
> > **Answer: 58.1 K**
>
>
> ### Question 6-39
> Find the atmospheric scale height of Titan (T = 94 K, mean molecular mass 28 u, g = 1.35 m s⁻²). [2]
>
> > [!mine]- Worked answer
> > $H = kT/\mu m_ug$
> > $H = 1.38\times10^{-23}\times94/(28\times1.66\times10^{-27}\times1.35)$
> > $H = 2.07\times10^{4}$ m $= 20.7$ km
> > **Answer: 20.7 km**
>
>
> ### Question 6-40
> Find the thermal speed $\sqrt{2kT/m}$ of He molecules (mass 4 u) at 300 K. [2]
>
> > [!mine]- Worked answer
> > $v_\text{th} = \sqrt{2kT/m}$
> > $m = 4\times1.66\times10^{-27}$ kg
> > $v = 1120$ m s⁻¹ $= 1.12$ km s⁻¹
> > **Answer: 1.12 km s⁻¹**
>
>
> ### Question 6-41
> Find the mean density of Saturn (mass 5.68 × 10²⁶ kg, radius 58,232 km). [2]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3$
> > $\bar\rho = 3\times5.68\times10^{26}/(4\pi(5.82\times10^{7})^3)$
> > $\bar\rho = 687$ kg m⁻³
> > **Answer: 687 kg m⁻³**
>
>
> ### Question 6-42
> A planet has equilibrium temperature 261 K. Use the single-layer greenhouse model to estimate its surface temperature. [2]
>
> > [!mine]- Worked answer
> > Single-layer model: $T_s = 2^{1/4}T_\text{eq}$
> > $T_s = 1.19\times261$
> > $T_s = 310$ K
> > **Answer: 310 K**
>
>
> ### Question 6-43
> Use $v_\text{esc} > 10v_\text{th}$ to find the minimum molecular mass (in units of the proton mass) that the Moon (M = 7.35 × 10²² kg, R = 1.74 × 10⁶ m, T = 380 K) can keep for billions of years. [3]
>
> > [!mine]- Worked answer
> > $m/m_p > 100kTR/GMm_p$
> > $= 100\times1.38\times10^{-23}\times380\times1.74\times10^{6}/(6.67\times10^{-11}\times7.35\times10^{22}\times1.67\times10^{-27})$
> > $m > 111\,m_p$
> > **Answer: 111 m_p**
>
>
> ### Question 6-44
> Find the equilibrium temperature of Neptune (distance 30.07 AU, Bond albedo 0.29), assuming heat is spread over the whole surface. [3]
>
> > [!mine]- Worked answer
> > $T = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$
> > $T = 5772\times(1-0.29)^{1/4}\sqrt{6.96\times10^{8}/(2\times4.50\times10^{12})}$
> > $T = 46.6$ K
> > **Answer: 46.6 K**
>
>
> ### Question 6-45
> Find the atmospheric scale height of Venus (T = 737 K, mean molecular mass 43.4 u, g = 8.87 m s⁻²). [2]
>
> > [!mine]- Worked answer
> > $H = kT/\mu m_ug$
> > $H = 1.38\times10^{-23}\times737/(43.4\times1.66\times10^{-27}\times8.87)$
> > $H = 1.59\times10^{4}$ m $= 15.9$ km
> > **Answer: 15.9 km**
>
>
> ### Question 6-46
> Find the thermal speed $\sqrt{2kT/m}$ of He molecules (mass 4 u) at 300 K. [2]
>
> > [!mine]- Worked answer
> > $v_\text{th} = \sqrt{2kT/m}$
> > $m = 4\times1.66\times10^{-27}$ kg
> > $v = 1120$ m s⁻¹ $= 1.12$ km s⁻¹
> > **Answer: 1.12 km s⁻¹**
>
>
> ### Question 6-47
> Find the mean density of Jupiter (mass 1.90 × 10²⁷ kg, radius 69,911 km). [2]
>
> > [!mine]- Worked answer
> > $\bar\rho = 3M/4\pi R^3$
> > $\bar\rho = 3\times1.90\times10^{27}/(4\pi(6.99\times10^{7})^3)$
> > $\bar\rho = 1330$ kg m⁻³
> > **Answer: 1330 kg m⁻³**
>
>
> ### Question 6-48
> A planet has equilibrium temperature 267 K. Use the single-layer greenhouse model to estimate its surface temperature. [2]
>
> > [!mine]- Worked answer
> > Single-layer model: $T_s = 2^{1/4}T_\text{eq}$
> > $T_s = 1.19\times267$
> > $T_s = 318$ K
> > **Answer: 318 K**
>
>
> ### Question 6-49
> Use $v_\text{esc} > 10v_\text{th}$ to find the minimum molecular mass (in units of the proton mass) that Earth (M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, T = 300 K) can keep for billions of years. [3]
>
> > [!mine]- Worked answer
> > $m/m_p > 100kTR/GMm_p$
> > $= 100\times1.38\times10^{-23}\times300\times6.37\times10^{6}/(6.67\times10^{-11}\times5.97\times10^{24}\times1.67\times10^{-27})$
> > $m > 3.96\,m_p$
> > **Answer: 3.96 m_p**
>
>
> ### Question 6-50
> Find the equilibrium temperature of Earth (distance 1.0 AU, Bond albedo 0.306), assuming heat is spread over the whole surface. [3]
>
> > [!mine]- Worked answer
> > $T = T_\odot(1-A)^{1/4}\sqrt{R_\odot/2a}$
> > $T = 5772\times(1-0.306)^{1/4}\sqrt{6.96\times10^{8}/(2\times1.50\times10^{11})}$
> > $T = 254$ K
> > **Answer: 254 K**
>
>
> ### Question 6-51
> Find the atmospheric scale height of Titan (T = 94 K, mean molecular mass 28 u, g = 1.35 m s⁻²). [2]
>
> > [!mine]- Worked answer
> > $H = kT/\mu m_ug$
> > $H = 1.38\times10^{-23}\times94/(28\times1.66\times10^{-27}\times1.35)$
> > $H = 2.07\times10^{4}$ m $= 20.7$ km
> > **Answer: 20.7 km**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
