---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 10
page: "questions"
tags: ["oc/ch10", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] [[10 Simple Notes|Simple]] [[10 Derivations|Derivations]] [[10 Flashcards|Flashcards]] **Questions** [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Practice Questions|◀ 9]] [[11 Practice Questions|11 ▶]]

# 10 · Practice Questions

> [!lede]
> 51 questions for chapter 10

> [!about]- How this page works
> 37 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 10})
```

> [!list]- Show all 51 questions as one long list (for searching or printing)
> ### Question 10-1
> Use the Rydberg formula to calculate the wavelength of the Hγ line ($5\to2$) and state its colour. [3]
>
> > [!mine]- Mark scheme
> > - $1/\lambda = 1.097\times10^7(1/4 - 1/25)$ ✓
> > - $= 2.30\times10^6$ m⁻¹ so $\lambda = 434$ nm ✓
> > - violet-blue ✓
>
>
> ### Question 10-2
> Explain why the strength of the Balmer lines varies along the spectral sequence, peaking in A stars. [4]
>
> > [!mine]- Mark scheme
> > - Balmer absorption requires hydrogen with electrons in $n = 2$ ✓
> > - cool stars: few atoms excited (Boltzmann factor $e^{-10.2\text{ eV}/kT}$ tiny) ✓
> > - hot stars: hydrogen ionised (Saha) ✓
> > - balance peaks near 9000–10 000 K, the A stars ✓
>
>
> ### Question 10-3
> Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at 10 000 K. ($g_n = 2n^2$, $k = 8.62\times10^{-5}$ eV K⁻¹.) [3]
>
> > [!mine]- Mark scheme
> > - $g_2/g_1 = 8/2 = 4$; $\Delta E = 10.2$ eV ✓
> > - $\Delta E/kT = 10.2/0.862 = 11.8$ ✓
> > - ratio $= 4e^{-11.8} \approx 3\times10^{-5}$ ✓
>
>
> ### Question 10-4
> Explain why the Orion Nebula shows an emission-line spectrum while the Sun shows absorption lines on a continuum. [4]
>
> > [!mine]- Mark scheme
> > - difference is density (nebula ~$10^{10}$ times less dense), not temperature ✓
> > - in the nebula excited atoms emit photons that escape without reabsorption, giving lines ✓
> > - in the Sun photons interact many times, reaching equilibrium and a continuous spectrum ✓
> > - cooler outer layers are more opaque at line wavelengths, giving dark absorption lines ✓
>
>
> ### Question 10-5
> Calculate the thermal Doppler width of the Hα line in gas at 8000 K. ($m_H = 1.67\times10^{-27}$ kg.) [3]
>
> > [!mine]- Mark scheme
> > - $v_\text{th} = \sqrt{2kT/m} = \sqrt{2\times1.38\times10^{-23}\times8000/1.67\times10^{-27}}$ ✓
> > - $= 1.15\times10^4$ m s⁻¹ ✓
> > - $\Delta\lambda = 656\times1.15\times10^4/3\times10^8 \approx 0.025$ nm ✓
>
>
> ### Question 10-6
> Explain why a classical model of the atom fails. [4]
>
> > [!mine]- Model answer
> > In a classical atom the electron orbits the nucleus and so accelerates. Accelerating charges radiate, so the electron would lose energy and spiral into the nucleus in a tiny fraction of a second. Atoms are obviously stable, so classical physics must be wrong at this scale.
>
>
> ### Question 10-7
> Explain why each element produces lines at its own particular wavelengths. [4]
>
> > [!mine]- Model answer
> > Each element's electrons have their own set of discrete energy levels. A photon is absorbed or emitted only if its energy equals the difference between two levels, $\lambda = hc/\Delta E$, so each element has a unique pattern of wavelengths.
>
>
> ### Question 10-8
> Explain why the spectral sequence is a temperature sequence, not a composition sequence. [5]
>
> > [!mine]- Model answer
> > Stars have nearly the same composition. What changes is how many atoms are in the right excitation and ionisation states to absorb, which depends very strongly on temperature through the Boltzmann and Saha equations. Payne showed that once temperature is accounted for, compositions are almost identical.
>
>
> ### Question 10-9
> Explain why the hydrogen Balmer lines are strongest in A stars. [4]
>
> > [!mine]- Model answer
> > Balmer absorption needs electrons in $n = 2$, 10.2 eV above the ground state. In cool stars almost no atoms are excited that high; in very hot stars most hydrogen is ionised. The balance between excitation and ionisation peaks at about 9000–10 000 K, in A stars.
>
>
> ### Question 10-10
> Explain why rare elements like sodium can produce strong absorption lines. [3]
>
> > [!mine]- Model answer
> > Line strength depends on having atoms in the right state with a transition at a convenient wavelength. Sodium has a strong transition in the visible from its ground state, so even its small abundance gives strong lines at suitable temperatures.
>
>
> ### Question 10-11
> Explain why absorption lines look dark even though the atoms re-emit photons. [4]
>
> > [!mine]- Model answer
> > Atoms at the line wavelength absorb and re-emit, but this makes the gas much more opaque at that wavelength. We therefore see only down to a higher, cooler layer, which emits less intensely than the deeper, hotter layers seen in the continuum.
>
>
> ### Question 10-12
> Explain why a nebula shows an emission spectrum while a star shows a continuous spectrum. [2]
>
> > [!mine]- Model answer
> > In a star the gas is so dense that photons are absorbed, re-emitted and scattered many times, blurring the energies until radiation reaches equilibrium with matter (a Planck spectrum). In a nebula the density is so low that excited atoms emit photons that escape directly, so only the line energies appear.
>
>
> ### Question 10-13
> Explain what the photosphere of a gaseous star is. [3]
>
> > [!mine]- Model answer
> > A star has no solid surface; its gas becomes steadily denser inward. Light reaching us comes from the depth at which the optical depth is about 1, because deeper photons are absorbed before escaping. That level is the photosphere, the visible surface.
>
>
> ### Question 10-14
> Explain limb darkening. [4]
>
> > [!mine]- Model answer
> > Our line of sight to the edge of the disc enters the atmosphere at a slant, so it reaches optical depth 1 at a higher, cooler layer than at disc centre. Cooler gas emits less, so the limb looks darker. It shows that temperature increases with depth.
>
>
> ### Question 10-15
> Explain how spectral lines reveal the temperature of a gas from their widths. [4]
>
> > [!mine]- Model answer
> > Atoms move randomly with speeds of order $\sqrt{2kT/m}$. Each atom's line is Doppler-shifted by its velocity, so the observed line is broadened by $\Delta\lambda/\lambda \sim v_\text{th}/c$. Measuring the width gives the thermal speed and hence the temperature.
>
>
> ### Question 10-16
> Explain why giant stars have narrower spectral lines than dwarfs of the same temperature. [3]
>
> > [!mine]- Model answer
> > Giants have extended, low-density atmospheres. Fewer collisions mean less pressure broadening, so their lines are narrower. This allows the luminosity class to be read from the spectrum.
>
>
> ### Question 10-17
> Explain why forbidden lines are seen in nebulae but not in laboratory gas. [3]
>
> > [!mine]- Model answer
> > Some excited levels can decay only by very slow radiative transitions. In dense gas, collisions de-excite them first, so the line never appears. In a nebula, with densities billions of times lower, collisions are so rare that the slow transition has time to happen.
>
>
> ### Question 10-18
> True or false? Absorption lines are completely black. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Dips of up to about 30%.
>
>
> ### Question 10-19
> True or false? Classical physics predicts stable atoms. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It predicts collapse.
>
>
> ### Question 10-20
> True or false? The hydrogen ground state is at −13.6 eV. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $n = 1$.
>
>
> ### Question 10-21
> True or false? Energy levels get further apart as $n$ increases. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They crowd together near 0.
>
>
> ### Question 10-22
> True or false? An electron can absorb half a photon's energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** All or nothing.
>
>
> ### Question 10-23
> True or false? Hα is red. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 656 nm.
>
>
> ### Question 10-24
> True or false? O stars are the coolest. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Hottest.
>
>
> ### Question 10-25
> True or false? The Sun is a G2 star. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 5800 K.
>
>
> ### Question 10-26
> True or false? Hot stars have more hydrogen than cool stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Same composition; temperature differs.
>
>
> ### Question 10-27
> True or false? Astronomers call carbon a metal. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Anything heavier than helium.
>
>
> ### Question 10-28
> True or false? Balmer lines need electrons in $n = 2$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Lower level of the series.
>
>
> ### Question 10-29
> True or false? Hydrogen is mostly neutral in 30 000 K atmospheres. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Mostly ionised.
>
>
> ### Question 10-30
> True or false? Redshift means the source is moving away. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Longer wavelength.
>
>
> ### Question 10-31
> True or false? Hotter gas gives broader lines. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Faster thermal motions.
>
>
> ### Question 10-32
> True or false? Nebulae show emission lines because they are hotter than stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are much less dense.
>
>
> ### Question 10-33
> True or false? Photons in a star travel straight out without interacting. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are absorbed and scattered many times.
>
>
> ### Question 10-34
> True or false? The photosphere is a solid surface. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is the τ ≈ 1 layer of gas.
>
>
> ### Question 10-35
> True or false? Limb darkening is an optical illusion. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is real.
>
>
> ### Question 10-36
> True or false? Forbidden lines are impossible transitions. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are slow, seen at low density.
>
>
> ### Question 10-37
> True or false? Zeeman splitting reveals magnetic fields. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Used in sunspots.
>
>
> ### Question 10-38
> Use the Rydberg formula to find the wavelength of the hydrogen line from $n = 4$ to $n = 3$. [2]
>
> > [!mine]- Worked answer
> > $1/\lambda = R_\infty(1/n_1^2 - 1/n_2^2)$
> > $1/\lambda = 1.097\times10^{7}(1/9 - 1/16) = 5.33\times10^{5}$ m⁻¹
> > $\lambda = 1880$ nm
> > **Answer: 1880 nm**
>
>
> ### Question 10-39
> Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at 6000 K ($g_n = 2n^2$, $E_2 - E_1 = 10.2$ eV). [3]
>
> > [!mine]- Worked answer
> > $N_2/N_1 = (g_2/g_1)e^{-\Delta E/kT}$, $g_2/g_1 = 4$
> > $\Delta E/kT = 10.2\times1.60\times10^{-19}/(1.38\times10^{-23}\times6000) = 19.7$
> > $N_2/N_1 = 4e^{-19.7} = 1.09\times10^{-8}$
> > **Answer: 1.09 × 10⁻⁸**
>
>
> ### Question 10-40
> The Hβ line (rest 486.1 nm) is observed at 486.115 nm. Find the radial velocity. [2]
>
> > [!mine]- Worked answer
> > $v = c(\lambda - \lambda_0)/\lambda_0$
> > $\Delta\lambda = 0.015$ nm
> > $v = 3.00\times10^{5}\times0.015/486.1 = 9.20$ km s⁻¹
> > **Answer: 9.20 km s⁻¹**
>
>
> ### Question 10-41
> Estimate the thermal Doppler width $\Delta\lambda$ of a iron line at 500 nm in gas at 1.00 × 10⁴ K. [3]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx \sqrt{2kT/m}/c$
> > $\sqrt{2kT/m} = 1720$ m s⁻¹
> > $\Delta\lambda = 500\times1720/3.00\times10^{8} = 2.87\times10^{-3}$ nm
> > **Answer: 2.87 × 10⁻³ nm**
>
>
> ### Question 10-42
> What is the longest wavelength of light that can ionise hydrogen from the $n = 2$ level? [2]
>
> > [!mine]- Worked answer
> > Ionisation energy from level $n$: $13.6/n^2 = 3.40$ eV
> > $\lambda = hc/E = 1240/E$ nm
> > $\lambda = 365$ nm
> > **Answer: 365 nm**
>
>
> ### Question 10-43
> An absorption line is roughly a rectangle 0.12 nm wide in which the flux drops by 40 % below the continuum. Find its equivalent width. [1]
>
> > [!mine]- Worked answer
> > $w = \int(1 - F_\lambda/F_c)d\lambda$
> > $w \approx 0.12\times0.4$
> > $w = 0.0480$ nm
> > **Answer: 0.0480 nm**
>
>
> ### Question 10-44
> Use the Rydberg formula to find the wavelength of the hydrogen line from $n = 6$ to $n = 3$. [2]
>
> > [!mine]- Worked answer
> > $1/\lambda = R_\infty(1/n_1^2 - 1/n_2^2)$
> > $1/\lambda = 1.097\times10^{7}(1/9 - 1/36) = 9.14\times10^{5}$ m⁻¹
> > $\lambda = 1090$ nm
> > **Answer: 1090 nm**
>
>
> ### Question 10-45
> Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at 20000 K ($g_n = 2n^2$, $E_2 - E_1 = 10.2$ eV). [3]
>
> > [!mine]- Worked answer
> > $N_2/N_1 = (g_2/g_1)e^{-\Delta E/kT}$, $g_2/g_1 = 4$
> > $\Delta E/kT = 10.2\times1.60\times10^{-19}/(1.38\times10^{-23}\times20000) = 5.92$
> > $N_2/N_1 = 4e^{-5.92} = 0.0108$
> > **Answer: 0.0108**
>
>
> ### Question 10-46
> The Na D line (rest 589.0 nm) is observed at 588.976 nm. Find the radial velocity. [2]
>
> > [!mine]- Worked answer
> > $v = c(\lambda - \lambda_0)/\lambda_0$
> > $\Delta\lambda = -0.024$ nm
> > $v = 3.00\times10^{5}\times-0.024/589.0 = -12.0$ km s⁻¹
> > **Answer: -12.0 km s⁻¹**
>
>
> ### Question 10-47
> Estimate the thermal Doppler width $\Delta\lambda$ of a hydrogen line at 656.3 nm in gas at 2.00 × 10⁴ K. [3]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx \sqrt{2kT/m}/c$
> > $\sqrt{2kT/m} = 1.82\times10^{4}$ m s⁻¹
> > $\Delta\lambda = 656.3\times1.82\times10^{4}/3.00\times10^{8} = 0.0399$ nm
> > **Answer: 0.0399 nm**
>
>
> ### Question 10-48
> What is the longest wavelength of light that can ionise hydrogen from the $n = 1$ level? [2]
>
> > [!mine]- Worked answer
> > Ionisation energy from level $n$: $13.6/n^2 = 13.6$ eV
> > $\lambda = hc/E = 1240/E$ nm
> > $\lambda = 91.2$ nm
> > **Answer: 91.2 nm**
>
>
> ### Question 10-49
> An absorption line is roughly a rectangle 0.28 nm wide in which the flux drops by 20 % below the continuum. Find its equivalent width. [1]
>
> > [!mine]- Worked answer
> > $w = \int(1 - F_\lambda/F_c)d\lambda$
> > $w \approx 0.28\times0.2$
> > $w = 0.0560$ nm
> > **Answer: 0.0560 nm**
>
>
> ### Question 10-50
> Use the Rydberg formula to find the wavelength of the hydrogen line from $n = 4$ to $n = 3$. [2]
>
> > [!mine]- Worked answer
> > $1/\lambda = R_\infty(1/n_1^2 - 1/n_2^2)$
> > $1/\lambda = 1.097\times10^{7}(1/9 - 1/16) = 5.33\times10^{5}$ m⁻¹
> > $\lambda = 1880$ nm
> > **Answer: 1880 nm**
>
>
> ### Question 10-51
> Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at 6000 K ($g_n = 2n^2$, $E_2 - E_1 = 10.2$ eV). [3]
>
> > [!mine]- Worked answer
> > $N_2/N_1 = (g_2/g_1)e^{-\Delta E/kT}$, $g_2/g_1 = 4$
> > $\Delta E/kT = 10.2\times1.60\times10^{-19}/(1.38\times10^{-23}\times6000) = 19.7$
> > $N_2/N_1 = 4e^{-19.7} = 1.09\times10^{-8}$
> > **Answer: 1.09 × 10⁻⁸**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
