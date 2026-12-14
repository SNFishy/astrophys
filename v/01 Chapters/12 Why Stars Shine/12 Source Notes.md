---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "source"
tags: ["oc/ch12", "oc/source"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> **Source** [[12 Simple Notes|Simple]] [[12 Derivations|Derivations]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Source Notes|◀ 11]] [[13 Source Notes|13 ▶]]

# 12 · Why Stars Shine

> [!lede]
> The full notes for chapter 12, section by section. Open a section to read it, then tick it off.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 12, strip: true})
```

> [!hero] Chapter 12 · Source Notes
> Written for this site in plain words from Winn lecture 15; Longair chapter 2, with worked numbers and exam links.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 12})
```

## Contents
[[#12.1 The Sun's energy problem|12.1]] · [[#12.2 A crash course in nuclei|12.2]] · [[#12.3 Hydrogen fusion and E = mc²|12.3]] · [[#12.4 The Coulomb barrier and quantum tunnelling|12.4]] · [[#12.5 The proton–proton chain|12.5]] · [[#12.6 The CNO cycle and helium burning|12.6]] · [[#12.7 Solar neutrinos|12.7]]

## 12.1 The Sun's energy problem

> [!sec]- Read 12.1
> - The Sun's luminosity is $L_\odot = 3.8\times10^{26}$ W. Earth intercepts less than a billionth of it, yet that is about 10 000 times all human power use.
> - Meteorites show the Solar System is 4.6 billion years old, and geology shows liquid oceans for billions of years, so the Sun has shone roughly steadily all that time.
> - Total output so far: $L_\odot\times t \approx 3.8\times10^{26}\times1.45\times10^{17}\text{ s} = 5.5\times10^{43}$ J.
> - **Chemical** energy is about 1 eV per proton mass, about $10^8$ J kg⁻¹ (100 MJ kg⁻¹). A chemically burning Sun would last only about $Mc_\text{chem}/L \sim 10^4$ years.
> - **Gravitational contraction** (the Kelvin–Helmholtz idea): releasing gravitational energy $\sim GM^2/R$ gives the **Kelvin–Helmholtz timescale** $t_\text{KH} \approx GM^2/RL \approx 3\times10^7$ years for the Sun, far too short.
> - **Nuclear** reactions rearrange protons and neutrons with energies of MeV, a million times more than chemistry. That explains the Sun's longevity.


## 12.2 A crash course in nuclei

> [!sec]- Read 12.2
> - A nucleus contains **protons** ($Z$, the atomic number, fixing the element) and **neutrons**. The **mass number** $A$ is the total number of nucleons, written e.g. ¹²C.
> - **Isotopes** have the same $Z$ but different numbers of neutrons (¹²C and ¹³C). Chemistry depends on electrons, so isotopes behave alike chemically but differently in nuclear reactions.
> - The **strong nuclear force** binds nucleons together; it is much stronger than electromagnetism but acts only over about $10^{-15}$ m (1 femtometre), which is why nuclear energies are so large and nuclei so small.
> - **Binding energy** $B$: the energy released when a nucleus is assembled from free nucleons (equivalently, the energy needed to break it apart). ¹²C: 92 MeV; ⁴He: 28.3 MeV.
> - **Binding energy per nucleon** $B/A$ is about 8 MeV for most nuclei, rising to a peak of about 8.8 MeV near **iron and nickel** ($A \approx 56$–62), the most stable nuclei.
> - Why the curve has this shape:
>   - Each nucleon is glued to its neighbours (about 8 MeV), but **surface** nucleons have fewer neighbours. Surface-to-volume $\propto 1/R$, so light nuclei lose out.
>   - **Coulomb repulsion** between protons weakens binding, increasingly for heavy nuclei.
>   - **Symmetry energy**: proton–neutron pairs bind slightly more strongly, so nuclei need protons, but protons cost Coulomb energy; heavy nuclei are caught between the two.
>   - Spikes at **even–even** nuclei: ⁴He, ⁸Be, ¹²C, ¹⁶O, ²⁰Ne are especially tightly bound.
> - **Fusion** of light nuclei and **fission** of heavy nuclei both move towards iron and release energy.


## 12.3 Hydrogen fusion and E = mc²

> [!sec]- Read 12.3
> - Fusing hydrogen ($B = 0$) into ⁴He ($B/A = 7.07$ MeV) releases about 7 MeV per nucleon, about $6.7\times10^{14}$ J kg⁻¹.
> - Mass needed for the Sun's whole output: $5.5\times10^{43}/6.7\times10^{14} = 8.2\times10^{28}$ kg, only **4%** of the Sun's mass.
> - **Mass–energy equivalence** $E = mc^2$: when a reaction releases energy, the products have less mass. A ⁴He nucleus is 0.7% lighter than four protons: $4\times1.007825 - 4.002603 = 0.0287$ u, which is **26.7 MeV**.
> - The Sun therefore loses mass at $\dot M = L/c^2 \approx 4\times10^9$ kg s⁻¹. Over 10 Gyr that is only about 0.07% of its mass.
> - **Nuclear timescale**: if about 10% of the Sun's hydrogen (the core) is burned with efficiency 0.007, $t_\text{nuc} \approx 0.1\times0.007\,Mc^2/L \approx 10^{10}$ years.


## 12.4 The Coulomb barrier and quantum tunnelling

> [!sec]- Read 12.4
> - Two protons repel with potential energy $\eta e^2/r$ ($\eta e^2 = 1.44$ MeV fm). The strong force takes over at about 1.5 fm, so the **Coulomb barrier** is about 1 MeV.
> - The Sun's core is at about $1.5\times10^7$ K, where the mean kinetic energy $\tfrac32kT \approx 2$ keV, 500 times too small. Classically, no fusion.
> - **Quantum tunnelling**: protons are waves with **de Broglie wavelength** $\lambda_d = h/p = h/\sqrt{2mE}$. They need only come within about one wavelength of each other for their wavefunctions to overlap, and a small part of the wave leaks through the barrier.
> - Requiring $E \gtrsim \eta e^2/\lambda_d$ gives $E \gtrsim 2m_p(\eta e^2/h)^2 \approx 2.5$ keV: comparable to the core's thermal energies.
> - The tunnelling probability falls exponentially with barrier width, so it is extremely sensitive to energy. Fusion happens mainly at energies a few times $kT$ (the **Gamow peak**), where the rising tunnelling probability meets the falling Maxwell–Boltzmann tail.
> - Thermonuclear rates are therefore very **temperature-sensitive**: the pp chain $\propto T^4$, the CNO cycle $\propto T^{17}$ or so, helium burning $\propto T^{40}$. Each reaction has a sharp **ignition temperature**.


## 12.5 The proton–proton chain

> [!sec]- Read 12.5
> - Four-body collisions are vanishingly rare, so fusion goes by two-body steps.
> - Two protons make **helium-2**, which instantly falls apart, unless the **weak interaction** turns one proton into a neutron at the moment of contact.
> - Main branch (pp I):
>   1. $p + p \to {}^2\text{H} + e^+ + \nu_e$ (weak; a given proton waits several billion years).
>   2. ${}^2\text{H} + p \to {}^3\text{He} + \gamma$ (about a second).
>   3. ${}^3\text{He} + {}^3\text{He} \to {}^4\text{He} + 2p$ (thousands of years).
> - Net: $4p \to {}^4\text{He} + 2e^+ + 2\nu_e + $ 26.7 MeV. The positrons annihilate with electrons; the neutrinos escape carrying about 2% of the energy.
> - Other branches (pp II, pp III) go through ⁷Be and ⁸B and produce higher-energy neutrinos.
> - The slow first step is why the Sun is long-lived: its core makes only about 300 W m⁻³, like a toaster every few metres. The Sun is bright because it is huge and its opaque outer layers trap the heat.


## 12.6 The CNO cycle and helium burning

> [!sec]- Read 12.6
> - In stars more massive than about $1.3\,M_\odot$ (core $T \gtrsim 1.7\times10^7$ K), the **CNO cycle** dominates: carbon, nitrogen and oxygen nuclei act as **catalysts**, absorbing four protons one by one and emitting ⁴He, with the same 26.7 MeV net release. Its steep temperature dependence concentrates energy release in a small core, which drives **convection** there.
> - At about $10^8$ K, **helium burning** begins by the **triple-alpha process**: ${}^4\text{He} + {}^4\text{He} \rightleftharpoons {}^8\text{Be}$ (unstable), and occasionally ${}^8\text{Be} + {}^4\text{He} \to {}^{12}\text{C}$, releasing 7.3 MeV. Further captures make ¹⁶O.
> - Massive stars go on to burn carbon, neon, oxygen and silicon, building elements up to iron, where fusion stops releasing energy.


## 12.7 Solar neutrinos

> [!sec]- Read 12.7
> - Each ⁴He made releases two neutrinos, so the Sun emits about $2\times10^{38}$ neutrinos per second. At Earth the flux is about $6\times10^{14}$ m⁻² s⁻¹ ($6\times10^{10}$ cm⁻² s⁻¹), passing straight through us.
> - Neutrinos escape the core in about 2 seconds, so they show the core as it is now, while photons take thousands of years or more to random-walk out.
> - Early experiments found only a third to a half of the predicted flux (the **solar neutrino problem**). It was solved by **neutrino oscillations**: electron neutrinos change flavour on the way, which means neutrinos have mass. This confirmed that the Sun is powered by the pp chain.

## Key Terms

[[12 Definitions#Nucleon|nucleon]], [[12 Definitions#Atomic number|atomic number]], [[12 Definitions#Mass number|mass number]], [[12 Definitions#Isotope|isotope]], [[12 Definitions#Strong nuclear force|strong nuclear force]], [[12 Definitions#Weak interaction|weak interaction]], [[12 Definitions#Binding energy|binding energy]], [[12 Definitions#Binding energy per nucleon|binding energy per nucleon]], [[12 Definitions#Mass defect|mass defect]], [[12 Definitions#Mass–energy equivalence|mass–energy equivalence]], [[12 Definitions#Nuclear fusion|nuclear fusion]], [[12 Definitions#Nuclear fission|nuclear fission]], [[12 Definitions#Kelvin–Helmholtz timescale|kelvin–helmholtz timescale]], [[12 Definitions#Nuclear timescale|nuclear timescale]], [[12 Definitions#Coulomb barrier|coulomb barrier]], [[12 Definitions#Quantum tunnelling|quantum tunnelling]], [[12 Definitions#De Broglie wavelength|de broglie wavelength]], [[12 Definitions#Gamow peak|gamow peak]], [[12 Definitions#Thermonuclear reaction|thermonuclear reaction]], [[12 Definitions#Ignition temperature|ignition temperature]], [[12 Definitions#Proton–proton chain|proton–proton chain]], [[12 Definitions#Deuterium|deuterium]], [[12 Definitions#Positron|positron]], [[12 Definitions#Neutrino|neutrino]], [[12 Definitions#CNO cycle|cno cycle]], [[12 Definitions#Catalyst|catalyst]], [[12 Definitions#Triple-alpha process|triple-alpha process]], [[12 Definitions#Helium burning|helium burning]], [[12 Definitions#Solar neutrino problem|solar neutrino problem]], [[12 Definitions#Neutrino oscillation|neutrino oscillation]], [[12 Definitions#Energy generation rate|energy generation rate]]

## Summary

Chemical burning or gravitational contraction could power the Sun for only thousands or tens of millions of years, but fusing hydrogen into helium releases 0.7% of the rest-mass energy ($E = mc^2$), enough for 10 billion years; protons overcome their 1 MeV Coulomb barrier at only 15 million K by quantum tunnelling, and the weak interaction makes the first step of the pp chain so slow that the Sun burns steadily.

---
Worked problems are in [[12 Practice Questions]] and the chapter paper is [[12 Exam Paper]].

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 12})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
