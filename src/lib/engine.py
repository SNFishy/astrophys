"""Copy OrgChem's _Scripts engine into the new vault and retarget the chemistry-specific parts."""
import os, re, shutil, json
from registry import TRAINERS

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(HERE, "engine-scripts")
NEW = os.path.join(HERE, "engine-new")

DROP = {"lib", "model3d", "m3lib", "mol3d", "molcard", "molindex", "mechanim", "mechindex", "mechpick", "mechwhy", "drills", "errors",
        "player", "predict", "stereo", "synth", "usynth", "uspec", "spectra", "spectro", "msfrag", "nmrtree", "ctests", "named", "reagents",
        "rxnmap", "ptable", "pka", "conj", "subsim", "energy", "chiral", "drugs", "polymers", "peri", "collect", "coins", "databook",
        "dbtable", "motd", "drawmech", "timeline"}


class Patch:
    def __init__(self, dst):
        self.dst = dst

    def rep(self, rel, old, new, count=1, regex=False):
        p = os.path.join(self.dst, rel)
        s = open(p, encoding="utf-8").read()
        if regex:
            s2, n = re.subn(old, new, s, count=0 if count == 0 else count, flags=re.S)
        else:
            n = s.count(old)
            s2 = s.replace(old, new) if count == 0 else s.replace(old, new, count)
        assert n >= 1, f"patch failed in {rel}: {old[:80]!r}"
        open(p, "w", encoding="utf-8").write(s2)


def tools_js(extra_first=()):
    rows = [list(x) for x in extra_first]
    for k, page, icon, desc, grp, script in TRAINERS:
        rows.append([k, icon, page])
    return json.dumps(rows, ensure_ascii=False)


