---
cssclasses: ["oc-page", "oc-site", "oc-exam", "oc-qpage"]
chapter: 19
page: "questions"
tags: ["oc/ch19", "oc/questions"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] [[19 Derivations|Derivations]] [[19 Flashcards|Flashcards]] **Questions** [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Practice Questions|◀ 18]] [[20 Practice Questions|20 ▶]]

# 19 · Practice Questions

> [!lede]
> 51 questions for chapter 19

> [!about]- How this page works
> 37 written questions (short answers, explain-why, true or false) and 14 calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qflip", {chapter: 19})
```

> [!list]- Show all 51 questions as one long list (for searching or printing)
> ### Question 19-1
> Calculate the Eddington luminosity of a $1.4M_\odot$ neutron star and the accretion rate needed to reach it if $\eta = 0.1$. [4]
>
> > [!mine]- Mark scheme
> > - $L_E = 1.26\times10^{31}\times1.4 = 1.8\times10^{31}$ W ✓
> > - $\dot m = L_E/\eta c^2$ ✓
> > - $= 1.8\times10^{31}/(0.1\times9\times10^{16}) = 2.0\times10^{15}$ kg s⁻¹ ✓
> > - ≈ $3\times10^{-8}M_\odot$ yr⁻¹ ✓
>
>
> ### Question 19-2
> Derive the Eddington luminosity. [4]
>
> > [!mine]- Mark scheme
> > - radiation force on an electron: momentum flux $L/4\pi r^2c$ times $\sigma_T$ ✓
> > - gravity on a proton: $GMm_p/r^2$ ✓
> > - electrons and protons coupled electrostatically, so equate ✓
> > - $L_E = 4\pi GMm_pc/\sigma_T$ ✓
>
>
> ### Question 19-3
> Estimate the temperature of the inner disc around a $10M_\odot$ black hole radiating $10^{31}$ W from a region of radius 100 km. [3]
>
> > [!mine]- Mark scheme
> > - $T = (L/4\pi R^2\sigma)^{1/4}$ ✓
> > - $= [10^{31}/(4\pi\times10^{10}\times5.67\times10^{-8})]^{1/4} = (1.4\times10^{27})^{1/4}$ ✓
> > - ≈ $6\times10^6$ K, soft X-rays ✓
>
>
> ### Question 19-4
> The companion in a binary has $P = 6.47$ days and $K = 209$ km s⁻¹. Find the mass function and comment. [4]
>
> > [!mine]- Mark scheme
> > - $f = PK^3/2\pi G$ ✓
> > - $P = 5.59\times10^5$ s, $K^3 = 9.1\times10^{15}$ m³ s⁻³ ✓
> > - $f = 5.1\times10^{21}/4.19\times10^{-10} = 1.2\times10^{31}$ kg ≈ $6M_\odot$ ✓
> > - lower limit above 3 $M_\odot$ ⇒ black hole ✓
>
>
> ### Question 19-5
> Explain the difference between high-mass and low-mass X-ray binaries. [3]
>
> > [!mine]- Mark scheme
> > - HMXB: O/B companion, wind-fed, young, Galactic plane, often X-ray pulsars ✓
> > - LMXB: low-mass companion, Roche-lobe overflow, old (bulge, globular clusters) ✓
> > - LMXBs show bursts and produce millisecond pulsars ✓
>
>
> ### Question 19-6
> Explain why accretion onto a neutron star is much more efficient than nuclear fusion. [3]
>
> > [!mine]- Model answer
> > The energy released per unit mass is $GM/R$. A neutron star packs $1.4M_\odot$ into 10 km, so $GM/R \approx 2\times10^{16}$ J kg⁻¹, about 20% of $c^2$, or 200 MeV per nucleon. Hydrogen fusion releases only 0.7% of $c^2$, about 7 MeV per nucleon.
>
>
> ### Question 19-7
> Explain why black holes, which have no surface, still convert accreted mass to radiation efficiently. [4]
>
> > [!mine]- Model answer
> > Gas spirals in through a disc, radiating as it loses orbital energy. Stable orbits exist only outside the ISCO ($6GM/c^2$ for a non-rotating hole); gas at the ISCO has radiated about 5.7% of its rest mass, and up to 42% for a rapidly spinning hole, before plunging in.
>
>
> ### Question 19-8
> Explain the origin of the Eddington limit. [4]
>
> > [!mine]- Model answer
> > Radiation scatters off electrons with the Thomson cross-section and pushes them outward; electrostatic forces drag protons along. Gravity acts mainly on the protons. When $L\sigma_T/4\pi r^2c = GMm_p/r^2$ the net force on infalling gas vanishes, so steady accretion cannot produce a higher luminosity.
>
>
> ### Question 19-9
> Explain why the Eddington limit sets a minimum mass for quasars. [4]
>
> > [!mine]- Model answer
> > A steadily shining object cannot exceed $L_E \propto M$. Rearranging, $M \geq L/(1.26\times10^{31}\text{ W})M_\odot$. A quasar of $10^{40}$ W must therefore contain at least $10^9M_\odot$, pointing to a supermassive black hole.
>
>
> ### Question 19-10
> Explain why accreting neutron stars and stellar-mass black holes emit X-rays. [4]
>
> > [!mine]- Model answer
> > They release luminosities up to $10^{31}$ W from regions only tens of kilometres across. Stefan's law $L = 4\pi R^2\sigma T^4$ then requires temperatures around $10^7$ K, where blackbody emission peaks at keV energies.
>
>
> ### Question 19-11
> Explain why disc gas needs viscosity to accrete. [4]
>
> > [!mine]- Model answer
> > Gas in a Keplerian orbit can only move inwards to a smaller orbit if it loses angular momentum. Viscous (turbulent) stresses between neighbouring rings transfer angular momentum outwards, letting most of the mass drift inward, while friction converts orbital energy into heat that is radiated.
>
>
> ### Question 19-12
> Explain why the temperature of a thin accretion disc varies as $R^{-3/4}$. [4]
>
> > [!mine]- Model answer
> > The energy released by gas moving from $R$ to $R - dR$ is $\sim GM\dot m\,dR/R^2$, radiated from an area $\sim 4\pi R\,dR$. The flux per unit area is therefore $\propto GM\dot m/R^3$. Setting this equal to $\sigma T^4$ gives $T \propto R^{-3/4}$.
>
>
> ### Question 19-13
> Explain why discs around supermassive black holes are cooler than those around stellar-mass black holes. [4]
>
> > [!mine]- Model answer
> > At a fixed Eddington ratio $\dot m \propto M$, and the inner radius $\propto M$. So $T^4 \propto M\dot m/R^3 \propto M^2/M^3 = 1/M$, giving $T \propto M^{-1/4}$. A $10^8M_\odot$ disc is about 60 times cooler than a $10M_\odot$ one, peaking in the UV rather than X-rays.
>
>
> ### Question 19-14
> Explain how mass transfer starts in a close binary. [4]
>
> > [!mine]- Model answer
> > Each star is surrounded by a Roche lobe, the region in which material is gravitationally bound to it in the rotating frame. When one star expands as it evolves (or the orbit shrinks), it fills its Roche lobe and gas flows through the inner Lagrangian point $L_1$ onto the companion.
>
>
> ### Question 19-15
> Explain how type I X-ray bursts reveal neutron stars. [4]
>
> > [!mine]- Model answer
> > Accreted hydrogen and helium accumulate on the surface until the base ignites in a thermonuclear flash, releasing energy in about 10 s. The ratio of the persistent accretion energy to burst energy (about 100) matches the ratio of gravitational energy per nucleon on a neutron star (200 MeV) to nuclear energy (a few MeV).
>
>
> ### Question 19-16
> Explain why the mass function gives a lower limit on the mass of a compact object. [4]
>
> > [!mine]- Model answer
> > $f(M) = M_1^3\sin^3i/(M_1 + M_2)^2$. Since $\sin i \leq 1$ and $M_2 \geq 0$, $M_1 \geq f(M)$. The actual mass is larger unless the orbit is edge-on and the companion massless.
>
>
> ### Question 19-17
> Explain how X-ray binaries prove that black holes exist. [4]
>
> > [!mine]- Model answer
> > In some binaries the visible star's period and velocity amplitude give a mass function above about $3M_\odot$, so the unseen companion is heavier than any neutron star can be. It is compact (rapid X-ray variability) and shows no pulses or surface bursts, so it must be a black hole.
>
>
> ### Question 19-18
> True or false? Accretion onto neutron stars is more efficient than hydrogen fusion. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About 0.1 vs 0.007.
>
>
> ### Question 19-19
> True or false? Accretion onto white dwarfs is more efficient than fusion. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $\eta \approx 3\times10^{-4}$.
>
>
> ### Question 19-20
> True or false? A black hole has no surface so accretion onto it releases no energy. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Energy is radiated outside the ISCO.
>
>
> ### Question 19-21
> True or false? Spinning black holes allow higher accretion efficiency. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Up to 42%.
>
>
> ### Question 19-22
> True or false? The Eddington luminosity depends on radius. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Both forces scale as $1/r^2$.
>
>
> ### Question 19-23
> True or false? The Eddington luminosity is proportional to mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $1.26\times10^{31}M/M_\odot$ W.
>
>
> ### Question 19-24
> True or false? Accreting neutron stars glow mainly in visible light. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** X-rays at $\sim10^7$ K.
>
>
> ### Question 19-25
> True or false? Viscosity transports angular momentum outward in a disc. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Mass moves inward.
>
>
> ### Question 19-26
> True or false? Disc temperature rises towards the centre. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $R^{-3/4}$.
>
>
> ### Question 19-27
> True or false? All the accretion energy is radiated by the disc itself. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Half; the rest at the boundary layer.
>
>
> ### Question 19-28
> True or false? Quasar discs are hotter than X-ray binary discs. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** $T \propto M^{-1/4}$; they are cooler.
>
>
> ### Question 19-29
> True or false? Roche lobes meet at the inner Lagrangian point. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** $L_1$.
>
>
> ### Question 19-30
> True or false? Dwarf novae are caused by thermonuclear runaways. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** Disc instabilities; classical novae are runaways.
>
>
> ### Question 19-31
> True or false? LMXBs are found in old stellar populations. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** Bulge and globular clusters.
>
>
> ### Question 19-32
> True or false? X-ray pulsars are found in HMXBs. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** E.g. Cen X-3.
>
>
> ### Question 19-33
> True or false? X-ray bursts come from black-hole binaries. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** They need a neutron-star surface.
>
>
> ### Question 19-34
> True or false? The mass function is an upper limit on the compact object's mass. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** It is a lower limit.
>
>
> ### Question 19-35
> True or false? Cygnus X-1 contains a black hole. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** About $20M_\odot$.
>
>
> ### Question 19-36
> True or false? Microquasars launch relativistic jets. Give a reason. [2]
>
> > [!mine]- Answer
> > **True.** E.g. SS 433, GRS 1915+105.
>
>
> ### Question 19-37
> True or false? Isolated black holes are typically very bright from Bondi accretion. Give a reason. [2]
>
> > [!mine]- Answer
> > **False.** The rate is usually tiny.
>
>
> ### Question 19-38
> Find the Eddington luminosity of a 1.40 $M_\odot$ object. [1]
>
> > [!mine]- Worked answer
> > $L_E = 4\pi GMm_pc/\sigma_T = 1.26\times10^{31}(M/M_\odot)$ W
> > $L_E = 1.26\times10^{31}\times1.40$
> > $L_E = 1.76\times10^{31}$ W
> > **Answer: 1.76 × 10³¹ W**
>
>
> ### Question 19-39
> Gas accretes onto a white dwarf (0.8 $M_\odot$, radius 7000 km) at 3.30 × 10¹² kg s⁻¹. Find the efficiency and the luminosity. Give the luminosity. [3]
>
> > [!mine]- Worked answer
> > $\eta = GM/Rc^2$
> > $\eta = 6.67\times10^{-11}\times1.59\times10^{30}/(7.00\times10^{6}\times9.0\times10^{16}) = 1.69\times10^{-4}$
> > $L = \eta\dot mc^2 = 5.01\times10^{25}$ W
> > **Answer: 5.01 × 10²⁵ W**
>
>
> ### Question 19-40
> Find the Eddington accretion rate for a 10.0 $M_\odot$ object with efficiency η = 0.1. [2]
>
> > [!mine]- Worked answer
> > $\dot m_E = L_E/\eta c^2$
> > $L_E = 1.26\times10^{32}$ W
> > $\dot m_E = 1.26\times10^{32}/(0.1\times9.0\times10^{16}) = 1.40\times10^{16}$ kg s⁻¹
> > **Answer: 1.40 × 10¹⁶ kg s⁻¹**
>
>
> ### Question 19-41
> An accreting compact object radiates 1.70 × 10³⁰ W from a region of radius 30.0 km. Estimate the blackbody temperature. [2]
>
> > [!mine]- Worked answer
> > $T = (L/4\pi R^2\sigma)^{1/4}$
> > $= (1.70\times10^{30}/(4\pi\times(3.00\times10^{4})^2\times5.67\times10^{-8}))^{1/4}$
> > $T = 7.18\times10^{6}$ K
> > **Answer: 7.18 × 10⁶ K**
>
>
> ### Question 19-42
> The companion star in an X-ray binary has orbital period 7.8 days and radial-velocity amplitude 230 km s⁻¹. Find the mass function. [3]
>
> > [!mine]- Worked answer
> > $f(M) = PK^3/2\pi G$
> > $= 6.74\times10^{5}\times(2.30\times10^{5})^3/(2\pi\times6.67\times10^{-11})$
> > $f = 1.96\times10^{31}$ kg $= 9.83\,M_\odot$ (black hole if above 3)
> > **Answer: 9.83 M_☉**
>
>
> ### Question 19-43
> Find the radius of the innermost stable circular orbit around a non-rotating black hole of 20.0 $M_\odot$. [2]
>
> > [!mine]- Worked answer
> > $r_\text{ISCO} = 6GM/c^2$
> > $= 6\times6.67\times10^{-11}\times3.98\times10^{31}/9.0\times10^{16}$
> > $= 1.77\times10^{5}$ m $= 177$ km
> > **Answer: 177 km**
>
>
> ### Question 19-44
> In a binary with separation 1.4 $R_\odot$, the donor has mass ratio $q = M_2/M_1 = 0.1$. Estimate its Roche-lobe radius. [2]
>
> > [!mine]- Worked answer
> > $r_L/a \approx 0.46[q/(1+q)]^{1/3}$
> > $= 0.46\times(0.1/1.1)^{1/3} = 0.207$
> > $r_L = 0.290\,R_\odot$
> > **Answer: 0.290 R_☉**
>
>
> ### Question 19-45
> Find the Eddington luminosity of a 1.00 × 10⁸ $M_\odot$ object. [1]
>
> > [!mine]- Worked answer
> > $L_E = 4\pi GMm_pc/\sigma_T = 1.26\times10^{31}(M/M_\odot)$ W
> > $L_E = 1.26\times10^{31}\times1.00\times10^{8}$
> > $L_E = 1.26\times10^{39}$ W
> > **Answer: 1.26 × 10³⁹ W**
>
>
> ### Question 19-46
> Gas accretes onto a neutron star (1.4 $M_\odot$, radius 10.0 km) at 3.00 × 10¹⁴ kg s⁻¹. Find the efficiency and the luminosity. Give the luminosity. [3]
>
> > [!mine]- Worked answer
> > $\eta = GM/Rc^2$
> > $\eta = 6.67\times10^{-11}\times2.78\times10^{30}/(1.00\times10^{4}\times9.0\times10^{16}) = 0.207$
> > $L = \eta\dot mc^2 = 5.58\times10^{30}$ W
> > **Answer: 5.58 × 10³⁰ W**
>
>
> ### Question 19-47
> Find the Eddington accretion rate for a 1.00 × 10⁸ $M_\odot$ object with efficiency η = 0.06. [2]
>
> > [!mine]- Worked answer
> > $\dot m_E = L_E/\eta c^2$
> > $L_E = 1.26\times10^{39}$ W
> > $\dot m_E = 1.26\times10^{39}/(0.06\times9.0\times10^{16}) = 2.34\times10^{23}$ kg s⁻¹
> > **Answer: 2.34 × 10²³ kg s⁻¹**
>
>
> ### Question 19-48
> An accreting compact object radiates 5.50 × 10²⁹ W from a region of radius 100 km. Estimate the blackbody temperature. [2]
>
> > [!mine]- Worked answer
> > $T = (L/4\pi R^2\sigma)^{1/4}$
> > $= (5.50\times10^{29}/(4\pi\times(1.00\times10^{5})^2\times5.67\times10^{-8}))^{1/4}$
> > $T = 2.96\times10^{6}$ K
> > **Answer: 2.96 × 10⁶ K**
>
>
> ### Question 19-49
> The companion star in an X-ray binary has orbital period 7.6 days and radial-velocity amplitude 78 km s⁻¹. Find the mass function. [3]
>
> > [!mine]- Worked answer
> > $f(M) = PK^3/2\pi G$
> > $= 6.57\times10^{5}\times(7.80\times10^{4})^3/(2\pi\times6.67\times10^{-11})$
> > $f = 7.43\times10^{29}$ kg $= 0.374\,M_\odot$ (black hole if above 3)
> > **Answer: 0.374 M_☉**
>
>
> ### Question 19-50
> Find the radius of the innermost stable circular orbit around a non-rotating black hole of 1.00 × 10⁹ $M_\odot$. [2]
>
> > [!mine]- Worked answer
> > $r_\text{ISCO} = 6GM/c^2$
> > $= 6\times6.67\times10^{-11}\times1.99\times10^{39}/9.0\times10^{16}$
> > $= 8.86\times10^{12}$ m $= 8.86\times10^{9}$ km
> > **Answer: 8.86 × 10⁹ km**
>
>
> ### Question 19-51
> In a binary with separation 27 $R_\odot$, the donor has mass ratio $q = M_2/M_1 = 0.2$. Estimate its Roche-lobe radius. [2]
>
> > [!mine]- Worked answer
> > $r_L/a \approx 0.46[q/(1+q)]^{1/3}$
> > $= 0.46\times(0.2/1.2)^{1/3} = 0.253$
> > $r_L = 6.83\,R_\odot$
> > **Answer: 6.83 R_☉**
>
>

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
