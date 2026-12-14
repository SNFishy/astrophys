"""Chapter pages: Source Notes, Simple Notes, Derivations, Flashcards, Practice Questions, Definitions, Equations."""
import re
from pagekit import fm, site, dv, back, lede, about, pagefoot, join, j

TABS = [("Source Notes", "Source"), ("Simple Notes", "Simple"), ("Derivations", "Derivations"), ("Flashcards", "Flashcards"),
        ("Practice Questions", "Questions"), ("Exam Paper", "Paper"), ("Definitions", "Defs"), ("Equations", "Eqns")]


def nn(n):
    return f"{n:02d}"


def folder(C):
    return f"01 Chapters/{nn(C['n'])} {safe(C['title'])}"


def safe(t):
    return t.replace(":", " -").replace("/", "-").replace("?", "")


def tabs(C, active, total, page_for_nav=None):
    n = C["n"]
    out = []
    for page, label in TABS:
        out.append(f"**{label}**" if label == active else f"[[{nn(n)} {page}|{label}]]")
    pg = page_for_nav
    if pg:
        if n > 1:
            out.append(f"[[{nn(n-1)} {pg}|◀ {n-1}]]")
        if n < total:
            out.append(f"[[{nn(n+1)} {pg}|{n+1} ▶]]")
    return "> [!tabs]\n> " + " ".join(out) + "\n"


def crumbs(C):
    return back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, f"Chapter {C['n']}"]])


def foot():
    return pagefoot([("Chapters", "← Back to Chapters"), ("00 Home", "⌂ Home")])


def head(C, page, extra_css, tags_extra, fm_extra=None):
    n = C["n"]
    return fm(["oc-page"] + extra_css + ["oc-site", "oc-book"], [f"oc/ch{nn(n)}", tags_extra], chapter=n, page=page, **(fm_extra or {}))


def sections(C):
    """[(id, title)] from '## N.x Title' headings of the source notes."""
    return re.findall(r"^## (\d+\.\d+) (.+)$", C["source"], flags=re.M)


def source_page(C, total):
    n = C["n"]
    secs = sections(C)
    body = C["source"]
    # wrap each "## N.x Title" section body in a collapsible "Read N.x" block (readtrack adds ✓ buttons to these)
    parts = re.split(r"^(## \d+\.\d+ .+)$", body, flags=re.M)
    out = [parts[0].strip()] if parts[0].strip() else []
    for i in range(1, len(parts), 2):
        h = parts[i]
        sid = re.match(r"## (\d+\.\d+)", h).group(1)
        txt = parts[i + 1].strip("\n")
        quoted = "\n".join(("> " + l) if l.strip() else ">" for l in txt.split("\n"))
        out.append(f"{h}\n\n> [!sec]- Read {sid}\n{quoted}\n")
    contents = " · ".join(f"[[#{sid} {t}|{sid}]]" for sid, t in secs)
    keyterms = ", ".join(f"[[{nn(n)} Definitions#{t}|{t.lower() if not t.isupper() else t}]]" for t, _ in C["defs"])
    return join(
        head(C, "source", [], "oc/source"),
        site("Chapters"), crumbs(C), tabs(C, "Source", total, "Source Notes"),
        f"# {n} · {C['title']}",
        lede(f"The full notes for chapter {n}, section by section. Open a section to read it, then tick it off."),
        dv("astro3d", raw=f'{{ch: {n}, strip: true}}'),
        f"> [!hero] Chapter {n} · Source Notes\n> Written for this site in plain words from {C['meta'].get('sources', '')}, with worked numbers and exam links.",
        dv("readtrack", raw=f'{{ch: {n}, page: "Source"}}'),
        dv("recall", raw=f'{{chapter: {n}}}'),
        "## Contents\n" + contents,
        "\n\n".join(out),
        "## Key Terms\n\n" + keyterms,
        "## Summary\n\n" + C["meta"].get("oneline", ""),
        "---\nWorked problems are in [[" + nn(n) + " Practice Questions]] and the chapter paper is [[" + nn(n) + " Exam Paper]].",
        "## Teach it back\n" + dv("teachback", raw=f'{{chapter: {n}}}'),
        dv("readtrack", raw=f'{{ch: {n}, page: "Source", compact: true}}'),
        foot())


