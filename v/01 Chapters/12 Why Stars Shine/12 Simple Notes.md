---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "simple"
tags: ["oc/ch12", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] **Simple** [[12 Derivations|Derivations]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Simple Notes|◀ 11]] [[13 Simple Notes|13 ▶]]

# 12 · Why Stars Shine (simple)

> [!lede]
> Short notes for chapter 12: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 12, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 12})
```

> [!oneline] In one sentence
> Only nuclear fusion can power the Sun for 10 Gyr: $4p \to {}^4$He releases 26.7 MeV (0.7% of $mc^2$), tunnelling lets protons beat the 1 MeV barrier at 15 MK, and the slow weak-interaction first step keeps burning steady.

## Energy problem (12.1)
- $5.5\times10^{43}$ J so far; chemical ($\sim10^4$ yr) and [[12 Definitions#Kelvin–Helmholtz timescale|contraction]] ($3\times10^7$ yr) fail.

**In plain words.** The Sun gives out $3.8\times10^{26}$ W and has done so for 4.6 billion years. What could supply that much energy for so long? Burning it like coal would last only about ten thousand years. Slowly shrinking under gravity, which releases energy, would last about 30 million years, the Kelvin–Helmholtz time.

Both are far too short compared with the age of rocks and meteorites. Something far more powerful is needed, and that turns out to be nuclear fusion.

## Nuclei (12.2)
- [[12 Definitions#Binding energy|Binding energy]] per nucleon ≈ 8 MeV, peak at iron; surface, Coulomb and symmetry effects.

**In plain words.** A nucleus is made of protons and neutrons held by the strong force. Remarkably, the nucleus weighs less than its separate parts; the missing mass, times $c^2$, is the binding energy, the energy released when it formed.

Binding energy per nucleon is about 8 MeV for most nuclei. It is lower for very light nuclei (many surface nucleons) and for heavy ones (proton repulsion), and peaks near iron. Moving towards iron releases energy: fusion below iron, fission above.

## Fusion and mass (12.3)
- 0.7% of mass converted; 4% of the Sun's mass suffices; $\dot M = L/c^2 = 4\times10^9$ kg s⁻¹.

**In plain words.** The Sun fuses four protons into one helium-4 nucleus. The helium is about 0.7% lighter than the four protons, and that mass becomes 26.7 MeV of energy through $E = mc^2$. That is millions of times more per kilogram than chemical burning.

Burning just the core's hydrogen with this efficiency powers the Sun for about 10 billion years. As a side effect the Sun loses about four million tonnes of mass every second.

## Tunnelling (12.4)
- [[12 Definitions#Coulomb barrier|Coulomb barrier]] 1 MeV vs $kT \approx 1$ keV; [[12 Definitions#Quantum tunnelling|tunnelling]] needs only ~2.5 keV.
- Rates very temperature-sensitive.

**In plain words.** Protons are positively charged and repel each other. To fuse they must get within about $10^{-15}$ m, which takes about 1 MeV, but at the Sun's core temperature of 15 million K typical protons have only about 2 keV, hundreds of times too little. Classically, fusion should never happen.

Quantum tunnelling saves the day. Protons behave as waves, so there is a small chance they leak through the barrier. The chance rises steeply with energy, while fast protons are rare. Most fusion happens in a narrow energy window, the Gamow peak, which makes fusion extremely sensitive to temperature.

## pp chain, CNO, triple-alpha (12.5–12.6)
- [[12 Definitions#Proton–proton chain|pp chain]]: weak first step takes billions of years.
- [[12 Definitions#CNO cycle|CNO cycle]] in massive stars; triple-alpha at $10^8$ K.

**In plain words.** In the Sun, hydrogen becomes helium mainly through the proton–proton chain. First two protons fuse to deuterium, with one proton turning into a neutron and releasing a positron and a neutrino. Then deuterium captures a proton to make helium-3. Finally two helium-3 nuclei combine to make helium-4 and release two protons.

The first step needs the weak force and is incredibly unlikely: a proton waits billions of years on average. This bottleneck is why the Sun burns slowly and steadily instead of exploding.

**In plain words.** In stars more massive than about 1.3 Suns, hydrogen burns mainly through the CNO cycle. Carbon, nitrogen and oxygen nuclei act as catalysts: they capture protons and are returned at the end, with the net result still four protons to one helium. Its rate rises very steeply with temperature, as $T^{17}$.

Once hydrogen runs out, the core contracts and heats to about $10^8$ K, and helium burns by the triple-alpha process: three helium nuclei make carbon-12. This needs a very high temperature because helium has a higher charge, and the in-between nucleus beryllium-8 falls apart almost instantly.

## Neutrinos (12.7)
- $6\times10^{14}$ m⁻² s⁻¹ at Earth; oscillations solved the deficit.

**In plain words.** Fusion releases neutrinos, ghostly particles that pass almost unhindered through the Sun and Earth. They reach us about eight minutes after being made, so they show what the core is doing right now, unlike light, which takes thousands of years to diffuse out.

Early detectors found only a third of the expected neutrinos (the solar neutrino problem). The answer was that neutrinos change type on the way (oscillation), which requires them to have mass. The solar model was right; particle physics needed updating.

> [!why] Why it matters
> Fusion sets every star's lifetime, makes the elements, and links stellar astrophysics to nuclear and particle physics.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 12})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
