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
> 69 questions for chapter 10

> [!about]- How this page works
> 55 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 10})
```

> [!list]- Show all 69 questions as one long list (for searching or printing)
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
> The Hα line (656.28 nm) in a star's spectrum is observed at 656.50 nm. Calculate the star's radial velocity. [2]
>
> > [!mine]- Mark scheme
> > - $v = c\Delta\lambda/\lambda = 3.0\times10^8\times0.22/656.28$ ✓
> > - $= 1.0\times10^5$ m s⁻¹ away (100 km s⁻¹) ✓
>
>
> ### Question 10-7
> Explain why A stars show the strongest hydrogen Balmer absorption lines. [3]
>
> > [!mine]- Mark scheme
> > - Balmer absorption needs electrons in n = 2 ✓
> > - cooler stars have most hydrogen in n = 1 ✓
> > - hotter stars have hydrogen ionised, so n = 2 population peaks near 10 000 K ✓
>
>
> ### Question 10-8
> Explain why a classical model of the atom fails. [4]
>
> > [!mine]- Model answer
> > In a classical atom the electron orbits the nucleus and so accelerates. Accelerating charges radiate, so the electron would lose energy and spiral into the nucleus in a tiny fraction of a second. Atoms are obviously stable, so classical physics must be wrong at this scale.
>
>
> ### Question 10-9
> Explain why each element produces lines at its own particular wavelengths. [4]
>
> > [!mine]- Model answer
> > Each element's electrons have their own set of discrete energy levels. A photon is absorbed or emitted only if its energy equals the difference between two levels, $\lambda = hc/\Delta E$, so each element has a unique pattern of wavelengths.
>
>
> ### Question 10-10
> Explain why the spectral sequence is a temperature sequence, not a composition sequence. [5]
>
> > [!mine]- Model answer
> > Stars have nearly the same composition. What changes is how many atoms are in the right excitation and ionisation states to absorb, which depends very strongly on temperature through the Boltzmann and Saha equations. Payne showed that once temperature is accounted for, compositions are almost identical.
>
>
> ### Question 10-11
> Explain why the hydrogen Balmer lines are strongest in A stars. [4]
>
> > [!mine]- Model answer
> > Balmer absorption needs electrons in $n = 2$, 10.2 eV above the ground state. In cool stars almost no atoms are excited that high; in very hot stars most hydrogen is ionised. The balance between excitation and ionisation peaks at about 9000–10 000 K, in A stars.
>
>
> ### Question 10-12
> Explain why rare elements like sodium can produce strong absorption lines. [3]
>
> > [!mine]- Model answer
> > Line strength depends on having atoms in the right state with a transition at a convenient wavelength. Sodium has a strong transition in the visible from its ground state, so even its small abundance gives strong lines at suitable temperatures.
>
>
> ### Question 10-13
> Explain why absorption lines look dark even though the atoms re-emit photons. [4]
>
> > [!mine]- Model answer
> > Atoms at the line wavelength absorb and re-emit, but this makes the gas much more opaque at that wavelength. We therefore see only down to a higher, cooler layer, which emits less intensely than the deeper, hotter layers seen in the continuum.
>
>
> ### Question 10-14
> Explain why a nebula shows an emission spectrum while a star shows a continuous spectrum. [2]
>
> > [!mine]- Model answer
> > In a star the gas is so dense that photons are absorbed, re-emitted and scattered many times, blurring the energies until radiation reaches equilibrium with matter (a Planck spectrum). In a nebula the density is so low that excited atoms emit photons that escape directly, so only the line energies appear.
>
>
> ### Question 10-15
> Explain what the photosphere of a gaseous star is. [3]
>
> > [!mine]- Model answer
> > A star has no solid surface; its gas becomes steadily denser inward. Light reaching us comes from the depth at which the optical depth is about 1, because deeper photons are absorbed before escaping. That level is the photosphere, the visible surface.
>
>
> ### Question 10-16
> Explain limb darkening. [4]
>
> > [!mine]- Model answer
> > Our line of sight to the edge of the disc enters the atmosphere at a slant, so it reaches optical depth 1 at a higher, cooler layer than at disc centre. Cooler gas emits less, so the limb looks darker. It shows that temperature increases with depth.
>
>
> ### Question 10-17
> Explain how spectral lines reveal the temperature of a gas from their widths. [4]
>
> > [!mine]- Model answer
> > Atoms move randomly with speeds of order $\sqrt{2kT/m}$. Each atom's line is Doppler-shifted by its velocity, so the observed line is broadened by $\Delta\lambda/\lambda \sim v_\text{th}/c$. Measuring the width gives the thermal speed and hence the temperature.
>
>
> ### Question 10-18
> Explain why giant stars have narrower spectral lines than dwarfs of the same temperature. [3]
>
> > [!mine]- Model answer
> > Giants have extended, low-density atmospheres. Fewer collisions mean less pressure broadening, so their lines are narrower. This allows the luminosity class to be read from the spectrum.
>
>
> ### Question 10-19
> Explain why forbidden lines are seen in nebulae but not in laboratory gas. [3]
>
> > [!mine]- Model answer
> > Some excited levels can decay only by very slow radiative transitions. In dense gas, collisions de-excite them first, so the line never appears. In a nebula, with densities billions of times lower, collisions are so rare that the slow transition has time to happen.
>
>
> ### Question 10-20
> Explain why Balmer lines are weak in both very hot and very cool stars. [4]
>
> > [!mine]- Model answer
> > Balmer absorption needs hydrogen atoms with electrons in the n = 2 level. In cool stars almost all hydrogen is in the ground state, while in very hot stars most hydrogen is ionised. The n = 2 population peaks near 10 000 K, in A stars.
>
>
> ### Question 10-21
> Explain why spectral type is mainly a temperature sequence rather than a composition sequence. [4]
>
> > [!mine]- Model answer
> > Most stars have similar compositions, dominated by hydrogen and helium. Temperature controls which atoms are ionised and excited (by the Boltzmann and Saha equations), so it determines which lines appear strongly.
>
>
> ### Question 10-22
> Explain how the Doppler shift of lines measures a star's radial velocity. [4]
>
> > [!mine]- Model answer
> > Motion along the line of sight shifts every line by $\Delta\lambda/\lambda = v/c$. Comparing observed wavelengths with laboratory values gives the speed: redshift means receding, blueshift means approaching.
>
>
> ### Question 10-23
> Explain why emission nebulae show strong forbidden lines. [4]
>
> > [!mine]- Model answer
> > Some transitions are so slow that in dense gas collisions de-excite the atoms first. In very thin nebular gas collisions are rare, so atoms can wait and emit these "forbidden" lines, such as [O III] at 500.7 nm.
>
>
> ### Question 10-24
> Explain why the Sun's disc looks darker near its edge. [4]
>
> > [!mine]- Model answer
> > We see down to optical depth about 1 along our line of sight. Near the limb we look obliquely, so $\tau = 1$ is reached higher up in cooler layers, which emit less, making the edge darker.
>
>
> ### Question 10-25
> Explain why quantum theory was needed to explain spectral lines. [4]
>
> > [!mine]- Model answer
> > Classical physics predicts electrons orbiting a nucleus should radiate continuously and spiral in. The observed sharp lines show electrons occupy only discrete energy levels and emit photons when they jump between them, which needs quantum theory.
>
>
> ### Question 10-26
> True or false? Absorption lines are completely black. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Dips of up to about 30%.
>
>
> ### Question 10-27
> True or false? Classical physics predicts stable atoms. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It predicts collapse.
>
>
> ### Question 10-28
> True or false? The hydrogen ground state is at −13.6 eV. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $n = 1$.
>
>
> ### Question 10-29
> True or false? Energy levels get further apart as $n$ increases. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They crowd together near 0.
>
>
> ### Question 10-30
> True or false? An electron can absorb half a photon's energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** All or nothing.
>
>
> ### Question 10-31
> True or false? Hα is red. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 656 nm.
>
>
> ### Question 10-32
> True or false? O stars are the coolest. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Hottest.
>
>
> ### Question 10-33
> True or false? The Sun is a G2 star. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 5800 K.
>
>
> ### Question 10-34
> True or false? Hot stars have more hydrogen than cool stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Same composition; temperature differs.
>
>
> ### Question 10-35
> True or false? Astronomers call carbon a metal. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Anything heavier than helium.
>
>
> ### Question 10-36
> True or false? Balmer lines need electrons in $n = 2$. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Lower level of the series.
>
>
> ### Question 10-37
> True or false? Hydrogen is mostly neutral in 30 000 K atmospheres. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Mostly ionised.
>
>
> ### Question 10-38
> True or false? Redshift means the source is moving away. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Longer wavelength.
>
>
> ### Question 10-39
> True or false? Hotter gas gives broader lines. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Faster thermal motions.
>
>
> ### Question 10-40
> True or false? Nebulae show emission lines because they are hotter than stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are much less dense.
>
>
> ### Question 10-41
> True or false? Photons in a star travel straight out without interacting. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are absorbed and scattered many times.
>
>
> ### Question 10-42
> True or false? The photosphere is a solid surface. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is the τ ≈ 1 layer of gas.
>
>
> ### Question 10-43
> True or false? Limb darkening is an optical illusion. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is real.
>
>
> ### Question 10-44
> True or false? Forbidden lines are impossible transitions. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are slow, seen at low density.
>
>
> ### Question 10-45
> True or false? Zeeman splitting reveals magnetic fields. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Used in sunspots.
>
>
> ### Question 10-46
> True or false? O stars are the coolest stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are the hottest.
>
>
> ### Question 10-47
> True or false? Lines in a star's spectrum depend mainly on temperature. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Composition is similar for most stars.
>
>
> ### Question 10-48
> True or false? Hα is in the red part of the spectrum. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** 656.3 nm.
>
>
> ### Question 10-49
> True or false? Wider lines can mean higher pressure in the atmosphere. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Pressure broadening.
>
>
> ### Question 10-50
> True or false? Ionised helium lines are seen in M stars. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Only in the hottest (O) stars.
>
>
> ### Question 10-51
> True or false? A redshifted spectrum means the source is approaching. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Receding.
>
>
> ### Question 10-52
> True or false? The photosphere is where most of the star's light escapes. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $\tau \approx 1$.
>
>
> ### Question 10-53
> True or false? Forbidden lines are impossible transitions. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They are very slow, not impossible.
>
>
> ### Question 10-54
> True or false? Spectral types have numerical subdivisions from 0 to 9. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** e.g. G2.
>
>
> ### Question 10-55
> True or false? Brown dwarfs have spectral types L, T and Y. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Cooler than M.
>
>
> ### Question 10-56
> Use the Rydberg formula to find the wavelength of the hydrogen line from $n = 4$ to $n = 3$. [2]
>
> > [!mine]- Worked answer
> > $1/\lambda = R_\infty(1/n_1^2 - 1/n_2^2)$
> > $1/\lambda = 1.097\times10^{7}(1/9 - 1/16) = 5.33\times10^{5}$ m⁻¹
> > $\lambda = 1880$ nm
> > **Answer: 1880 nm**
>
>
> ### Question 10-57
> Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at 6000 K ($g_n = 2n^2$, $E_2 - E_1 = 10.2$ eV). [3]
>
> > [!mine]- Worked answer
> > $N_2/N_1 = (g_2/g_1)e^{-\Delta E/kT}$, $g_2/g_1 = 4$
> > $\Delta E/kT = 10.2\times1.60\times10^{-19}/(1.38\times10^{-23}\times6000) = 19.7$
> > $N_2/N_1 = 4e^{-19.7} = 1.09\times10^{-8}$
> > **Answer: 1.09 × 10⁻⁸**
>
>
> ### Question 10-58
> The Hβ line (rest 486.1 nm) is observed at 486.115 nm. Find the radial velocity. [2]
>
> > [!mine]- Worked answer
> > $v = c(\lambda - \lambda_0)/\lambda_0$
> > $\Delta\lambda = 0.015$ nm
> > $v = 3.00\times10^{5}\times0.015/486.1 = 9.20$ km s⁻¹
> > **Answer: 9.20 km s⁻¹**
>
>
> ### Question 10-59
> Estimate the thermal Doppler width $\Delta\lambda$ of a iron line at 500 nm in gas at 1.00 × 10⁴ K. [3]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx \sqrt{2kT/m}/c$
> > $\sqrt{2kT/m} = 1720$ m s⁻¹
> > $\Delta\lambda = 500\times1720/3.00\times10^{8} = 2.87\times10^{-3}$ nm
> > **Answer: 2.87 × 10⁻³ nm**
>
>
> ### Question 10-60
> What is the longest wavelength of light that can ionise hydrogen from the $n = 2$ level? [2]
>
> > [!mine]- Worked answer
> > Ionisation energy from level $n$: $13.6/n^2 = 3.40$ eV
> > $\lambda = hc/E = 1240/E$ nm
> > $\lambda = 365$ nm
> > **Answer: 365 nm**
>
>
> ### Question 10-61
> An absorption line is roughly a rectangle 0.12 nm wide in which the flux drops by 40 % below the continuum. Find its equivalent width. [1]
>
> > [!mine]- Worked answer
> > $w = \int(1 - F_\lambda/F_c)d\lambda$
> > $w \approx 0.12\times0.4$
> > $w = 0.0480$ nm
> > **Answer: 0.0480 nm**
>
>
> ### Question 10-62
> Use the Rydberg formula to find the wavelength of the hydrogen line from $n = 6$ to $n = 3$. [2]
>
> > [!mine]- Worked answer
> > $1/\lambda = R_\infty(1/n_1^2 - 1/n_2^2)$
> > $1/\lambda = 1.097\times10^{7}(1/9 - 1/36) = 9.14\times10^{5}$ m⁻¹
> > $\lambda = 1090$ nm
> > **Answer: 1090 nm**
>
>
> ### Question 10-63
> Use the Boltzmann equation to find the ratio of hydrogen atoms in $n = 2$ to $n = 1$ at 20000 K ($g_n = 2n^2$, $E_2 - E_1 = 10.2$ eV). [3]
>
> > [!mine]- Worked answer
> > $N_2/N_1 = (g_2/g_1)e^{-\Delta E/kT}$, $g_2/g_1 = 4$
> > $\Delta E/kT = 10.2\times1.60\times10^{-19}/(1.38\times10^{-23}\times20000) = 5.92$
> > $N_2/N_1 = 4e^{-5.92} = 0.0108$
> > **Answer: 0.0108**
>
>
> ### Question 10-64
> The Na D line (rest 589.0 nm) is observed at 588.976 nm. Find the radial velocity. [2]
>
> > [!mine]- Worked answer
> > $v = c(\lambda - \lambda_0)/\lambda_0$
> > $\Delta\lambda = -0.024$ nm
> > $v = 3.00\times10^{5}\times-0.024/589.0 = -12.0$ km s⁻¹
> > **Answer: -12.0 km s⁻¹**
>
>
> ### Question 10-65
> Estimate the thermal Doppler width $\Delta\lambda$ of a hydrogen line at 656.3 nm in gas at 2.00 × 10⁴ K. [3]
>
> > [!mine]- Worked answer
> > $\Delta\lambda/\lambda \approx \sqrt{2kT/m}/c$
> > $\sqrt{2kT/m} = 1.82\times10^{4}$ m s⁻¹
> > $\Delta\lambda = 656.3\times1.82\times10^{4}/3.00\times10^{8} = 0.0399$ nm
> > **Answer: 0.0399 nm**
>
>
> ### Question 10-66
> What is the longest wavelength of light that can ionise hydrogen from the $n = 1$ level? [2]
>
> > [!mine]- Worked answer
> > Ionisation energy from level $n$: $13.6/n^2 = 13.6$ eV
> > $\lambda = hc/E = 1240/E$ nm
> > $\lambda = 91.2$ nm
> > **Answer: 91.2 nm**
>
>
> ### Question 10-67
> An absorption line is roughly a rectangle 0.28 nm wide in which the flux drops by 20 % below the continuum. Find its equivalent width. [1]
>
> > [!mine]- Worked answer
> > $w = \int(1 - F_\lambda/F_c)d\lambda$
> > $w \approx 0.28\times0.2$
> > $w = 0.0560$ nm
> > **Answer: 0.0560 nm**
>
>
> ### Question 10-68
> Use the Rydberg formula to find the wavelength of the hydrogen line from $n = 4$ to $n = 3$. [2]
>
> > [!mine]- Worked answer
> > $1/\lambda = R_\infty(1/n_1^2 - 1/n_2^2)$
> > $1/\lambda = 1.097\times10^{7}(1/9 - 1/16) = 5.33\times10^{5}$ m⁻¹
> > $\lambda = 1880$ nm
> > **Answer: 1880 nm**
>
>
> ### Question 10-69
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