def simple_page(C, total):
    n = C["n"]
    return join(
        head(C, "simple", [], "oc/simple"),
        site("Chapters"), crumbs(C), tabs(C, "Simple", total, "Simple Notes"),
        f"# {n} · {C['title']} (simple)",
        lede(f"Short notes for chapter {n}: the key ideas in plain words, then the common mistakes."),
        dv("astro3d", raw=f'{{ch: {n}, strip: true}}'),
        dv("readtrack", raw=f'{{ch: {n}, page: "Simple"}}'),
        dv("recall", raw=f'{{chapter: {n}}}'),
        C["simple"],
        "## Teach it back\n" + dv("teachback", raw=f'{{chapter: {n}}}'),
        dv("readtrack", raw=f'{{ch: {n}, page: "Simple", compact: true}}'),
        foot())


def deriv_page(C, total):
    n = C["n"]
    blocks = []
    for d in C["derivs"]:
        steps = "\n".join(f"{i+1}. {s}" for i, s in enumerate(d["steps"]))
        blocks.append(f"## {d['name']}\n\n> [!given] Start\n> {d['start']}\n\n{steps}\n\n> [!result] Result\n> {d['goal']}\n")
    if not blocks:
        blocks = ["> [!note] No derivations in this chapter\n> This chapter is descriptive. Its equations are on the [[" + nn(n) + " Equations|Equations]] tab."]
    return join(
        head(C, "derivations", [], "oc/derivations"),
        site("Chapters"), crumbs(C), tabs(C, "Derivations", total, "Derivations"),
        f"# {n} · Derivations",
        lede(f"Every derivation in chapter {n}, step by step. Practise putting the steps in order in [[Build the Derivation]]."),
        dv("astro3d", raw=f'{{ch: {n}, strip: true}}'),
        "\n".join(blocks),
        foot())


def flashcard_sections(C):
    """Returns [(section title, tag suffix, [(q, a)])]; these are the cards the Spaced Repetition engine schedules."""
    n = C["n"]
    clean = lambda s: s.replace("::", ":").replace("\n", " ").strip()
    S = []
    S.append(("Definitions", "definitions", [(f"Define: {t}", d) for t, d in C["defs"]]))
    S.append(("Name the term", "terms", [(f"Which term means: {d}", t) for t, d in C["defs"]]))
    eq = []
    for e in C["eqns"]:
        eq.append((f"Write the equation for: {e['name']}", f"${e['latex']}$"))
        if e["where"]:
            eq.append((f"In ${e['latex']}$, what does each symbol mean?", e["where"][5:].strip(" :,")))
        if e["use"]:
            eq.append((f"When do you use: {e['name']}?", e["use"]))
    S.append(("Equations", "equations", eq))
    S.append(("Key facts", "facts", C["cards"]))
    S.append(("Explain why", "why", [(w["q"], w["a"]) for w in C["why"]]))
    S.append(("True or false", "truefalse", [(f"True or false: {t['s']}", ("True. " if t["t"] else "False. ") + t["ex"]) for t in C["tf"]]))
    S.append(("Quick questions", "mcq", [(m["q"], m["opts"][m["ans"]] + (f" ({m['ex']})" if m["ex"] else "")) for m in C["mcq"]]))
    S.append(("Cause and effect", "cause", [(f"What does this lead to: {c}?", e) for c, e in C["cause"]]))
    S.append(("Common mistakes", "mistakes", [(f"What is wrong with: \"{w}\"", r) for w, r in C["mistakes"]]))
    S.append(("Sequences", "order", [(f"Put in order: {o['name']}", " → ".join(o["steps"])) for o in C["order"]]))
    return [(t, f"oc/ch{nn(n)}/{tag}", [(clean(q), clean(a)) for q, a in cs]) for t, tag, cs in S if cs]


def flashcards_page(C, total):
    n = C["n"]
    secs = flashcard_sections(C)
    body = []
    for t, tag, cs in secs:
        body.append(f"## {t}\n#flashcards/{tag}\n" + "\n".join(f"{q}::{a}" for q, a in cs) + "\n")
    count = sum(len(cs) for _, _, cs in secs)
    return join(
        fm(["oc-page", "oc-cards", "oc-site", "oc-book"], [f"oc/ch{nn(n)}", "oc/flashcards"], chapter=n, page="flashcards"),
        site("Chapters"), crumbs(C), tabs(C, "Flashcards", total, "Flashcards"),
        f"# {n} · Flashcards",
        lede(f"{count} flashcards for chapter {n}. Rate each card and it comes back when it is due."),
        dv("fcards"),
        "> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)",
        "\n".join(body),
        foot()), count


