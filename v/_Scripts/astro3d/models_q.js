// Explain-it-back questions for the 3D models: Q({ modelId: [[question, model answer, [mark points]], ...] })
Q({
  kepler: [
    ["Explain why a planet moves fastest at perihelion.", "Gravity is a central force, so the planet's angular momentum is conserved and the line from the Sun sweeps out equal areas in equal times. Near perihelion the planet is closest, so to sweep the same area it must move further along its orbit each second, so it moves fastest.", ["angular momentum conserved", "equal areas in equal times", "closest so must move faster"]],
    ["State Kepler's three laws.", "Planets move on ellipses with the Sun at one focus. The line from the Sun to a planet sweeps out equal areas in equal times. The square of the orbital period is proportional to the cube of the semi-major axis.", ["ellipse with Sun at a focus", "equal areas in equal times", "P² ∝ a³"]]
  ],
  energy: [
    ["What decides whether an orbit is an ellipse, a parabola or a hyperbola?", "The total energy per unit mass, ½v² − GM/r. Negative energy gives a bound ellipse (a circle at exactly circular speed), zero energy gives a parabola at escape speed, and positive energy gives an unbound hyperbola.", ["total energy", "negative bound ellipse", "zero parabola", "positive hyperbola"]],
    ["Show how escape speed compares with circular speed at the same distance.", "Circular speed comes from GM/r² = v²/r, so v_c = √(GM/r). Escape needs zero total energy, ½v² = GM/r, so v_esc = √(2GM/r) = √2 v_c.", ["v_c = √(GM/r)", "zero total energy", "v_esc = √2 v_c"]]
  ],
  hohmann: [
    ["Describe a Hohmann transfer from Earth to Mars.", "A first burn speeds the spacecraft up so it leaves Earth's circular orbit on an ellipse with perihelion at Earth's orbit and aphelion at Mars's orbit. It coasts half an orbit, then a second burn at aphelion speeds it up again to match Mars's circular orbit.", ["first burn", "ellipse touching both orbits", "half an orbit", "second burn"]],
    ["Why does a Hohmann transfer take half the transfer orbit's period?", "The spacecraft travels from perihelion to aphelion of the transfer ellipse, which is exactly half of a full orbit; by Kepler's second law that takes half the period, T = ½ a_t^{3/2} years with a_t in AU.", ["perihelion to aphelion", "half the orbit", "half the period"]]
  ],
  elements: [
    ["Name the six orbital elements and what each describes.", "Semi-major axis a (size), eccentricity e (shape), inclination i (tilt to the reference plane), longitude of the ascending node Ω (where the orbit crosses the plane going up), argument of perihelion ω (direction of perihelion within the orbit) and a time or mean anomaly fixing the position.", ["a size", "e shape", "i tilt", "Ω node", "ω perihelion", "time or position"]],
    ["What does an inclination above 90° mean?", "The body orbits in the opposite direction to the reference direction of motion: its orbit is retrograde.", ["opposite direction", "retrograde"]]
  ],
  lagrange: [
    ["Where are the five Lagrange points of a star–planet system?", "L1 lies between the star and planet and L2 beyond the planet, each about one Hill radius from it; L3 is on the far side of the star; L4 and L5 are 60° ahead of and behind the planet on its orbit, forming equilateral triangles with the star and planet.", ["L1 between", "L2 beyond planet", "L3 opposite side", "L4 and L5 at 60°"]],
    ["Why can Trojan asteroids stay near L4 and L5?", "L4 and L5 are maxima of the effective potential, but for small planet-to-star mass ratios the Coriolis force turns a drifting body back, so it circulates around the point on a tadpole path and stays there.", ["potential maxima", "Coriolis force", "tadpole orbits", "small mass ratio"]]
  ],
  resonance: [
    ["Why do resonances have a strong effect even though each tug is tiny?", "In a resonance the bodies meet at the same few points in their orbits again and again, so the small gravitational kicks always act in the same direction and add up, changing the orbit's eccentricity. Away from resonance the kicks happen all round the orbit and cancel.", ["same points repeatedly", "kicks add up", "eccentricity changes", "otherwise cancel"]],
    ["Give two effects of mean-motion resonances in the Solar System.", "They clear the Kirkwood gaps in the asteroid belt and gaps or sharp edges in Saturn's rings, and they can protect bodies, as Pluto's 3:2 resonance stops it meeting Neptune; the Laplace resonance keeps Io's orbit eccentric so it is tidally heated.", ["Kirkwood gaps", "ring gaps or edges", "Pluto protected", "Io heated"]]
  ],
  hill: [
    ["What is the Hill sphere?", "The region around a planet within which its gravity dominates over the star's tidal force, so satellites can orbit it. Its radius is about a(m/3M)^{1/3}, roughly the distance to L1.", ["planet's gravity dominates", "satellites can orbit", "a(m/3M)^(1/3)"]],
    ["Why are moons only stable well inside the Hill radius?", "Near the edge the star's tidal pull is almost as strong as the planet's gravity, so the moon's orbit is strongly perturbed and it can be pulled away. Prograde moons are stable only within about half the Hill radius.", ["star's tide comparable", "perturbed", "within about half"]]
  ],
  tideforce: [
    ["Explain why there are two tidal bulges.", "The Moon's gravity decreases with distance. The near side is pulled more than Earth's centre and the far side less. Relative to the centre, the near side is pulled towards the Moon and the far side is left behind, so the oceans bulge on both sides.", ["gravity falls with distance", "near side pulled more", "far side less", "relative to centre"]],
    ["Why does the Moon raise bigger tides than the Sun?", "Tidal force depends on the difference in pull across Earth, which goes as M/d³. The Sun is 27 million times more massive but 390 times further away, and 390³ is about 60 million, so the Sun's tidal effect is about 0.46 of the Moon's.", ["M/d³", "Sun more massive but much further", "about half"]]
  ],
  locking: [
    ["Explain how tides lock a moon's rotation.", "Friction makes the tidal bulge lag or lead the line to the planet. The planet's pull on the offset bulge gives a torque that opposes the difference between spin and orbital rates, so the spin slows until it matches the orbital period and the bulge lines up.", ["bulge offset", "torque", "spin slows", "spin = orbital period"]],
    ["Why is the Moon moving away from Earth?", "Earth spins faster than the Moon orbits, so Earth's tidal bulge is carried ahead of the Moon. Its pull speeds the Moon up along its orbit, raising it to a larger orbit while Earth's spin slows; angular momentum is transferred from Earth's spin to the Moon's orbit.", ["bulge ahead", "Moon pulled forwards", "larger orbit", "angular momentum transfer"]]
  ],
  roche: [
    ["What is the Roche limit?", "The closest distance at which a moon held together only by its own gravity can orbit a planet. Inside it the planet's tidal force across the moon exceeds the moon's self-gravity, so it is pulled apart.", ["self-gravity", "tidal force exceeds", "pulled apart"]],
    ["Why can small moons like Pan survive inside Saturn's Roche limit?", "The Roche limit applies to bodies held together only by gravity. Small moons have material strength, which holds them together against the tidal force.", ["strength", "not only gravity"]]
  ],
  scale: [
    ["Use Kepler's third law to compare Neptune's and Earth's orbital periods.", "P² = a³ with P in years and a in AU. Neptune's a = 30.1 AU, so P = 30.1^{1.5} ≈ 165 years, compared with 1 year for Earth.", ["P² = a³", "30.1^1.5", "165 years"]],
    ["Describe the spacing of the planets.", "The four rocky planets lie within about 1.5 AU of the Sun, while the giant planets are spread from 5.2 AU (Jupiter) to 30 AU (Neptune), each roughly twice as far as the last.", ["inner within 1.5 AU", "giants 5–30 AU", "spacing grows outwards"]]
  ],
  tour: [
    ["Why is Saturn's mean density lower than water's?", "Saturn is made mostly of hydrogen and helium, the lightest elements, and although they are compressed deep inside, the average density is only 687 kg m⁻³.", ["hydrogen and helium", "light elements", "687"]],
    ["What is unusual about the rotation of Venus and Uranus?", "Venus rotates backwards (retrograde) very slowly, with a day of 243 Earth days, and Uranus is tipped on its side with an axial tilt of 98°, probably from a giant impact.", ["Venus retrograde slow", "Uranus tilted 98°", "giant impact"]]
  ],
  teq: [
    ["Derive the equilibrium temperature of a planet.", "Absorbed power is (1 − A) × L/(4πd²) × πR². Emitted power is 4πR²σT⁴. Setting them equal, R cancels and T = [L(1 − A)/(16πσd²)]^{1/4}.", ["absorbed over πR²", "emitted over 4πR²", "equate", "R cancels"]],
    ["Why doesn't the equilibrium temperature depend on the planet's size?", "Both the absorbed and emitted powers are proportional to R², so R cancels in the balance.", ["both ∝ R²", "cancels"]]
  ],
  disk: [
    ["What is the snow line and why does it matter?", "The distance in the protoplanetary disk, about 2.7 AU for the Sun, beyond which it was cold enough for water to freeze. Ice added a lot of solid mass, so cores grew quickly to about 10 Earth masses and could capture gas, forming giant planets; inside it only rock and metal could condense.", ["water freezes", "about 2.7 AU", "more solids", "giant planet cores"]],
    ["Why must giant planets form within a few million years?", "The gas in protoplanetary disks disperses in about 3–10 Myr, so a core must grow and capture its hydrogen and helium envelope before the gas has gone.", ["gas disperses", "3–10 Myr", "capture gas before"]]
  ],
  comet: [
    ["Why do a comet's dust tail and ion tail point in different directions?", "Ions are picked up by the solar wind, which moves far faster than the comet, so the ion tail points almost straight away from the Sun. Dust is pushed gently by radiation pressure and each grain follows its own orbit under reduced gravity, so the dust tail curves behind the comet.", ["ions solar wind", "straight away from Sun", "dust radiation pressure", "own orbits curve"]],
    ["Why is β independent of distance from the Sun?", "Both radiation force and gravity fall off as 1/r², so their ratio has no dependence on r.", ["both ∝ 1/r²", "ratio constant"]]
  ],
  kirkwood: [
    ["Explain how the Kirkwood gaps form.", "Asteroids whose periods are a simple ratio of Jupiter's, such as 3:1, meet Jupiter at the same points repeatedly, so its kicks add up and pump their eccentricities until they cross the orbits of Mars or Earth and are removed, leaving gaps in semi-major axis.", ["simple ratio with Jupiter", "kicks add up", "eccentricity grows", "removed"]],
    ["Find the location of Jupiter's 3:1 resonance.", "The asteroid's period is one third of Jupiter's, so a = 5.20 × (1/3)^{2/3} = 2.50 AU.", ["P = P_J/3", "(1/3)^(2/3)", "2.50 AU"]]
  ],
  yarkovsky: [
    ["Explain how the Yarkovsky effect changes an asteroid's orbit.", "The afternoon side of a spinning asteroid is warmest because it has been heated longest, so it emits the most infrared radiation. The recoil gives a small net force along or against the orbital motion, slowly increasing or decreasing the semi-major axis.", ["afternoon warmest", "more infrared", "recoil force", "semi-major axis changes"]],
    ["How does the Yarkovsky effect deliver meteorites to Earth?", "It slowly changes main-belt asteroids' semi-major axes until they drift into a resonance with Jupiter, which pumps up their eccentricity until their orbits cross Earth's.", ["drift", "into a resonance", "eccentricity", "cross Earth's orbit"]]
  ],
  saturn: [
    ["What sets the outer edge of Saturn's B ring?", "The 2:1 Lindblad resonance with Mimas: ring particles there orbit twice for every orbit of Mimas, so repeated tugs at the same place remove material and make a sharp edge, the inner edge of the Cassini Division.", ["2:1 resonance", "Mimas", "repeated tugs", "sharp edge"]],
    ["Why must Saturn's rings be made of separate particles?", "Different parts of the rings must orbit at different Keplerian speeds, faster closer in. A solid ring would be torn apart, and Doppler measurements show the inner parts moving faster.", ["Keplerian speeds differ", "solid torn apart", "Doppler evidence"]]
  ],
  shear: [
    ["Why don't spokes on Saturn's rings stay radial?", "The dust in a spoke follows Keplerian orbits. Inner particles have shorter periods than outer ones, so the inner end moves ahead and the spoke tilts and smears out: Keplerian shear.", ["Keplerian orbits", "inner faster", "tilts", "shear"]],
    ["Why are collisions between neighbouring ring particles gentle?", "Neighbouring particles are at almost the same radius, so their orbital speeds differ only by Δv = (v/2r)Δr, about a millimetre per second.", ["similar radius", "Δv small", "mm per second"]]
  ],
  shepherd: [
    ["Explain how shepherd moons confine a narrow ring.", "The outer moon orbits more slowly; as ring particles pass it, it takes angular momentum from them and pushes them inwards. The inner moon gives particles angular momentum and pushes them outwards. Squeezed between them, the ring stays narrow with sharp edges.", ["outer moon pushes in", "inner moon pushes out", "angular momentum", "sharp edges"]],
    ["What would happen to a narrow ring without shepherds?", "Collisions between particles act like viscosity, transferring angular momentum outwards so the ring spreads radially and its edges blur.", ["collisions", "spreads", "edges blur"]]
  ],
  layers: [
    ["How does the moment of inertia factor reveal a planet's core?", "A uniform sphere has C/MR² = 0.4. If dense material is concentrated near the centre, more mass is at small radius and the factor falls below 0.4. Earth's 0.331 shows a large dense core; the Moon's 0.393 a small one.", ["0.4 uniform", "dense centre lowers it", "Earth 0.331", "Moon 0.393"]],
    ["Why is Earth's inner core solid when it is hotter than the outer core?", "The enormous pressure at the centre raises the melting point of iron above the actual temperature there, so the inner core is solid while the outer core, at lower pressure, is liquid.", ["pressure", "raises melting point", "outer core lower pressure"]]
  ],
  seismic: [
    ["Explain how S-wave observations show that Earth's outer core is liquid.", "S waves are transverse shear waves that cannot travel through liquids, which have no shear rigidity. No direct S waves arrive beyond about 104° from an earthquake, so a large central region must be liquid.", ["S waves transverse", "can't cross liquid", "no S beyond 104°"]],
    ["Why is there a P-wave shadow zone between about 104° and 140°?", "P waves do cross the core, but they slow down sharply on entering it and are refracted strongly, so they emerge beyond 140°, leaving a zone between 104° and 140° with no direct P waves.", ["slow in core", "refracted", "emerge beyond 140°"]]
  ],
  sunlayers: [
    ["Describe how energy gets from the Sun's core to its surface.", "Fusion in the core releases energy. In the radiative zone it is carried by photons that are absorbed and re-emitted in random directions, taking about 100 000 years. In the outer 30 % the gas is opaque, so convection carries the energy, seen at the surface as granulation.", ["fusion in core", "radiative zone photons random walk", "convection outer 30 %", "granulation"]],
    ["Why is the corona puzzling?", "At 1–3 million K it is far hotter than the 5800 K photosphere below it, so it cannot be heated by radiation from below; energy must be carried up by the magnetic field and released by waves or nanoflares.", ["hotter than photosphere", "not by radiation", "magnetic energy", "waves or nanoflares"]]
  ],
  parker: [
    ["Explain why the interplanetary magnetic field forms a spiral.", "The solar wind is a good conductor, so the Sun's field is frozen into it and carried radially outwards. The field lines stay anchored to the rotating Sun, so successive parcels leave from different directions and the field winds into an Archimedean spiral.", ["frozen-in", "radial flow", "Sun rotates", "spiral"]],
    ["Calculate the spiral angle at 1 AU for a 400 km/s wind.", "tan ψ = Ωr/v = 2.9×10⁻⁶ × 1.5×10¹¹ / 4×10⁵ ≈ 1.1, so ψ ≈ 47°.", ["Ωr/v", "≈ 1.1", "47°"]]
  ],
  sunspot: [
    ["Explain why sunspots look dark.", "Strong magnetic fields emerge through the photosphere at sunspots and suppress convection, so less heat reaches the surface. The spots are about 1500–2000 K cooler than their surroundings and emit less light per unit area, so they look dark by contrast.", ["magnetic field", "suppresses convection", "cooler", "dark by contrast"]],
    ["Use pressure balance to explain why a sunspot is cooler.", "Total pressure balances: P_spot + B²/2μ₀ = P_phot. The magnetic pressure means the gas pressure inside is lower, and with similar densities, P = nkT means the temperature inside is lower.", ["P_spot + B²/2μ₀ = P_phot", "lower gas pressure", "P = nkT"]]
  ],
  dipole: [
    ["What is unusual about Saturn's magnetic field?", "Saturn's magnetic axis is aligned with its spin axis to within a few hundredths of a degree, whereas dynamo theory says a perfectly axisymmetric field cannot be sustained (Cowling's theorem).", ["aligned with spin axis", "dynamo can't sustain symmetric field"]],
    ["How does a dipole field's strength vary?", "It falls as 1/r³ with distance, and at a given distance it is twice as strong at the magnetic poles as at the magnetic equator, B = B₀(R/r)³√(1 + 3sin²λ).", ["1/r³", "twice at poles", "formula"]]
  ],
  magnetosphere: [
    ["What sets the position of the magnetopause?", "Pressure balance: the magnetic pressure of the planet's compressed field equals the solar wind's dynamic pressure ρv². Because the dipole field falls as 1/r³, the standoff distance scales as the sixth root of B₀²/ρv².", ["pressure balance", "magnetic pressure", "dynamic pressure", "sixth root"]],
    ["Why does a bow shock form in front of a magnetosphere?", "The solar wind is supersonic, so information about the obstacle cannot travel upstream; the wind is slowed abruptly at a standing shock, becoming hotter and denser, before flowing round the magnetosphere.", ["supersonic", "can't travel upstream", "abrupt slowing", "heated"]]
  ],
  particle: [
    ["Explain magnetic mirroring.", "The magnetic moment ½mv⊥²/B is conserved. As a particle moves into stronger field towards a pole, v⊥ must increase. Its speed is constant because the magnetic force does no work, so v∥ falls to zero and the particle is reflected.", ["μ conserved", "v⊥ increases", "speed constant", "v∥ → 0 reflects"]],
    ["What is the loss cone and why does it matter?", "Particles with pitch angles smaller than the loss-cone angle would mirror below the top of the atmosphere, so they collide with atoms and are lost instead of bouncing. Particles scattered into the loss cone precipitate and cause aurorae.", ["small pitch angle", "mirror inside atmosphere", "lost", "aurorae"]]
  ]
});
Q({
  blackbody: [
    ["Explain how the colour of a star tells us its surface temperature.", "A star radiates roughly as a blackbody, whose spectrum peaks at λ_max = b/T. Hotter stars peak at shorter wavelengths, so they look blue-white; cooler stars peak in the red or infrared and look orange or red.", ["blackbody", "λ_max = b/T", "hotter peaks shorter, bluer", "cooler redder"]],
    ["Two stars have the same radius but one is twice as hot. Compare their luminosities.", "Luminosity is L = 4πR²σT⁴. With the same radius, doubling T multiplies L by 2⁴ = 16.", ["L = 4πR²σT⁴", "same R", "factor 16"]]
  ],
  parallax: [
    ["Explain how parallax is used to measure the distance to a nearby star.", "As the Earth orbits the Sun the star appears to shift against distant background stars. The parallax angle p is half the total shift, subtended by a 1 AU baseline, and the distance is d = 1/p with d in parsecs and p in arcseconds.", ["Earth's orbit as baseline", "shift against background stars", "p is half the shift", "d = 1/p"]],
    ["Why can parallax only be used for relatively nearby stars?", "The angle falls as 1/d, so distant stars have tiny parallaxes that become smaller than the measurement precision. Even from space (Gaia) the limit is a few microarcseconds, a few kpc for good accuracy.", ["p ∝ 1/d", "angles too small", "limited precision"]]
  ],
  resolve: [
    ["State the Rayleigh criterion and explain where it comes from.", "Diffraction at the circular aperture turns each star into an Airy pattern. Two stars are just resolved when the central peak of one falls on the first dark ring of the other, which happens at θ = 1.22λ/D.", ["diffraction at aperture", "Airy pattern", "peak on first minimum", "θ = 1.22λ/D"]],
    ["Why do radio telescopes need to be so large or combined into arrays?", "The resolution is about λ/D and radio wavelengths are about a million times longer than visible ones, so a radio dish must be enormous, or several dishes are combined as an interferometer where the baseline plays the role of D.", ["θ ≈ λ/D", "long wavelength", "interferometer baseline acts as D"]]
  ],
  bohr: [
    ["Explain why hydrogen produces a line spectrum rather than a continuous one.", "The electron can only occupy discrete energy levels E_n = −13.6 eV/n². A photon is emitted or absorbed only when the electron moves between levels, so it must have energy equal to the difference, which gives particular wavelengths only.", ["discrete energy levels", "transition between levels", "photon energy = difference", "particular wavelengths"]],
    ["Why are the Balmer lines strongest in A stars and weak in both cooler and hotter stars?", "Balmer absorption needs hydrogen atoms in the n = 2 level. In cool stars very few atoms are excited to n = 2 (Boltzmann factor), and in very hot stars most hydrogen is ionised (Saha). Around 10 000 K the balance gives the most atoms in n = 2.", ["needs atoms in n = 2", "cool: few excited", "hot: ionised", "peak around 10 000 K"]]
  ],
  rvwobble: [
    ["Explain how the radial-velocity method detects an exoplanet.", "The star and planet orbit their common centre of mass, so the star moves in a small orbit. Its velocity along our line of sight varies periodically, giving a Doppler shift of its spectral lines. The period gives the orbit and the amplitude gives the planet's minimum mass.", ["orbit centre of mass", "star wobbles", "Doppler shift periodically", "amplitude gives mass"]],
    ["Why does the radial-velocity method only give m sin i?", "Only the component of the star's motion along our line of sight produces a Doppler shift, and that is reduced by sin i for an orbit inclined at i. So a massive planet in a nearly face-on orbit looks the same as a lighter planet edge-on.", ["only line-of-sight motion", "reduced by sin i", "inclination unknown"]]
  ],
  transit: [
    ["What can be learned from the depth and timing of a transit?", "The fractional dip in brightness is (R_p/R⋆)², so it gives the planet's radius if the star's radius is known. The time between transits gives the orbital period, and so (with the star's mass) the orbital radius from Kepler's third law.", ["depth = (R_p/R⋆)²", "planet radius", "period from repeat", "orbit from Kepler"]],
    ["Why do only a small fraction of planets transit?", "The orbit must be aligned within about R⋆/a of edge-on for the planet to pass in front of the star, which for an Earth-like orbit is about 0.5 %.", ["needs edge-on alignment", "probability ≈ R⋆/a", "small for wide orbits"]]
  ],
  hrd: [
    ["Explain why giants lie above the main sequence on the HR diagram.", "At the same surface temperature, a star's luminosity depends on its surface area, L = 4πR²σT⁴. Giants are much larger than main-sequence stars of the same temperature, so they are far more luminous and sit higher on the diagram.", ["L = 4πR²σT⁴", "same temperature", "larger radius", "more luminous"]],
    ["Why is the main sequence a sequence of mass?", "All main-sequence stars are fusing hydrogen in their cores in a similar way; their position is set mainly by mass. More massive stars need hotter, denser cores to support themselves, fuse faster and are hotter and more luminous, L ∝ M^3.5.", ["core hydrogen fusion", "set by mass", "more massive hotter and brighter", "L ∝ M^3.5"]]
  ],
  ebinary: [
    ["Why are eclipsing binaries so useful for measuring stellar properties?", "Eclipses mean the orbit is nearly edge-on, so the inclination is known and radial velocities give true masses through Kepler's third law. The durations of the eclipses give the stars' radii, and the depths give their temperature ratio.", ["edge-on so inclination known", "true masses", "eclipse duration gives radii", "depths give temperatures"]],
    ["Explain why the two eclipses usually have different depths.", "In each eclipse the same area is hidden, but the deeper eclipse occurs when the hotter star is hidden, since it emits more light per unit area (σT⁴).", ["same area covered", "hotter star hidden gives deeper dip", "flux per area σT⁴"]]
  ],
  ppchain: [
    ["Explain why the first step of the pp chain is so slow.", "Two protons must get close enough to fuse despite the Coulomb barrier, which needs quantum tunnelling, and then one must turn into a neutron by the weak interaction while they are close. Both are improbable, so a proton in the Sun's core waits billions of years.", ["Coulomb barrier", "quantum tunnelling", "weak interaction", "very improbable"]],
    ["Where does the energy released in the pp chain come from?", "The helium-4 nucleus has about 0.7 % less mass than four protons because it is tightly bound. The mass difference is released as energy, E = Δmc², about 26.7 MeV per helium nucleus.", ["mass defect", "0.7 %", "E = Δmc²", "26.7 MeV"]]
  ],
  hydro: [
    ["State the condition for hydrostatic equilibrium and explain it.", "dP/dr = −Gm(r)ρ/r². For each thin shell, the outward force from the pressure difference across it balances the weight of the shell, so the pressure must decrease outwards.", ["dP/dr = −Gmρ/r²", "pressure difference across shell", "balances weight", "pressure falls outwards"]],
    ["Use hydrostatic equilibrium to estimate the Sun's central pressure.", "Replace dP/dr by −P_c/R and use m ≈ M and ρ ≈ M/R³: P_c ~ GM²/R⁴ ≈ 6.7×10⁻¹¹ × (2×10³⁰)² / (7×10⁸)⁴ ≈ 10¹⁵–10¹⁶ Pa.", ["dP/dr ≈ P_c/R", "ρ ~ M/R³", "P_c ~ GM²/R⁴", "~10¹⁵–10¹⁶ Pa"]]
  ],
  cluster: [
    ["Explain how the main-sequence turn-off gives the age of a star cluster.", "All the stars formed at about the same time. More massive stars burn their fuel faster and leave the main sequence first, so the most massive star still on the main sequence has a lifetime equal to the cluster's age, t ≈ 10 Gyr (M/M☉)^−2.5.", ["same age", "massive stars leave first", "turn-off mass", "lifetime = age"]],
    ["Why do massive stars have shorter lives even though they have more fuel?", "Fuel grows as M but luminosity grows as about M^3.5, so the lifetime t ∝ M/L ∝ M^−2.5 falls steeply with mass.", ["fuel ∝ M", "L ∝ M^3.5", "t ∝ M^−2.5"]]
  ],
  compact: [
    ["Why does a more massive white dwarf have a smaller radius?", "A white dwarf is held up by electron degeneracy pressure, which depends only on density. More mass means stronger gravity, so the star must shrink to a higher density to raise the pressure enough: R ∝ M^−1/3.", ["electron degeneracy pressure", "depends on density", "more gravity needs higher density", "R ∝ M^−1/3"]],
    ["Explain why there is a maximum mass for white dwarfs.", "As the mass increases the electrons are squeezed until they move close to the speed of light. Their pressure then rises only as ρ^4/3 instead of ρ^5/3, which can no longer keep up with gravity, so above about 1.4 M☉ (the Chandrasekhar mass) no stable white dwarf exists.", ["electrons become relativistic", "P ∝ ρ^4/3", "cannot balance gravity", "1.4 M☉"]]
  ],
  pulsar: [
    ["Explain why pulsars produce regular pulses.", "A rotating neutron star emits beams along its magnetic axis, which is tilted from the spin axis. As the star spins the beams sweep round like a lighthouse, and we see a pulse each time a beam crosses our line of sight.", ["rotating neutron star", "beams along magnetic axis", "tilted from spin axis", "lighthouse"]],
    ["How do pulsars show that they must be neutron stars?", "Periods as short as about 1 ms require a very compact object: anything larger than about 10–20 km would be torn apart at that spin rate, and the pulse period is too stable for anything but a rotating star.", ["very short periods", "needs high density", "would break up otherwise", "stable rotation"]]
  ],
  collapse: [
    ["Why does the iron core of a massive star collapse?", "Fusing iron releases no energy because iron has the highest binding energy per nucleon, so the core gets no new heat. Electrons are captured onto nuclei and iron is broken up by photons, removing pressure, so once the core exceeds about 1.4 M☉ it collapses.", ["iron fusion releases no energy", "electron capture", "photodisintegration", "loses pressure"]],
    ["Where does the energy of a core-collapse supernova come from, and where does most of it go?", "It comes from the gravitational energy released as the core collapses to a neutron star, about GM²/R ~ 3×10⁴⁶ J. About 99 % leaves as neutrinos, about 1 % drives the explosion and only about 0.01 % comes out as light.", ["gravitational binding energy", "~10⁴⁶ J", "99 % neutrinos", "1 % kinetic"]]
  ],
  gwmerger: [
    ["Explain why the gravitational-wave signal from merging black holes is a 'chirp'.", "The orbiting pair radiates gravitational waves and loses energy, so the orbit shrinks. A smaller orbit is faster, so the wave frequency (twice the orbital frequency) and the amplitude both rise until the merger.", ["waves carry away energy", "orbit shrinks", "orbits faster", "frequency and amplitude rise"]],
    ["Why are gravitational waves so hard to detect?", "Gravity is very weak, so even a violent event far away produces a strain of only about 10⁻²¹, changing a 4 km arm by about 10⁻¹⁸ m, which needs laser interferometers isolated from vibrations.", ["gravity weak", "strain ~10⁻²¹", "tiny length change", "interferometer"]]
  ],
  larmor: [
    ["Explain the shape of the radiation pattern from a slowly moving accelerated charge.", "The radiated field is proportional to the component of the acceleration perpendicular to the line of sight, so the power per solid angle goes as sin²θ. It is largest at right angles to the acceleration and zero along it, a doughnut.", ["perpendicular component of acceleration", "sin²θ", "zero along a", "maximum at 90°"]],
    ["How does the pattern change for a charge moving close to the speed of light?", "Relativistic aberration beams the radiation forward into a cone of half-angle about 1/γ along the direction of motion.", ["beamed forward", "cone angle 1/γ", "relativistic aberration"]]
  ],
  synch: [
    ["Explain why a single relativistic electron produces a broad synchrotron spectrum.", "The electron's radiation is beamed into a cone of angle about 1/γ, so we see a short flash once per gyration. The pulse is short (further compressed by the electron chasing its own radiation), and a short pulse contains a wide range of frequencies, up to about γ²ν_g.", ["beaming cone 1/γ", "short pulse each turn", "short pulse means broad spectrum", "ν_c ~ γ²ν_g"]],
    ["How is the spectral index of synchrotron emission related to the electron energy spectrum?", "For electrons with N(E) ∝ E^−p, each energy radiates mostly near its own critical frequency ν ∝ E², so the spectrum is a power law S ∝ ν^−α with α = (p − 1)/2.", ["N(E) ∝ E^−p", "ν ∝ E²", "α = (p−1)/2"]]
  ],
  invcompton: [
    ["Explain why inverse Compton scattering boosts a photon's energy by about γ².", "In the electron's rest frame the incoming photon is blueshifted by a factor of about γ. It scatters with little energy change (Thomson scattering), then transforming back to the observer's frame boosts it by another factor of about γ.", ["blueshift γ into electron frame", "Thomson scattering", "boost γ back", "γ² total"]],
    ["What does the ratio of inverse-Compton to synchrotron power depend on?", "Both processes have the same dependence on the electron's energy; the ratio is the energy density of the radiation field divided by the energy density of the magnetic field, U_rad/U_B.", ["same electron dependence", "U_rad/U_B"]]
  ],
  accretion: [
    ["Explain how mass transfer happens in a close binary.", "Each star has a Roche lobe, the region where its gravity dominates in the rotating frame. If a star expands to fill its lobe, gas flows through the inner Lagrange point L1 towards the companion.", ["Roche lobe", "star fills its lobe", "gas flows through L1"]],
    ["Why does accreted gas form a disc instead of falling straight onto the compact star?", "The gas has angular momentum from the orbital motion, so it cannot fall straight in. It settles into a ring that spreads into a disc; viscosity transfers angular momentum outwards so gas spirals inwards, heating up and radiating.", ["angular momentum", "cannot fall straight in", "viscosity moves angular momentum out", "gas heats and radiates"]]
  ],
  fermi: [
    ["Explain how particles gain energy at a shock front.", "Magnetic irregularities scatter fast particles back and forth across the shock. On each crossing the particle meets scattering centres moving towards it, so it gains energy, about (4/3)(U/c) per round trip.", ["scattered back and forth", "head-on with converging flows", "gain each crossing", "ΔE/E ~ U/c"]],
    ["Why does shock acceleration produce a power-law spectrum?", "On each cycle a particle gains a fixed fraction of its energy and has a fixed probability of escaping downstream. Repeated multiplication of energy with a constant escape probability gives N(E) ∝ E^−p, with p = 2 for a strong shock.", ["fixed fractional gain", "fixed escape probability", "gives a power law", "p = 2 strong shock"]]
  ],
  milkyway: [
    ["Describe the main components of the Milky Way.", "A thin disc of young stars, gas and dust with spiral arms; a central bulge and bar of older stars around a supermassive black hole, Sgr A*; and a spherical halo containing old globular clusters and most of the dark matter.", ["thin disc with arms", "bulge and bar", "central black hole", "halo with globulars and dark matter"]],
    ["How do we know the mass of the black hole at the centre of the Milky Way?", "Stars such as S2 orbit Sgr A* on small, fast orbits. Measuring their periods and semi-major axes and using Kepler's third law gives an enclosed mass of about 4 × 10⁶ M☉ in a region far too small to be anything but a black hole.", ["stars orbit Sgr A*", "Kepler's third law", "4 × 10⁶ M☉", "too compact"]]
  ],
  rotcurve: [
    ["Explain how flat rotation curves provide evidence for dark matter.", "For a circular orbit v² = GM(r)/r. If most mass were in the visible stars, v would fall as r^−1/2 outside the disc. Observed speeds stay constant, so M(r) ∝ r keeps growing beyond the visible matter: there must be unseen mass.", ["v² = GM/r", "Keplerian fall-off expected", "flat observed", "M ∝ r, unseen mass"]],
    ["How are rotation speeds measured beyond the visible disc?", "Neutral hydrogen gas extends far beyond the stars and emits the 21 cm line. Its Doppler shift at different positions gives the rotation speed.", ["21 cm hydrogen", "extends beyond stars", "Doppler shift"]]
  ],
  lensing: [
    ["Explain how gravitational lensing can produce an Einstein ring.", "Mass bends light, so light from a source directly behind a lens is deflected towards us equally from all sides. By symmetry the image is a ring of angular radius θ_E.", ["mass bends light", "source exactly behind", "symmetry", "ring of radius θ_E"]],
    ["Why is lensing a powerful way to measure dark matter?", "The bending depends only on the total mass of the lens, not on whether it shines, so the size of rings and arcs measures all the mass, including dark matter.", ["depends on total mass", "independent of light", "includes dark matter"]]
  ],
  agn: [
    ["Explain how the unified model accounts for Seyfert 1 and Seyfert 2 galaxies.", "Both contain an accreting supermassive black hole surrounded by a dusty torus. Viewed near the axis we see the disc and the fast broad-line clouds (Seyfert 1); viewed edge-on the torus hides them and only the narrow lines from further out are seen (Seyfert 2).", ["same object", "dusty torus", "pole-on: broad lines (type 1)", "edge-on: hidden (type 2)"]],
    ["What powers an active galactic nucleus?", "Accretion onto a supermassive black hole: gas spiralling in releases gravitational energy with efficiency η ~ 0.1, so a luminosity of 10³⁹ W needs only a few solar masses per year.", ["accretion", "supermassive black hole", "efficiency ~10 %", "a few M☉ per year"]]
  ],
  superluminal: [
    ["Explain how a jet can appear to move faster than light.", "A blob moving at nearly c almost towards us emits light from points progressively closer to us, so later light has less far to travel. The interval between our observations is shortened by (1 − β cos θ), so the apparent sideways speed β sin θ/(1 − β cos θ) can exceed c.", ["moving close to c", "nearly towards us", "light-travel time shortened", "β_app formula"]],
    ["What is the largest apparent speed for a given β?", "Maximising β sin θ/(1 − β cos θ) gives cos θ = β and β_app = βγ, so very fast jets can appear many times faster than light.", ["cos θ = β", "β_app,max = βγ"]]
  ],
  hubble: [
    ["Explain why Hubble's law means there is no centre to the expansion.", "In a uniform expansion all distances scale by the same factor a(t), so from any galaxy every other galaxy recedes with speed proportional to distance. Every observer sees the same law, so no galaxy is special.", ["all distances scale with a", "v ∝ d from any galaxy", "same for every observer"]],
    ["What is cosmological redshift?", "Light is stretched as space expands while it travels, so its wavelength grows by the same factor as the scale factor: 1 + z = a(observed)/a(emitted).", ["wavelength stretched", "1 + z = ratio of scale factors"]]
  ],
  friedmann: [
    ["How do matter and dark energy affect the expansion of the Universe?", "Matter's gravity slows the expansion, and its density falls as a⁻³. Dark energy has a constant density, so it eventually dominates and makes the expansion accelerate.", ["matter decelerates", "ρ_m ∝ a⁻³", "Λ constant density", "acceleration"]],
    ["What is the critical density?", "The density that makes the Universe spatially flat, ρ_c = 3H²/8πG, about 9 × 10⁻²⁷ kg m⁻³ today (about five hydrogen atoms per cubic metre).", ["flat universe", "3H²/8πG", "~10⁻²⁶ kg m⁻³"]]
  ],
  cmb: [
    ["Explain the origin of the cosmic microwave background.", "The early Universe was a hot plasma in which photons scattered off free electrons. At about 3000 K (380 000 years) electrons combined with nuclei, the Universe became transparent, and the photons travelled freely. Expansion has since stretched them by about 1100 to a 2.725 K blackbody.", ["hot plasma", "recombination at ~3000 K", "Universe became transparent", "redshifted to 2.7 K"]],
    ["Why is the CMB such strong evidence for the Big Bang?", "It is an almost perfect blackbody coming uniformly from every direction, as expected if the whole Universe was once hot and dense and in thermal equilibrium. Steady-state models cannot explain it.", ["perfect blackbody", "isotropic", "hot dense past", "thermal equilibrium"]]
  ]
});