def build(dst, counts):
    if os.path.exists(dst):
        shutil.rmtree(dst)
    os.makedirs(dst)
    for d in sorted(os.listdir(SRC)):
        if d in DROP:
            continue
        shutil.copytree(os.path.join(SRC, d), os.path.join(dst, d))
    for d in sorted(os.listdir(NEW)):
        if os.path.exists(os.path.join(dst, d)):
            shutil.rmtree(os.path.join(dst, d))
        shutil.copytree(os.path.join(NEW, d), os.path.join(dst, d))
    P = Patch(dst)
    tr_kinds = [t[0] for t in TRAINERS]

    # ---------- chapter steps: Mechanisms -> Derivations
    P.rep("chapters/view.js", 'const CP_COLS = ["Source", "Simple", "Mechs", "Cards", "Questions", "Paper"];', 'const CP_COLS = ["Source", "Simple", "Derivs", "Cards", "Questions", "Paper"];')
    P.rep("chapters/view.js", 'Mechs: "Mechanisms"', 'Derivs: "Derivations"')
    P.rep("home/view.js", 'Mechs: "Mechanisms"', 'Derivs: "Derivations"')
    P.rep("home/view.js", '"Mechs"', '"Derivs"', count=0)
    P.rep("home/view.js", "${ch.mechanisms} mechanisms", "${ch.mechanisms} derivations")
    P.rep("home/view.js", '[["Chapters", chs.length], ["Mechanisms", hs.mechs || 0], ["3D molecules", hs.mols || 0], ["Flashcards", st.total], ["Questions", qTot], ["Papers", papers.length], ["Data Book tables", `${tablesOk}/${tables}`],',
          '[["Chapters", chs.length], ["Derivations", hs.mechs || 0], ["3D models", hs.mols || 0], ["Flashcards", st.total], ["Questions", qTot], ["Papers", papers.length], ["Trainers", 40],')
    P.rep("home/view.js", "// Home dashboard for the Organic Chemistry vault.", "// Home dashboard for the AstroPhys vault.")
    P.rep("home/view.js", 'const c = "#f5c542";', 'const c = "#7c6cf0";')
    P.rep("readtrack/view.js", '["Mechs", "Mechanisms", "⚗️"]', '["Derivs", "Derivations", "✍️"]')
    P.rep("plan/view.js", '["Mechs", "Mechanisms", 2]', '["Derivs", "Derivations", 2]')
    P.rep("planner/view.js", '["Mechanisms", "Mechanisms", "🎯", 25]', '["Derivations", "Derivations", "✍️", 25]')
    # ---------- search: chapters, definitions, equations, trainers (no reagents/mechanisms/molecules)
    P.rep("search/view.js", 'rj("_Data/reagents.json", [])', 'Promise.resolve([])')
    P.rep("search/view.js", 'rj("_Data/mechanisms.json", [])', 'rj("_Data/equations.json", [])')
    P.rep("search/view.js", '["Mechanisms", "Mechanisms"]', '["Derivations", "Derivations"]')
    P.rep("search/view.js", 'for (const m of mech) add("Mechanisms", m.name, `Chapter ${m.chapter}${m.overall ? " · " + m.overall : ""}`, { link: `${m.page}#${m.name.replace(/[#^|\\[\\]]/g, " ")}` }, (m.reagents || []).join(" ") + " " + (m.type || []).join(" "));',
          'for (const m of mech) add("Equations", m.name, `Chapter ${m.chapter} · equation`, { link: `${m.page}#${m.name.replace(/[#^|\\[\\]]/g, " ")}` }, (m.where || "") + " " + (m.use || ""));')
    P.rep("search/view.js", 'p.startsWith("07 Molecules/") ? "Molecules" : p.startsWith("05 Data Book/") ? "Data Book" : p.startsWith("08 Study Tools/Spectra/") ? "Spectra" : p.startsWith("04 Mechanisms/") ? "Mechanisms" : "Pages"',
          'p.startsWith("05 Data Sheets/") ? "Data Sheets" : p.startsWith("07 Bodies/") ? "Bodies" : p.startsWith("08 Study Tools/Trainers/") ? "Trainers" : "Pages"')
    P.rep("search/view.js", 'const ORDER = ["Pages", "Chapters", "Reagents", "Molecules", "Mechanisms", "Definitions", "Data Book", "Spectra"];',
          'const ORDER = ["Pages", "Chapters", "Trainers", "Definitions", "Equations", "Bodies", "Data Sheets"];')
    P.rep("search/view.js", "// Site search: chapters, reagents, molecules, mechanisms, definitions, Data Book, tools.", "// Site search: chapters, definitions, equations, trainers, bodies, data sheets.")
    # ---------- reference: no molecule card overlay in this vault
    P.rep("reference/view.js", '  try { await dv.view("_Scripts/molcard"); } catch (e) {}   // card overlay styles\n', '')
    # ---------- progress tool lists
    P.rep("alltime/view.js", r"const AT_TOOLS = \[.*?\]\];", "const AT_TOOLS = " + tools_js([["cards", "🃏", "Flashcard reviews"], ["recall", "🧠", "Recall checks"]]) + ";", regex=True)
    P.rep("progress/view.js", r"const PR_TOOLS = \[.*?\]\];", "const PR_TOOLS = " + tools_js([["cards", "🃏", "Flashcards reviewed"], ["recall", "🧠", "Recall checks"]]) + ";", regex=True)
    P.rep("progress/view.js", '!sum("errors", wk0).n && !sum("drills", wk0).n ? "Do 15 minutes of mechanism drills or arrow-error spotting." : ""', '!sum("t-numeric", wk0).n ? "Do 15 minutes of the Numeric Drill." : ""')
    kinds = {t[0]: [t[1], t[1].lower()] for t in TRAINERS}
    P.rep("continue/view.js", r"const KIND = \{.*?\};", "const KIND = " + json.dumps(kinds, ensure_ascii=False) + ";", regex=True)
    # alltime Questions tab: drop the chemistry banks, add every trainer from the registry
    P.rep("alltime/view.js", r"    // Mechanism why\n.*?    // Exam papers \(A-level\)", "    // Exam papers (A-level)", regex=True)
    P.rep("alltime/view.js", '["papers.json", "📝", "Exam papers (A-level)", "Exam Prep", "100-mark papers, Redo 1–5"], ["unipapers.json", "🎓", "University papers", "University Papers", "university-style papers + model answers"]',
          '["papers.json", "📝", "Past papers", "Past Papers", "82 papers with mark schemes"]')
    P.rep("alltime/view.js", r"    // Mechanism drills\n.*?(    const tq = )", r"""    // every trainer (activity + per-question results)
    for (const tr of (V["trainers.json"] || [])) {
      if (["qbank", "chq", "mini", "paper", "mock"].includes(tr.k)) continue;
      const a = tool(tr.k), x = past.filter(e => e.k === tr.k), R = (V["tr-results.json"] || {})[tr.k] || {};
      B.push({ i: tr.i, t: tr.t, p: tr.p, d: tr.n ? `${tr.n.toLocaleString()} in the pool · ${tr.g}` : tr.d, tried: tr.n ? Object.keys(R).length : a.n, tot: tr.n || null, unit: "answered", acc: a.acc, n: a.n, last: last(x.map(e => e.t)) });
    }
\1""", regex=True)
    P.rep("alltime/view.js", '"papers.json", "unipapers.json", "drills.json", "predict.json", "synth.json", "stereo.json", "errors.json", "spectro.json", "tests.json", "glossary.json"]',
          '"papers.json", "glossary.json", "trainers.json", "tr-results.json"]')
    P.rep("alltime/view.js", "for synthesis and spectroscopy problems Got it = 100%, Partly = 50%; ", "for sorting and ordering trainers a partly right answer counts 50%; ")
    # ---------- game layer: titles, quests, badges, season
    P.rep("game/view.js", 'const GM_TITLES = [[0, "Apprentice"], [5, "Lab Technician"], [10, "Synthetic Chemist"], [15, "Mechanism Master"], [20, "Professor"], [30, "Nobel Laureate"]];',
          'const GM_TITLES = [[0, "Apprentice"], [5, "Stargazer"], [10, "Star Charter"], [15, "Astrophysicist"], [20, "Professor"], [30, "Astronomer Royal"]];')
    P.rep("game/view.js", r"const GM_PRESTIGE = new Set\(\[.*?\]\);", 'const GM_PRESTIGE = new Set(["time", "focus", "days", "qbank", "recallg", "underg", "calcg", "examg", "recall", "papers", "daily", "perfect", "quests", "srs", "derive", "mocks", "glossary", "cards"]);', regex=True)
    groups = {g: [t[0] for t in TRAINERS if t[4] == g] for g in ("Recall", "Understanding", "Calculation", "Exam Practice")}
    P.rep("game/view.js", r"const GM_QUESTS = \[.*?\]\];", """const GM_GROUPS = """ + json.dumps(groups) + """;
const GM_QUESTS = [
  ["qb30", "❓", "Answer 30 Question Bank questions", w => w.cnt("qbank"), 30], ["dy5", "🌟", "Finish 5 Daily 10s", w => w.daily, 5], ["nd30", "🔢", "Get 30 Numeric Drill answers right", w => w.ok("t-numeric"), 30],
  ["fo180", "⏱️", "Focus for 3 hours", w => w.focus, 180], ["pa1", "📝", "Sit a timed paper", w => w.cnt("paper"), 1], ["tf40", "⚖️", "Get 40 True or False right", w => w.ok("t-tf"), 40],
  ["wy10", "🧠", "Write 10 Explain Why answers", w => w.cnt("t-why"), 10], ["kp15", "🌀", "Solve 15 Orbits and Masses problems", w => w.ok("t-kepler"), 15], ["gl20", "🔤", "Get 20 glossary terms right", w => w.ok("glossary"), 20],
  ["or10", "🔢", "Put 10 sequences in order", w => w.ok("t-order"), 10], ["d5", "📆", "Study on 5 different days", w => w.days, 5], ["sp20", "✅", "Rate 20 spec points", w => w.spec, 20],
  ["dv8", "✍️", "Build 8 derivations", w => w.cnt("t-derive"), 8], ["rc15", "🧠", "Answer 15 recall checks", w => w.cnt("recall"), 15],
  ["sr30", "🔁", "Review 30 spaced-review cards", w => w.cnt("srs"), 30], ["mn2", "⏱️", "Mark 2 mini papers", w => w.cnt("mini"), 2], ["mk1", "⏱️", "Sit a mock exam", w => w.cnt("mock"), 1],
  ["rg50", "🃏", "Answer 50 recall-trainer questions", w => GM_GROUPS.Recall.reduce((s, k) => s + w.cnt(k), 0), 50], ["cg25", "🧮", "Get 25 calculations right", w => GM_GROUPS.Calculation.reduce((s, k) => s + w.ok(k), 0), 25]];""", regex=True)
    P.rep("game/view.js", r'    \["errors", "🔍", "Arrow errors judged right".*?\["cards", "🃏", "Flashcards learned"', """    ["recallg", "🃏", "Recall trainer answers", GM_GROUPS.Recall.reduce((s, k) => s + cnt(k), 0), [25, 100, 300, 700, 1500], "", "Skills"], ["underg", "💡", "Understanding answers right", GM_GROUPS.Understanding.reduce((s, k) => s + okc(k), 0), [10, 50, 150, 400, 800], "", "Skills"],
    ["calcg", "🧮", "Calculations right", GM_GROUPS.Calculation.reduce((s, k) => s + okc(k), 0), [10, 50, 150, 400, 800], "", "Skills"], ["examg", "📝", "Exam-practice answers", GM_GROUPS["Exam Practice"].reduce((s, k) => s + cnt(k), 0), [25, 100, 300, 600, 1000], "", "Skills"],
    ["glossary", "🔤", "Glossary terms known", vals(V["glossary-results"]).filter(r => r.last_s === 1).length, [25, 100, 200, 300, 400], "", "Skills"],
    ["derive", "✍️", "Derivations built", okc("t-derive"), [3, 10, 25, 50, 100], "", "Skills"], ["speed", "⚡", "Speed-round answers right", okc("t-speed"), [10, 50, 150, 300, 600], "", "Skills"],
    ["cards", "🃏", "Flashcards learned\"""", regex=True)
    P.rep("game/view.js", '["srs", "🔁", "Spaced reviews done", cnt("srs"), [25, 100, 300, 700, 1500], "", "Skills"], ["drawmech", "✍️", "Mechanism steps drawn", cnt("drawmech"), [10, 50, 150, 400, 800], "", "Skills"],',
          '["srs", "🔁", "Spaced reviews done", cnt("srs"), [25, 100, 300, 700, 1500], "", "Skills"],')
    P.rep("game/view.js", '["mastery", "👑", "Chapters at gold or better", CH.filter(c => c.met >= 3).length, [1, 5, 10, 20, 31], "", "Chapters"]', '["mastery", "👑", "Chapters at gold or better", CH.filter(c => c.met >= 3).length, [1, 6, 12, 18, 24], "", "Chapters"]')
    P.rep("game/view.js", '["teach", "🗣️", "Teach-backs written", Object.keys(V.teachback).length, [1, 5, 10, 20, 31], "", "Exams"]', '["teach", "🗣️", "Teach-backs written", Object.keys(V.teachback).length, [1, 6, 12, 18, 24], "", "Exams"]')
    P.rep("game/view.js", 'name: "Advent of Organic"', 'name: "Advent of Astro"')
    P.rep("game/view.js", '["synoptic", "🧬", "Synoptic", "Score a synoptic paper", paperEntries.some(x => /Synoptic/.test(x.p))]', '["synoptic", "🌌", "Full course", "Score a full past paper", paperEntries.some(x => /Past Papers\\//.test(x.p))]')
    # ---------- daily 10: question bank, glossary, true/false and concept checks
    P.rep("daily/view.js", '["qbank", "glossary", "stereo", "tests", "predict", "synth", "named"].map(n => rj(`_Data/${n}.json`, []))', '["qbank", "glossary", "tr/t-tf", "tr/t-concept", "tr/t-numeric", "synth", "named"].map(n => rj(`_Data/${n}.json`, []))')
    P.rep("daily/view.js", "  const plan = [[", """  const TF = (sx && sx.items) || [], CC = (ct && ct.items) || [];
  mk.tf = x => ({ src: "True or false", ch: x.c, prompt: `<b>True or false?</b><br>${rich(x.s)}`, opts: [{ t: "True" }, { t: "False" }], ans: x.t ? 0 : 1, explain: rich(x.ex || ""), mq: "True or false: " + x.s, ma: (x.t ? "True. " : "False. ") + (x.ex || "") });
  mk.cc = x => { const o = shuf(x.opts.map((t, i) => ({ t, ok: i === x.ans }))); return { src: "Concept check", ch: x.c, prompt: rich(x.q), opts: o.map(y => ({ t: rich(y.t) })), ans: o.findIndex(y => y.ok), explain: rich(x.ex || ""), mq: x.q, ma: x.opts[x.ans] }; };
  const plan0 = [[""")
    P.rep("daily/view.js", r"  const plan0 = \[\[.*?\]\]\];", """  const plan = [["qb", qb.filter(q => q.type === "mcq" && q.options), 4, q => q.chapter], ["gl", gl, 2, g => g.chapter], ["tf", TF, 2, x => x.c], ["cc", CC, 2, x => x.c]];""", regex=True)
    # ---------- spaced review: equations, definitions and misses
    P.rep("srs/view.js", 'const DECKS = { m: ["Mechanisms", "⚙️"], r: ["Reagents", "🧪"], x: ["Missed questions", "🔁"] };', 'const DECKS = { m: ["Equations", "🧮"], r: ["Definitions", "📖"], x: ["Missed questions", "🔁"] };')
    P.rep("srs/view.js", '[rj("_Data/mechanisms.json", []), rj("_Data/mechanim.json", []), rj("_Data/reagents.json", []),', '[rj("_Data/equations.json", []), Promise.resolve([]), rj("_Data/glossary.json", []),')
    P.rep("srs/view.js", 'for (const r of reag) out.push({ id: "r:" + r.id, deck: "r", ch: (r.chapters || [])[0] || null, r });', 'for (const r of reag) out.push({ id: "r:" + r.id, deck: "r", ch: r.chapter || null, r });')
    P.rep("srs/view.js", r"      if \(it\.deck === \"m\"\) \{\n        const m = it\.m;\n        return `<div class=\"srs-kind\">⚙️ Mechanism.*?Sketch it on paper, then check\.</div>`;\n      \}\n      if \(it\.deck === \"r\"\) \{\n        const r = it\.r;\n.*?</div>`;\n      \}",
          """      if (it.deck === "m") {
        const m = it.m;
        return `<div class="srs-kind">🧮 Equation · Chapter ${m.chapter}</div><div class="srs-q">${srsEsc(m.name)}</div><div class="srs-ask">Write the equation and say what each symbol means and its unit. Then check.</div>`;
      }
      if (it.deck === "r") {
        const r = it.r;
        return `<div class="srs-kind">📖 Definition · Chapter ${r.chapter}</div><div class="srs-q">${srsEsc(r.term)}</div><div class="srs-ask">Define it in one or two sentences, then check.</div>`;
      }""", regex=True)
    P.rep("srs/view.js", r"      if \(it\.deck === \"m\"\) \{\n        const m = it\.m, a = it\.a;.*?return h;\n      \}\n      if \(it\.deck === \"r\"\) \{\n        const r = it\.r;\n.*?\n      \}",
          """      if (it.deck === "m") {
        const m = it.m, K = s => { try { return window.katex ? katex.renderToString(s, { throwOnError: false, displayMode: true }) : srsEsc(s); } catch (e) { return srsEsc(s); } };
        return `<div class="srs-ov">${K(m.latex)}</div>${m.where ? `<div class="srs-sub">${srsEsc(m.where)}</div>` : ""}${m.use ? `<div class="srs-sub">${srsEsc(m.use)}</div>` : ""}<div class="ot-row"><a class="ot-link srs-open" data-l="${srsEsc(m.page + "#" + m.name)}">Open in ${srsEsc(m.page)} ›</a></div>`;
      }
      if (it.deck === "r") {
        const r = it.r;
        return `<div class="srs-sub">${srsEsc(r.def)}</div><div class="ot-row"><a class="ot-link srs-open" data-l="${srsEsc(r.link)}">Open in definitions ›</a></div>`;
      }""", regex=True)
    P.rep("srs/view.js", "// Spaced review beyond flashcards: mechanisms, reagents and every question you got wrong, on one SM-2 style schedule.", "// Spaced review beyond flashcards: equations, definitions and every question you got wrong, on one SM-2 style schedule.")
    P.rep("srs/view.js", '<a class="ot-link" data-l="Draw the Mechanism">Draw a mechanism ›</a>', '<a class="ot-link" data-l="Build the Derivation">Build a derivation ›</a>')
    # ---------- countdown and revision stats: Draw the Mechanism -> Build the Derivation
    derive_rd = 'rj("_Data/tr-results.json", {}).then(r => r["t-derive"] || {})'
    P.rep("countdown/view.js", 'rj("_Data/drawmech.json", {})', derive_rd)
    P.rep("countdown/view.js", '{ ok: dmToday >= 3, l: "Draw the Mechanism", t: `Draw 3 mechanism steps (${Math.min(3, dmToday)}/3)`, i: "✍️" }', '{ ok: dmToday >= 3, l: "Build the Derivation", t: `Build 3 derivations (${Math.min(3, dmToday)}/3)`, i: "✍️" }')
    P.rep("revstats/view.js", 'rj("_Data/drawmech.json", {})', derive_rd + '.then(o => { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = { best: v.last_s }; return r; })')
    P.rep("revstats/view.js", 'a.k === "drawmech"', 'a.k === "t-derive"')
    P.rep("revstats/view.js", '["srs", "drawmech", "mock"]', '["srs", "t-derive", "mock"]')
    nd = counts.get("derivs", 1)
    P.rep("revstats/view.js", '${tile("Draw the Mechanism", "✍️", "Draw the mechanism", `${dmv.length}<small> steps</small>`, `${dmv.filter(r => r.best >= 1).length} perfect${dacc != null ? ` · ${dacc}% average` : ""} · of 1,197 steps`, `<div class="rs-pb"><i style="width:${(100 * dmv.length / 1197).toFixed(1)}%"></i></div>`)}',
          '${tile("Build the Derivation", "✍️", "Build the derivation", `${dmv.length}<small> derivations</small>`, `${dmv.filter(r => r.best >= 1).length} perfect${dacc != null ? ` · ${dacc}% average` : ""} · of ' + str(nd) + '`, `<div class="rs-pb"><i style="width:${(100 * dmv.length / ' + str(nd) + ').toFixed(1)}%"></i></div>`)}')
    P.rep("revstats/view.js", "// Progress panel for the newer tools: exam countdown, spaced review, draw the mechanism, mock exams.", "// Progress panel for the newer tools: exam countdown, spaced review, build the derivation, mock exams.")
    # ---------- landing, exam prep, spec, chapter questions, mini papers
    P.rep("landing/view.js", "OCR A-level · Organic Chemistry", "AstroPhys · Introduction to Astrophysics")
    P.rep("exam-prep/view.js", r"const EP_MODULES = \[.*?\];", """const EP_MODULES = [
  { code: "G1", name: "Chapter papers · ch 1–12", short: "Ch 1–12", icon: "🔭", color: "#60a5fa", ch: [1, 12] },
  { code: "G2", name: "Chapter papers · ch 13–24", short: "Ch 13–24", icon: "🌌", color: "#34d399", ch: [13, 24] },
  { code: "SYN", name: "Full past papers", short: "Past papers", icon: "🌌", color: "#f5c542" },
];""", regex=True)
    P.rep("exam-prep/view.js", "// Exam prep trackers for the Organic Chemistry vault", "// Exam prep trackers for the AstroPhys vault")
    P.rep("spec/view.js", '[["ocr", "OCR spec", T.ocr.flatMap(itemsOf).length], ["book", "Book spec", T.book.flatMap(itemsOf).length]]', '[["ocr", "Course spec", T.ocr.flatMap(itemsOf).length], ["book", "Notes spec", T.book.flatMap(itemsOf).length]]')
    P.rep("spec/view.js", "Paraphrased from the OCR H432 specification. Check the exact wording against the official document.", "Learning outcomes written for this site from Winn, Norton and Longair.")
    P.rep("qflip/view.js", '["in", "In-text"], ["end", "End of chapter"]', '["in", "Written"], ["end", "Calculations"]')
    P.rep("qflip/view.js", 'q.k === "in" ? "in-text" : "end of chapter"', 'q.k === "in" ? "written" : "calculation"')
    P.rep("qflip/view.js", 'R.kind === "book" ? "Book answer" : "Worked solution (the book gives no answer)"', 'R.kind === "book" ? "Answer" : "Worked answer / mark scheme"')
    P.rep("mini/view.js", "30 marks from across all 31 chapters", "30 marks from across all 24 chapters")
    # ---------- mini papers: 50 fixed, written papers (Paper 1-50) instead of random draws
    P.rep("mini/view.js", '  const build = seed => { // ~6 one-mark MCQs first', '  const MPX = await rj("_Data/minipapers.json", []);\n  if (MPX.length) { var buildFixed = seed => (MPX[(seed - 1) % MPX.length] || MPX[0]).qs; }\n  const buildRand = seed => { // ~6 one-mark MCQs first')
    P.rep("mini/view.js", '    return out;\n  };\n', '    return out;\n  };\n  const build = seed => (typeof buildFixed === "function" ? buildFixed(seed) : buildRand(seed));\n')
    P.rep("mini/view.js", 'nb.onclick = () => { let s = 1; while (R[s]) s++; st = { seed: s, start: Date.now(), ans: {}, marks: {}, done: false }; save(); draw(); };',
          'nb.textContent = "▶ Start the next unsat paper";\n      nb.onclick = () => { let s = 1; while (R[s] && s < (MPX.length || 1e9)) s++; st = { seed: s, start: Date.now(), ans: {}, marks: {}, done: false }; save(); draw(); };\n'
          '      if (MPX.length) { const gr = lob.createDiv({ cls: "ot-panel mp-grid" }); gr.innerHTML = `<div class="ot-k">All ${MPX.length} mini-papers · ${Object.keys(R).filter(k => Number(k) <= MPX.length).length} sat</div><div class="mp-gb">${MPX.map((x, i) => { const r = R[i + 1]; return `<button data-s="${i + 1}" class="${r ? "is-sat" : ""}" title="${r ? r.got + "/" + r.of : "not sat yet"}"><b>${i + 1}</b>${r ? `<small>${Math.round(100 * r.got / r.of)}%</small>` : ""}</button>`; }).join("")}</div>`;\n'
          '        gr.querySelectorAll("button[data-s]").forEach(b => b.onclick = () => { st = { seed: Number(b.dataset.s), start: Date.now(), ans: {}, marks: {}, done: false }; save(); draw(); }); }')
    P.rep("mini/view.js", "Mixed mini-paper</b><span>", "50 mixed mini-papers</b><span>")
    with open(os.path.join(dst, "mini/view.css"), "a", encoding="utf-8") as f:
        f.write("\n.mp-grid { margin-top: 14px; } .mp-gb { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 8px; margin-top: 10px; }\n"
                ".mp-gb button { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 4px; border-radius: 10px; border: 1px solid var(--background-modifier-border); background: var(--background-secondary); cursor: pointer; }\n"
                ".mp-gb button b { font-size: 1.05em; } .mp-gb button small { font-size: .72em; color: var(--text-muted); } .mp-gb button.is-sat { border-color: var(--interactive-accent); background: color-mix(in srgb, var(--interactive-accent) 14%, transparent); }\n")
    # ---------- subtopics: Question Bank and Glossary Quiz can practise one section (12.3) as well as whole chapters
    P.rep("qbank/view.js", '  const sC = sel("ch", [["all", "All chapters"], ...chs.map(c => [String(c), `Ch ${c} · ${(Q.find(q => q.chapter === c) || {}).title || ""}`])], fC);',
          '  const SECS = await rj("_Data/sections.json", {});\n  const sC = sel("ch", [["all", "All chapters"], ...chs.flatMap(c => [[String(c), `Ch ${c} · ${(Q.find(q => q.chapter === c) || {}).title || ""}`], ...(SECS[c] || []).filter(([s]) => Q.some(q => q.sec === s)).map(([s, t]) => ["s" + s, `\u2003${s} ${t}`])])], fC);')
    P.rep("qbank/view.js", '(fC === "all" || String(q.chapter) === fC)', '(fC === "all" || String(q.chapter) === fC || (fC[0] === "s" && q.sec === fC.slice(1)))')
    P.rep("glossary/view.js", '  const card = root.createDiv({ cls: "ot-panel gl-card" });',
          '  const SECS = await rj("_Data/sections.json", {}); let gS = st.s || "";\n  const sSub = bar.createEl("select", { cls: "dropdown" }); sSub.setAttribute("aria-label", "Subtopic"); sSub.createEl("option", { text: "Any subtopic", value: "" });\n  for (const c of chs) { const og = sSub.createEl("optgroup"); og.label = `Chapter ${c}`; for (const [s, t] of (SECS[c] || [])) if (G.some(g => g.sec === s)) og.createEl("option", { text: `${s} ${t}`, value: s }); }\n  sSub.value = gS; if (sSub.value !== gS) gS = "";\n  sSub.onchange = () => { gS = sSub.value; if (gS) { c1 = c2 = Number(gS.split(".")[0]); sA.value = sB.value = String(c1); } keep(); next(); };\n  const card = root.createDiv({ cls: "ot-panel gl-card" });')
    P.rep("glossary/view.js", 'JSON.stringify({ m: mode, a: c1, b: c2 })', 'JSON.stringify({ m: mode, a: c1, b: c2, s: gS })')
    P.rep("glossary/view.js", 'const pool = () => G.filter(g => g.chapter >= Math.min(c1, c2) && g.chapter <= Math.max(c1, c2));', 'const pool = () => G.filter(g => gS ? g.sec === gS : g.chapter >= Math.min(c1, c2) && g.chapter <= Math.max(c1, c2));')
    P.rep("glossary/view.js", 'sA.onchange = () => { c1 = Number(sA.value); keep(); next(); }; sB.onchange = () => { c2 = Number(sB.value); keep(); next(); };',
          'sA.onchange = () => { c1 = Number(sA.value); gS = ""; sSub.value = ""; keep(); next(); }; sB.onchange = () => { c2 = Number(sB.value); gS = ""; sSub.value = ""; keep(); next(); };')
    return P
