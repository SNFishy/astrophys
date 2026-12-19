"""Hub pages (Home, Chapters, Trainers, Look Up, 3D Models, Explore, Progress) and the shared tool pages,
laid out exactly as OrgChem's: site bar, crumbs, subnav, title, lede, about, scripts, page foot."""
from pagekit import fm, site, dv, back, subnav, lede, about, pagefoot, cards, join
from registry import TRAINERS, GROUPS

SUB = {
    "Trainers": [("Trainers", "Overview"), ("Spaced Review", "Spaced Review"), ("Mock Exams", "Mock Exams"), ("Build the Derivation", "Build the Derivation"), ("Redo Mistakes", "Redo Mistakes"),
                 ("Daily 10", "Daily 10"), ("Question Bank", "Questions"), ("Chapter Questions", "Chapter Qs"), ("Numeric Drill", "Numeric Drill"), ("Flashcard Flip", "Flip")],
    "Exam Prep": [("Exam Prep", "Overview"), ("Past Papers", "Past Papers"), ("Mini Papers", "Mini Papers"), ("Revision Planner", "Planner"), ("Spec Checklist", "Spec"), ("Mistake Log", "Mistake Log")],
    "Progress": [("Progress", "Overview"), ("All-Time Stats", "All Time"), ("Progress Report", "This Week"), ("Quests and Records", "Quests"), ("Badges", "Badges"), ("Weak Spots", "Weak Spots")],
    "Look Up": [("Look Up", "Overview"), ("Spec Checklist", "Spec"), ("Physics Data Sheet", "Physics Data"), ("Astrophysics Data Sheet", "Astro Data"), ("Data Book", "Data Book"), ("All Equations", "Equations"), ("All Definitions", "Definitions")],
    "Explore": [("Explore", "Overview"), ("Orbit Lab", "Orbits"), ("Light Lab", "Light"), ("Star Lab", "Stars"), ("Stellar Death Lab", "Death"), ("High-Energy Lab", "High energy"), ("Galaxy Lab", "Galaxies"), ("Cosmology Lab", "Cosmology"), ("Chapter Mind Maps", "Mind Maps")],
    "Data Book": [("Data Book", "Overview"), ("Constants and Units", "Constants"), ("Stars and the Main Sequence", "Stars"), ("Planetary Data", "Planets"), ("Galaxies and Cosmology", "Galaxies"), ("Spectrum and Lines", "Spectrum")],
    "Chapters": [("Chapters", "Overview"), ("All Definitions", "Definitions"), ("All Equations", "Equations"), ("Derivation Index", "Derivations")],
}
HUB_LABEL = {"Trainers": "Trainers", "Exam Prep": "Exams", "Progress": "Progress", "Look Up": "Look Up", "Explore": "Explore", "Chapters": "Chapters"}


def tool_page(title, hub, lede_txt, scripts, about_txt=None, extra_css=("oc-tool",), tags=("oc/study-tools",), sub=None, body_after=""):
    sub_items = SUB.get(sub or hub)
    label_for = dict(sub_items).get(title) if sub_items else None
    return join(
        fm(["oc-wide"] + list(extra_css) + ["oc-site"], list(tags)),
        site(hub),
        back([["00 Home", "⌂ Home"], [hub, HUB_LABEL.get(hub, hub)], [None, title]]),
        subnav(sub_items, label_for or "") if sub_items else "",
        f"# {title}",
        lede(lede_txt),
        about(about_txt) if about_txt else "",
        *scripts,
        body_after,
        pagefoot([(hub, f"← Back to {HUB_LABEL.get(hub, hub)}"), ("00 Home", "⌂ Home")]))


def hub_page(name, lede_txt, blocks, css=("oc-hub",)):
    sub_items = SUB.get(name)
    return join(
        fm(["oc-wide", "oc-site"] + list(css), ["oc/hub"]),
        site(name),
        back([["00 Home", "⌂ Home"], [None, name]]),
        subnav(sub_items, "Overview") if sub_items else "",
        f"# {name}",
        lede(lede_txt),
        *blocks,
        pagefoot([("00 Home", "⌂ Home")]))


def trainer_cards(group):
    return cards([[t[1], t[2], t[3]] for t in TRAINERS if t[4] == group])


