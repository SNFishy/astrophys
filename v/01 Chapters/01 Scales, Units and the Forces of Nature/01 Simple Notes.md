---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "simple"
tags: ["oc/ch01", "oc/simple"]
---

> [!site]
> [[00 Home|✦ AstroPhys]] [[Search|Search chapters, definitions, equations…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] **Simple** [[01 Derivations|Derivations]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Simple Notes|2 ▶]]

# 1 · Scales, Units and the Forces of Nature (simple)

> [!lede]
> Short notes for chapter 1: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/astro3d", {ch: 1, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 1})
```

> [!oneline] In one sentence
> Pick units that keep numbers near 1, think in powers of ten and power laws, and remember four forces act, with gravity winning on large scales because charges cancel and masses do not.

## Astrophysics and astronomy (1.1)
- Astronomy observes; astrophysics explains with physics.
- Began with Newton; named after photography and spectroscopy arrived.

**In plain words.** Astronomy is about *what* is in the sky and *where*: measuring positions, brightnesses and colours. Astrophysics asks *why*: it takes the same laws you use on Earth (gravity, heat, light, atoms) and applies them to stars, planets and galaxies. The big idea is that physics is the same everywhere. A hydrogen atom in a galaxy ten billion light-years away has exactly the same energy levels as one in a lab, so we can decode its light.

That is why this course keeps switching between observations and simple physical models. You measure something (a brightness, a wavelength, a period), then you use a law to turn it into something you cannot measure directly, such as a mass, a temperature or a distance.

> [!why] Why it matters
> Sets the approach of the whole course: physics laws applied to the sky.

## Units for each scale (1.2)
- [[01 Definitions#Earth radius|R⊕]] → [[01 Definitions#Solar radius|R☉]] (×109) → [[01 Definitions#Astronomical unit|AU]] (×215) → [[01 Definitions#Parsec|pc]] (×206 265) → kpc → Mpc → Gpc.
- 1 pc ≈ 3.26 ly ≈ $3.1\times10^{16}$ m.
- Nearest star 1.3 pc; galaxies 10–20 kpc wide; a few Mpc apart.

**In plain words.** Metres are useless in space because the numbers get silly. Astronomers pick a unit that suits each scale, so the numbers stay small. Planets are measured in Earth radii, stars in solar radii (the Sun is 109 Earths across), the Solar System in astronomical units (1 AU is the Earth–Sun distance), and anything beyond in parsecs.

A parsec is about 3.26 light-years, or $3.1\times10^{16}$ m. The nearest star is 1.3 pc away; our Galaxy is about 30 kpc across; neighbouring galaxies are about a megaparsec apart. A good habit is to always convert to SI (metres, kilograms, seconds) before putting numbers into an equation, then convert back at the end.

> [!why] Why it matters
> Unit conversions appear in almost every calculation.

## Powers of ten and logs (1.3)
- Multiply → add powers; divide → subtract.
- $\log(ab) = \log a + \log b$; $\log a^n = n\log a$.
- An [[01 Definitions#Order of magnitude|order of magnitude]] is a factor of 10.

**In plain words.** Astrophysics deals with numbers like $2\times10^{30}$ kg, so you work in powers of ten. When you multiply, add the powers; when you divide, subtract them. An "order of magnitude" is a factor of ten, and many answers only need to be right to within that.

Logarithms do the same job: $\log_{10}$ of a number is roughly its power of ten. They turn multiplying into adding, which is why magnitudes and many charts use them. Quote answers to the number of significant figures your data justify, usually two or three. Writing $3.0\times10^8$ rather than 300 000 000 makes the precision obvious.

> [!why] Why it matters
> Lets you estimate quickly and check answers.

## Power laws (1.4)
- Straight line on a log–log plot ⇒ [[01 Definitions#Power law|power law]] $y\propto x^a$; slope = $a$.
- Radius–mass: rocks $R\propto M^{1/3}$; gas planets $\sim M^{1/2}$; giant planets and brown dwarfs flat; stars $R \propto M$.

**In plain words.** A power law is a rule like $y \propto x^3$: if $x$ doubles, $y$ goes up by $2^3 = 8$. Plot $\log y$ against $\log x$ and a power law becomes a straight line whose slope is the power. That is a quick test: if your log–log graph is straight, read off the slope and you have the law.

Power laws let you compare objects without doing the full calculation. For example, rocky planets have roughly constant density, so mass $\propto R^3$ and radius $\propto M^{1/3}$. Stars on the main sequence roughly follow $R \propto M$. Scaling with ratios ("this star is twice as massive, so…") is one of the most useful skills in the course.

> [!why] Why it matters
> Scaling laws let you compare objects without full calculations.

## Units and dimensions (1.5)
- Every term in an equation must have the same [[01 Definitions#Dimensional analysis|dimensions]].
- $1\text{ eV} = 1.6\times10^{-19}$ J.

**In plain words.** Every quantity is built from a few basic dimensions: mass, length, time (plus temperature and charge). In a correct equation, both sides must have the same dimensions, and you can only add things with the same dimensions. Checking this catches most algebra slips in seconds.

You can also use it to guess a formula. If a time can only depend on $G$ (units m³ kg⁻¹ s⁻²) and density $\rho$ (kg m⁻³), the only combination that gives seconds is $1/\sqrt{G\rho}$. Dimensional analysis cannot give you dimensionless factors like 2 or $\pi$, but it gets the form right. Remember the electronvolt too: $1\text{ eV} = 1.6\times10^{-19}$ J, the natural energy unit for atoms.

> [!why] Why it matters
> Catches algebra errors and suggests the form of an answer.

## Zooming in (1.6–1.7)
- Atom $10^{-10}$ m; nucleus $10^{-15}$ m; proton 1836 × electron mass.
- [[01 Definitions#Uncertainty principle|Uncertainty principle]] $\Delta x\Delta p \gtrsim \hbar/2$ keeps atoms from collapsing.

**In plain words.** Zooming in from people to atoms to nuclei, each step is a huge jump. An atom is about $10^{-10}$ m across, but nearly all its mass sits in a nucleus 100 000 times smaller. Protons and neutrons are themselves made of quarks. Electrons are fundamental particles, about 1836 times lighter than a proton.

The reason this matters in astrophysics is that stars are giant nuclear and atomic machines. Their light comes from atoms, their energy from nuclei, and in dead stars the behaviour of electrons and neutrons decides whether the star survives or collapses.

**In plain words.** Atoms do not collapse, even though electrons are attracted to the nucleus. Quantum mechanics explains this. The uncertainty principle says that squeezing an electron into a small space gives it a large spread of momentum, which means a lot of kinetic energy. Squeezing it closer saves potential energy but costs kinetic energy, so there is a best size, about $10^{-10}$ m.

The exclusion principle adds that no two electrons (or other fermions) can share the same state. Electrons therefore stack up into shells. Much later in the course these same two ideas create degeneracy pressure, which holds up white dwarfs and neutron stars.

> [!why] Why it matters
> The same quantum ideas give degeneracy pressure in white dwarfs and neutron stars.

## Four forces (1.8–1.9)
- Gravity and EM: long range, $1/r^2$. Strong and weak: femtometre range or less.
- $F_e/F_g \approx 10^{36}$ for two protons, but charges cancel and mass does not, so gravity rules large scales.

**In plain words.** There are four fundamental forces. Gravity and electromagnetism have infinite range and fall off as $1/r^2$. The strong force glues quarks and nuclei together but only acts over about $10^{-15}$ m. The weak force is even shorter-ranged and lets one kind of particle turn into another, as in beta decay and the first step of fusion in the Sun.

So the strong and weak forces matter inside nuclei, which means inside stellar cores, while gravity and electromagnetism matter everywhere else.

**In plain words.** Gravity is absurdly weak: between two protons the electric force is about $10^{36}$ times stronger. Yet gravity shapes planets, stars and galaxies. The reason is that charges come in plus and minus and cancel, so big objects are almost perfectly neutral and feel no overall electric force. Mass only comes in one sign, so every extra kilogram adds to the pull. Pile up enough matter and gravity always wins.

> [!why] Why it matters
> Explains which force controls which object.

## Uncertainties (1.10)
- Random vs systematic; mean uncertainty $\sigma/\sqrt N$; counting uncertainty $\sqrt N$.

**In plain words.** No measurement is exact. Random errors scatter results around the true value; you can shrink them by repeating and averaging (the uncertainty in a mean falls as $1/\sqrt{N}$). Systematic errors push every result the same way, for example a badly calibrated instrument, and repeating does not help.

When you count random events, like photons, the uncertainty is $\sqrt{N}$. Always quote a result with its uncertainty, and use it to decide whether two results really disagree.

> [!why] Why it matters
> Every measured astronomical quantity has an error bar.

## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 1})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