def practice_questions(C, numerics):
    """[{id, k, g, md}] for _Data/q/NN.json. k: 'in' = written, 'end' = calculation."""
    n = C["n"]
    Q = []
    i = 0
    for s in C["short"]:
        i += 1
        ms = "\n".join(f"> - {x}" for x in s["ms"])
        g = f"\n> *Guidance:* {s['g']}" if s["g"] else ""
        Q.append({"id": f"{n}-{i}", "k": "in", "g": "Written", "md": f"{s['q']}\n\n> [!mine]- Mark scheme\n{ms}{g}\n"})
    for w in C["why"]:
        i += 1
        Q.append({"id": f"{n}-{i}", "k": "in", "g": "Explain", "md": f"{w['q']} [{max(2, len(w['kw']))}]\n\n> [!mine]- Model answer\n> {w['a']}\n"})
    for t in C["tf"]:
        i += 1
        Q.append({"id": f"{n}-{i}", "k": "in", "g": "True or false", "md": f"True or false? {t['s']} Give a reason. [2]\n\n> [!mine]- Answer\n> **{'True' if t['t'] else 'False'}.** {t['ex']}\n"})
    for q in numerics:
        i += 1
        steps = "\n".join(f"> {x}" for x in q["work"])
        Q.append({"id": f"{n}-{i}", "k": "end", "g": q.get("topic", "Calculation"), "md": f"{q['q']} [{q['marks']}]\n\n> [!mine]- Worked answer\n{steps}\n> **Answer: {q['ans_text']}**\n"})
    return Q


def practice_page(C, total, Q):
    n = C["n"]
    nin = sum(1 for q in Q if q["k"] == "in")
    nend = len(Q) - nin
    lst = []
    for q in Q:
        body = "\n".join("> " + l if l.strip() else ">" for l in q["md"].split("\n"))
        lst.append(f"> ### Question {q['id']}\n{body}\n>")
    return join(
        fm(["oc-page", "oc-site", "oc-exam", "oc-qpage"], [f"oc/ch{nn(n)}", "oc/questions"], chapter=n, page="questions"),
        site("Chapters"), crumbs(C), tabs(C, "Questions", total, "Practice Questions"),
        f"# {n} · Practice Questions",
        lede(f"{len(Q)} questions for chapter {n}"),
        about(f"{nin} written questions (short answers, explain-why, true or false) and {nend} calculations with full worked answers. Type an answer and it is auto-marked against the mark scheme; you can always change the mark."),
        dv("qflip", raw=f"{{chapter: {n}}}"),
        f"> [!list]- Show all {len(Q)} questions as one long list (for searching or printing)\n" + "\n".join(lst),
        foot())


def defs_page(C, total):
    n = C["n"]
    items = "\n\n".join(f"### {t}\n{d}" for t, d in C["defs"])
    return join(
        fm(["oc-page", "oc-refcards", "oc-site", "oc-book"], [f"oc/ch{nn(n)}", "oc/definitions"], chapter=n, page="defs"),
        site("Chapters"), crumbs(C), tabs(C, "Defs", total, "Definitions"),
        f"# {n} · Definitions",
        f"> [!hero] Chapter {n}: {C['title']}",
        lede(f"Chapter {n}: {C['title']}"),
        about("All chapters together: [[All Definitions]]."),
        "## Definitions this chapter\n\n" + dv("reference", raw='{kind: "Definitions", chapter: true}'),
        items,
        foot())


def eqns_page(C, total):
    n = C["n"]
    items = "\n\n".join(f"### {e['name']}\n{e['md']}" for e in C["eqns"])
    return join(
        fm(["oc-page", "oc-refcards", "oc-site", "oc-book"], [f"oc/ch{nn(n)}", "oc/equations"], chapter=n, page="eqns"),
        site("Chapters"), crumbs(C), tabs(C, "Eqns", total, "Equations"),
        f"# {n} · Equations",
        f"> [!hero] Chapter {n}: {C['title']}",
        lede(f"Chapter {n}: {C['title']}"),
        about("All chapters together: [[All Equations]]."),
        "## Equations this chapter\n\n" + dv("reference", raw='{kind: "Equations", chapter: true}'),
        items,
        foot())
