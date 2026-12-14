"""The 40 trainers: 10 for each way of revising. k = activity kind logged to _Data/activity.json."""

GROUPS = [
    ("Recall", "Get facts, definitions, equations and data to come back instantly."),
    ("Understanding", "Explain, connect, sort and sequence the ideas."),
    ("Calculation", "Use the equations with real numbers, units and orders of magnitude."),
    ("Exam Practice", "Exam-style questions, papers and mark schemes."),
]

# (k, page, icon, short description, group, script)
# script: "trainer" = the generic engine with _Data/tr/<k>.json; anything else is an existing OrgChem tool page.
TRAINERS = [
    # ---- Recall
    ("t-flip", "Flashcard Flip", "🃏", "Every card, think then flip", "Recall", "trainer"),
    ("glossary", "Glossary Quiz", "🔤", "Definition → term, typed", "Recall", "glossary"),
    ("t-define", "Define It", "📖", "Term → write the definition", "Recall", "trainer"),
    ("t-eqrecall", "Equation Recall", "🧮", "Name → pick the equation", "Recall", "trainer"),
    ("t-symbols", "Symbols and Units", "🔣", "What each symbol means", "Recall", "trainer"),
    ("t-constants", "Constants and Data", "📋", "Values off the data sheet", "Recall", "trainer"),
    ("t-bodies", "Object Facts", "✨", "Stars, galaxies, lines and bands", "Recall", "trainer"),
    ("t-cloze", "Fill the Gap", "✏️", "Type the missing word", "Recall", "trainer"),
    ("t-tf", "True or False", "⚖️", "Quick-fire statements", "Recall", "trainer"),
    ("t-speed", "Speed Round", "⚡", "As many as you can in 60 s", "Recall", "trainer"),
    # ---- Understanding
    ("t-why", "Explain Why", "🧠", "Written explanations, auto-marked", "Understanding", "trainer"),
    ("t-concept", "Concept Check", "💡", "Multiple choice on the ideas", "Understanding", "trainer"),
    ("t-oddone", "Odd One Out", "🧩", "Which doesn't belong, and why", "Understanding", "trainer"),
    ("t-classify", "Sort It", "🗂️", "Put each item in its group", "Understanding", "trainer"),
    ("t-order", "Put It in Order", "🔢", "Processes and sequences", "Understanding", "trainer"),
    ("t-cause", "Cause and Effect", "🔗", "What does this lead to?", "Understanding", "trainer"),
    ("t-mistake", "Spot the Mistake", "🔍", "Fix the wrong statement", "Understanding", "trainer"),
    ("t-higher", "Higher or Lower", "📊", "Compare stars and galaxies", "Understanding", "trainer"),
    ("t-derive", "Build the Derivation", "✍️", "Put each derivation's steps in order", "Understanding", "trainer"),
    ("t-teach", "Teach It Back", "🗣️", "Explain a chapter in your own words", "Understanding", "trainer"),
    # ---- Calculation
    ("t-numeric", "Numeric Drill", "🔢", "Every calculation, all chapters", "Calculation", "trainer"),
    ("t-kepler", "Orbits and Masses", "🌀", "Kepler, binaries, exoplanets", "Calculation", "trainer"),
    ("t-gravity", "Gravity and Black Holes", "🕳️", "Escape, tides, R_S, Eddington", "Calculation", "trainer"),
    ("t-tides", "Galaxies and Cosmology", "🌌", "Rotation curves, Hubble, early Universe", "Calculation", "trainer"),
    ("t-radiation", "Light and Spectra", "🌈", "Photons, blackbodies, telescopes", "Calculation", "trainer"),
    ("t-interior", "Inside Stars", "☀️", "Timescales, fusion, degeneracy, pulsars", "Calculation", "trainer"),
    ("t-plasma", "High-Energy Processes", "⚡", "Synchrotron, Compton, accretion", "Calculation", "trainer"),
    ("t-units", "Units and Distances", "📏", "AU, pc, ly and magnitudes", "Calculation", "trainer"),
    ("t-rearrange", "Rearrange It", "🔀", "Make the variable the subject", "Calculation", "trainer"),
    ("t-scaling", "Scaling Laws", "📈", "If this doubles, what happens?", "Calculation", "trainer"),
    # ---- Exam practice
    ("qbank", "Question Bank", "❓", "Exam questions, typed + auto-marked", "Exam Practice", "qbank"),
    ("chq", "Chapter Questions", "📝", "Every chapter's practice questions", "Exam Practice", "chq"),
    ("daily", "Daily 10", "🌟", "10 mixed questions a day", "Exam Practice", "daily"),
    ("mini", "Mini Papers", "⏱️", "50 papers, 30 marks in 30 min", "Exam Practice", "mini"),
    ("mock", "Mock Exams", "🕐", "Timed, auto-marked, grade estimate", "Exam Practice", "mock"),
    ("paper", "Past Papers", "📄", "40 papers with mark schemes", "Exam Practice", "papers"),
    ("srs", "Spaced Review", "🔁", "Equations, definitions and misses, spaced", "Exam Practice", "srs"),
    ("redo", "Redo Mistakes", "♻️", "Everything you got wrong", "Exam Practice", "redo"),
    ("t-command", "Command Words", "🗝️", "What each exam word asks for", "Exam Practice", "trainer"),
    ("t-examiner", "Mark It Yourself", "🖊️", "Be the examiner: mark an answer", "Exam Practice", "trainer"),
]

assert len(TRAINERS) == 40 and all(sum(1 for t in TRAINERS if t[4] == g) == 10 for g, _ in GROUPS)