def pages(S):
    """S: stats dict. Returns {path: markdown}."""
    out = {}
    nch = S["chapters"]
    out["00 Home.md"] = join(
        fm(["oc-dash", "oc-site", "oc-home"], ["oc/home"]),
        site(None),
        dv("decks", raw="{silent: true}"), dv("zhome", {"parts": S["parts"]}),
        "## Exam countdown and weak spots\n" + dv("countdown"),
        "## Object of the day\n" + dv("astro3d", raw="{potd: true}"),
        "## Everything in AstroPhys\n" + cards([["Chapters", "📚", f"{nch} chapters"], ["Trainers", "🎯", f"{len(TRAINERS)} trainers + question banks"], ["Look Up", "🔎", "Data sheets, Data Book, spec"],
                                ["3D Models", "🧊", "Orbits, stars, black holes and galaxies in 3D"], ["Explore", "🔭", "Labs, scale models, mind maps"],
                                ["Exam Prep", "📝", f"{S['papers']} past papers, {S['minis']} mini papers"], ["Progress", "🏆", "Level, badges, quests"]]))
    out["Chapters.md"] = hub_page("Chapters", f"All {nch} chapters of AstroPhys, from scales and orbits to stars, high-energy processes, galaxies and cosmology. Open one to read its notes, work through its derivations and test yourself.", [
        dv("chapters", {"parts": S["parts"]}),
        "## Across all chapters\n" + cards([["All Definitions", "📖", f"{S['defs']:,} definitions"], ["All Equations", "🧮", f"{S['eqns']} equations"], ["Derivation Index", "✍️", f"{S['derivs']} derivations"],
                                           ["Data Book", "📒", "Stars, planets, galaxies, cosmology"]]),
        "## Data sheets\n" + cards([["Physics Data Sheet", "📋", "Constants, units, prefixes and formulae"], ["Astrophysics Data Sheet", "🌌", "Astrophysics constants and formulae"], ["Data Book", "📒", "Every table of numbers"]])])
    out["Trainers.md"] = hub_page("Trainers", f"{len(TRAINERS)} trainers, ten for each way of revising, plus the question banks. Written answers are typed and auto-marked: you can always change the mark or mark it yourself.", [
        dv("zbig", {"items": [["Spaced Review", "cards", "Flashcards", f"{S['cards']:,} cards with spaced review"], ["Question Bank", "target", "Question bank", f"{S['qbank']:,} exam-style questions, auto-marked"],
                              ["Numeric Drill", "calc", "Calculations", f"{S['tr_counts'].get('t-numeric', 0):,} calculations, every chapter"], ["Past Papers", "paper", "Papers", f"{S['papers']} papers, {S['minis']} mini papers"]]}),
        "## More ways in\n" + cards([["Spaced Review", "🔁", "Equations, definitions and misses, spaced"], ["Mock Exams", "⏱️", "Timed, auto-marked, grade estimate"],
                              ["Build the Derivation", "✍️", "Put each derivation in order"], ["Redo Mistakes", "♻️", "Everything you got wrong, spaced out"]]),
        *[f"## {g}\n> [!lede]\n> {d}\n\n" + trainer_cards(g) for g, d in GROUPS]])
    out["Look Up.md"] = hub_page("Look Up", "Reference pages for when you need a value, an equation or a definition quickly.", [
        cards([["Spec Checklist", "✅", "Course spec + notes, red/yellow/green"], ["Physics Data Sheet", "📋", "Constants, units, prefixes, formulae"], ["Astrophysics Data Sheet", "🌌", "Astro constants and formulae"],
               ["Data Book", "📒", "Stars, planets, galaxies, cosmology, lines"], ["All Equations", "🧮", "Every equation, searchable"], ["All Definitions", "📖", "Every definition, searchable"],
               ["Derivation Index", "✍️", "Every derivation by chapter"], ["Command Words", "🗝️", "What each exam word asks"], ["Search", "🔎", "Search the whole site"]])])
    out["3D Models.md"] = join(
        fm(["oc-wide", "oc-site", "oc-tool"], ["oc/3d"]), site("3D Models"), back([["00 Home", "⌂ Home"], [None, "3D Models"]]),
        "# 3D Models",
        lede("Turn orbits, black holes, stars, pulsars, accretion discs, galaxies and the expanding Universe in 3D. Drag to rotate, scroll to zoom, and use the controls to play, slow down or step through. Every model has notes on what to notice and questions to explain it back."),
        dv("astro3d", {}), pagefoot([("00 Home", "⌂ Home")]))
    out["Explore.md"] = hub_page("Explore", "Things to play with, look at and wonder about. Every page links back to the chapter where the physics is taught.", [
        dv("astro3d", raw="{potd: true, h: 220}"),
        "## Labs\n" + cards([["Orbit Lab", "🌀", "Kepler's laws, energy, Lagrange points"], ["Light Lab", "🌈", "Blackbodies, parallax, resolution, spectra"], ["Star Lab", "⭐", "HR diagram, binaries, fusion, cluster ages"],
                             ["Stellar Death Lab", "💥", "White dwarfs, pulsars, core collapse"], ["High-Energy Lab", "⚡", "Synchrotron, Compton, accretion, shocks"], ["Galaxy Lab", "🌌", "Rotation curves, lensing, AGN"], ["Cosmology Lab", "🎆", "Expansion, Friedmann, the CMB"]]),
        "## Big picture\n" + cards([["Data Book", "📒", "Every table of numbers"], ["Chapter Mind Maps", "🕸️", "Each chapter on one page"]]),
        "## Your space\n" + cards([["Study Ambience", "🌙", "Calm full-screen focus mode"], ["Look and Feel", "🎨", "Accent colour, text size, width"]])],
        css=("oc-hub", "oc-explore"))
    out["Progress.md"] = hub_page("Progress", "Your level, quests, badges and the numbers behind them.", [
        dv("syncnote"), dv("decks", raw="{silent: true}"), dv("game", raw="{silent: true}"), dv("zenprog", S["zenprog"]),
        "## Level and quests\n" + dv("game", raw='{panel: "overview"}'),
        "## Revision tools\n" + dv("revstats"), dv("xmark", raw="{summary: true}"),
        cards([["All-Time Stats", "📈", "Everything, all time"], ["Quests and Records", "🗺️", "Quests and bests"], ["Badges", "🏅", "Bronze to diamond"], ["Weak Spots", "🔥", "Where marks are lost"],
               ["Progress Report", "📊", "This week vs last"], ["Focus Timer", "⏱️", "Timed sessions"]])])

    T = "08 Study Tools/"
    keys = dv("keys")
    out[T + "Question Bank.md"] = tool_page("Question Bank", "Trainers", f"{S['qbank']} exam-style questions across all {nch} chapters · multiple choice, short answer, explain and calculations",
                                            [dv("qbank"), keys], "Filter by chapter, type and level, type your answer and press Mark my answer: written answers are auto-marked against the mark scheme, and you can change the mark or mark it yourself. Your marks feed [[Weak Spots]] and the [[Progress Report]]. Questions you drop marks on come back sooner.")
    out[T + "Chapter Questions.md"] = tool_page("Chapter Questions", "Trainers", f"{S['chq']:,} practice questions from every chapter, auto-marked", [dv("chq")],
                                                "Every chapter's Practice Questions in one place: written questions and calculations with worked answers. Pick a chapter, type an answer and it is marked against the mark scheme.")
    out[T + "Daily 10.md"] = tool_page("Daily 10", "Trainers", "Ten mixed questions a day from every trainer, weighted to your weak chapters", [dv("daily"), keys],
                                       "The same ten all day, so you can stop and come back. Wrong answers go into your [[Trainer Mistakes Deck]]. Finishing it every day builds your streak and Daily 10 badges.")
    out[T + "Mock Exams.md"] = tool_page("Mock Exams", "Trainers", "Pick chapters and a length, sit it against the clock, then it is auto-marked with a grade estimate", [dv("mock"), keys],
                                         "Built from the Question Bank. Every mark can be changed or self-marked. Leaving the page keeps your place.")
    out[T + "Redo Mistakes.md"] = tool_page("Redo Mistakes", "Trainers", "Every question you got wrong in the trainers, banks, chapter questions and papers", [dv("redo"), keys],
                                            "A mistake comes back the day after you made it. Get it right and it comes back 3 days later; get it right again and it is cleared.")
    out[T + "Spaced Review.md"] = tool_page("Spaced Review", "Trainers", "Equations, definitions and every question you missed, on one spaced schedule", [dv("srs"), keys],
                                            "Say the answer, check it, then rate how well you knew it. Good answers come back later and weak ones sooner.")
    out[T + "Glossary Quiz.md"] = tool_page("Glossary Quiz", "Trainers", f"{S['defs']:,} definitions from all {nch} chapters · read the definition, type the term", [dv("glossary"), keys],
                                            "Spelling slips and British/US spellings (centre/center) still count. Close answers get half credit. Switch to *multiple choice* for a quicker round. Terms you miss come back more often.")
    out[T + "Mini Papers.md"] = tool_page("Mini Papers", "Exam Prep", f"{S['minis']} mini papers: 30 minutes, 30 marks, questions from across the whole course", [dv("mini")],
                                          "Pick a paper and start the clock. When you finish, each answer is auto-marked against the mark scheme: tick or untick any mark point to change it, or switch to self-marking and award the marks yourself.", tags=("oc/study-tools",))
    out[T + "Revision Planner.md"] = tool_page("Revision Planner", "Exam Prep", "A day-by-day plan to your exam date", [dv("planner")])
    out[T + "Spec Checklist.md"] = tool_page("Spec Checklist", "Exam Prep", f"Two checklists: the **Course spec** ({S['spec']} learning outcomes for AstroPhys) and the **Notes spec** (every section of the notes, with its key points)", [dv("spec")],
                                             "Rate each line *Not yet*, *Shaky* or *Got it*. Open a block to see its points, use *read* to jump to that section of the notes, and *practise* to open the Question Bank on that chapter. Your ratings are saved separately for each tab.")
    out[T + "All-Time Stats.md"] = tool_page("All-Time Stats", "Progress", "Everything you have done, all time", [dv("decks", raw="{silent: true}"), dv("game", raw="{silent: true}"), dv("zenprog", dict(S["zenprog"], range="All time", lite=True)), dv("alltime")])
    out[T + "Progress Report.md"] = tool_page("Progress Report", "Progress", "This week against last week", [dv("decks", {"silent": True}), dv("game", raw="{silent: true}"), dv("zenprog", dict(S["zenprog"], range="Week", lite=True)), dv("progress")])
    out[T + "Quests and Records.md"] = tool_page("Quests and Records", "Progress", "Weekly quests, personal bests and records", [dv("decks", raw="{silent: true}"), dv("game", raw="{silent: true}"), dv("zenprog", dict(S["zenprog"], lite=True)), dv("game", raw='{panel: "quests"}')])
    out[T + "Badges.md"] = tool_page("Badges", "Progress", "Bronze, silver, gold, platinum and diamond, then prestige", [dv("decks", {"silent": True}), dv("game", raw="{silent: true}"), dv("zenprog", dict(S["zenprog"], lite=True)), dv("badges")])
    out[T + "Weak Spots.md"] = tool_page("Weak Spots", "Progress", "Where you lose marks, from your papers, trainers, recall checks and mistake log", [dv("decks", {"silent": True}), dv("game", raw="{silent: true}"), dv("zenprog", dict(S["zenprog"], lite=True)),dv("heatmap")],
                                         "Red cells are your weakest areas, and grey cells have no data yet. Click a chapter to open it. The *Focus next* list at the top combines every measure.")
    out[T + "Focus Timer.md"] = tool_page("Focus Timer", "Progress", "Timed focus sessions that count towards your level", [dv("focus")])
    out[T + "Study Plan.md"] = tool_page("Study Plan", "Exam Prep", "What to do next, chapter by chapter", [dv("plan")])
    out[T + "Search.md"] = tool_page("Search", "Look Up", "Search chapters, definitions, equations, trainers and the Data Book", [dv("search")])
    out[T + "Study Tools.md"] = tool_page("Study Tools", "Trainers", "Every tool on one page", [cards([[t[1], t[2], t[3]] for t in TRAINERS])])
    E = "06 Exam Prep/"
    out[E + "Exam Prep.md"] = join(
        fm(["oc-wide", "oc-site"], ["oc/exam-prep"]), site("Exam Prep"), back([["00 Home", "⌂ Home"], [None, "Exam Prep"]]), subnav(SUB["Exam Prep"], "Overview"),
        "# Exam Prep", lede(f"{S['papers']} past papers with mark schemes: one for each chapter and {S['papers'] - nch} full-course papers"),
        about("Type your answers straight into any paper: each part is auto-marked against the mark scheme, you can change any mark, and the total fills itself in. Press Save to log it here (or tick the next Redo box and type your score by hand). Then log what you dropped in the [[Mistake Log]]: it rebuilds the [[Missed Topics Deck]] automatically."),
        cards([["Past Papers", "📄", f"{S['papers']} papers + mark schemes"], ["Mini Papers", "⏱️", f"{S['minis']} papers, 30 min, 30 marks"], ["Mock Exams", "🕐", "Pick chapters + length, grade estimate"],
               ["Revision Planner", "🗓️", "Daily plan to a goal date"], ["Spec Checklist", "✅", "Course spec + notes"], ["Astrophysics Data Sheet", "🌌", "Use it in every paper"]]),
        dv("decks", raw="{silent: true}"), dv("xmark", raw="{summary: true}"), dv("exam-prep", {"papers": "all"}),
        "## Decks\n- [[Missed Topics Deck]] – from your mistakes\n- [[Weekly Interleaved Deck]] – a new mix of chapters every week\n- [[Trainer Mistakes Deck]] – from the trainers",
        pagefoot([("00 Home", "⌂ Home")]))
    out[E + "Past Papers.md"] = tool_page("Past Papers", "Exam Prep", f"{S['papers']} papers written for this course, each with a full mark scheme", [S["paper_list"]],
                                          "Chapter papers (CH01–CH24) test one chapter each. Full papers (PP01 onwards) are like the real exam: Section A multiple choice and Section B structured questions across the whole course. Each paper is timed and auto-marked; you can change any mark.", extra_css=(), tags=("oc/exam-prep",))
    out[E + "Mistake Log.md"] = tool_page("Mistake Log", "Exam Prep", "After marking a paper, add one line per dropped mark. Each mistake becomes a flashcard in the [[Missed Topics Deck]], together with related cards from that chapter.", [dv("mistakes")], extra_css=(), tags=("oc/exam-prep",))
    out[E + "Missed Topics Deck.md"] = tool_page("Missed Topics Deck", "Exam Prep", "Flashcards built from your Mistake Log", [dv("decks", {"make": "missed"})], extra_css=(), tags=("oc/exam-prep",))
    out[E + "Weekly Interleaved Deck.md"] = tool_page("Weekly Interleaved Deck", "Exam Prep", "A new mix of chapters every week", [dv("decks", {"make": "interleaved"})], extra_css=(), tags=("oc/exam-prep",))
    out[E + "Trainer Mistakes Deck.md"] = tool_page("Trainer Mistakes Deck", "Exam Prep", "Flashcards from everything you got wrong in the trainers", [dv("decks", raw='{make: "trainer"}')], extra_css=(), tags=("oc/exam-prep",))
    X = "09 Explore/"
    ex = dict(extra_css=("oc-tool", "oc-explore"), tags=("oc/explore",))
    out[X + "Chapter Mind Maps.md"] = tool_page("Chapter Mind Maps", "Explore", "Each chapter as a mind map built from its Simple Notes, with links to the chapters it connects to.", [dv("mindmap")], **ex)
    out[X + "Study Ambience.md"] = tool_page("Study Ambience", "Explore", "A calm full-screen focus mode with a slowly turning Solar System", [dv("ambience")], **ex)
    out[X + "Look and Feel.md"] = tool_page("Look and Feel", "Explore", "Accent colour, text size and page width", [dv("looks")], **ex)
    for title, mode, lede_txt, ch in [("Orbit Lab", "orbit", "Kepler's laws, orbit shapes and energy, transfer orbits, Lagrange points and the Hill sphere. Change the numbers and watch the physics.", 3),
                                      ("Light Lab", "light", "Blackbody spectra, parallax, the diffraction limit of a telescope and the hydrogen spectrum, each with live numbers.", 5),
                                      ("Star Lab", "stars", "The HR diagram, eclipsing binaries, the proton–proton chain, hydrostatic equilibrium and cluster ages from the turn-off.", 11),
                                      ("Stellar Death Lab", "death", "White-dwarf sizes and the Chandrasekhar limit, the pulsar lighthouse and the collapse of a massive star's core.", 14),
                                      ("High-Energy Lab", "hea", "Radiation from accelerated charges, synchrotron beaming, inverse Compton scattering, Roche lobes and accretion discs, and shock acceleration.", 17),
                                      ("Galaxy Lab", "gal", "The Milky Way, rotation curves and dark matter, gravitational lensing, the unified model of AGN and superluminal motion.", 22),
                                      ("Cosmology Lab", "cosmo", "Hubble expansion seen from any galaxy, the scale factor for different universes, and the cosmic microwave background.", 24)]:
        out[X + title + ".md"] = tool_page(title, "Explore", lede_txt, [dv("astro3d", {"mode": mode, "lab": True})], f"Taught in [[{ch:02d} Source Notes|chapter {ch}]].", **ex)
    # trainer pages
    TR = T + "Trainers/"
    for k, page, icon, desc, grp, script in TRAINERS:
        if script != "trainer":
            continue
        n = S["tr_counts"].get(k, 0)
        out[TR + page + ".md"] = tool_page(page, "Trainers", f"{desc} · {n:,} in the pool · {grp}", [dv("trainer", {"id": k}), keys], S["tr_about"].get(k, ""))
    return out
