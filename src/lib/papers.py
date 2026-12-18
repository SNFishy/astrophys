"""Question Bank, 82 past and topic papers with mark schemes, and 50 mini papers. All built from the chapter content and the
calculation generators, with fixed seeds so every build gives the same papers."""
import random, re, math
import numeric
from numeric import sf
from pagekit import fm, site, dv, back, pagefoot, join, j
import chapters as CH

LET = "ABCD"


def _strip_marks(q):
    return re.sub(r"\s*\[\d+\]\s*$", "", q.strip())


def _marks(q, default=2):
    m = re.search(r"\[(\d+)\]\s*$", q.strip())
    return int(m.group(1)) if m else default


_SUPM = str.maketrans("0123456789-+=()n.", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺⁼⁽⁾ⁿ·")
_GREEKM = {"alpha": "α", "beta": "β", "gamma": "γ", "delta": "δ", "Delta": "Δ", "epsilon": "ε", "theta": "θ", "lambda": "λ", "mu": "μ", "nu": "ν",
           "pi": "π", "rho": "ρ", "sigma": "σ", "tau": "τ", "phi": "φ", "omega": "ω", "Omega": "Ω", "odot": "☉", "oplus": "⊕", "eta": "η", "kappa": "κ", "psi": "ψ"}


def plain(t):
    """Turn the LaTeX in a worked step into readable plain text (for mark-scheme points, which are also auto-marked)."""
    t = t.replace("$", "")
    for _ in range(3):
        t = re.sub(r"\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}", lambda m: (m[1] if re.fullmatch(r"[\w.×]+", m[1]) else f"({m[1]})") + "/" + (m[2] if re.fullmatch(r"[\w.]+", m[2]) else f"({m[2]})"), t)
        t = re.sub(r"\\sqrt\{([^{}]*)\}", r"√(\1)", t)
        t = re.sub(r"\\(?:text|mathrm|rm|mathbf|operatorname)\{([^{}]*)\}", r"\1", t)
    t = re.sub(r"\^\{([-+0-9n().=]+)\}", lambda m: m[1].translate(_SUPM), t)
    t = re.sub(r"\^([0-9n])", lambda m: m[1].translate(_SUPM), t)
    t = re.sub(r"\^\{([^{}]*)\}", r"^(\1)", t)
    t = re.sub(r"_\{([^{}]*)\}", r"_\1", t)
    t = t.replace("\\times", "×").replace("\\cdot", "·").replace("\\approx", "≈").replace("\\left", "").replace("\\right", "").replace("\\,", " ").replace("\\;", " ").replace("\\ ", " ")
    t = t.replace("\\le", "≤").replace("\\ge", "≥").replace("\\propto", "∝").replace("\\to", "→").replace("\\infty", "∞").replace("\\circ", "°").replace("\\%", "%")
    t = re.sub(r"\\(sin|cos|tan|ln|log|exp)\b", r"\1", t)
    t = re.sub(r"\\([A-Za-z]+)", lambda m: _GREEKM.get(m[1], m[1]), t)
    t = t.replace("{", "").replace("}", "")
    return re.sub(r"\s+", " ", t).strip()


def _calc_ms(q):
    """Mark points for a generated calculation: (marks-1) method points then the answer."""
    mk = q["marks"]
    steps = [plain(s) for s in q["work"][:-1]] or ["correct method"]
    pts = []
    if mk > 1:
        per = max(1, len(steps) // (mk - 1))
        for i in range(mk - 1):
            chunk = steps[i * per:(i + 1) * per] if i < mk - 2 else steps[i * per:]
            pts.append(("; ".join(chunk) or steps[-1]) + " ✓")
    pts.append(f"answer = {q['ans_text']} ✓")
    return pts


def _why_ms(w, mk):
    """Mark points for an explain question: never the same point twice. Returns (marks, points)."""
    sents = [x.strip() for x in re.split(r"(?<=[.])\s+", w["a"]) if len(x.strip()) > 8]
    if len(sents) < mk:   # split long sentences at clause breaks to get more distinct points
        finer = []
        for x in sents:
            bits = [b.strip() for b in re.split(r";\s+|,\s+(?=so |which |because |while |and so |giving |making )", x) if len(b.strip()) > 12]
            finer.extend(bits if len(bits) > 1 else [x])
        sents = finer
    seen, uniq = set(), []
    for x in sents:
        if x.lower() not in seen:
            seen.add(x.lower()); uniq.append(x)
    sents = uniq or [w["a"].strip()]
    mk = max(1, min(mk, len(sents)))
    if len(sents) > mk:
        k = math.ceil(len(sents) / mk)
        sents = [" ".join(sents[i:i + k]) for i in range(0, len(sents), k)]
        mk = len(sents)
    return mk, [x[0].upper() + x[1:] + ("" if x.endswith(".") else ".") + " ✓" for x in sents]


def _def_ms(term, d):
    parts = [x.strip() for x in re.split(r"(?<=[.;])\s+|, (?=and |so |which |because )", d) if len(x.strip()) > 6]
    mk = 2 if len(parts) >= 2 or len(d) > 90 else 1
    if mk == 2 and len(parts) < 2:
        mid = len(d) // 2
        cut = d.find(" ", mid)
        parts = [d[:cut], d[cut + 1:]]
    pts = parts[:1] if mk == 1 else [parts[0], " ".join(parts[1:])]
    return mk, [p + " ✓" for p in pts]


def numeric_mcq(q, r):
    """Turn a generated calculation into a 4-option multiple choice question with plausible wrong answers."""
    a = q["ans"]
    cands = [a * 10, a / 10, a * 2, a / 2, a * math.pi, a * 4, a ** 0.5 if a > 0 else -a, a * 1.5]
    r.shuffle(cands)
    opts, seen = [a], {sf(a)}
    for x in cands:
        s = sf(x)
        if s not in seen and x != 0:
            seen.add(s)
            opts.append(x)
        if len(opts) == 4:
            break
    order = list(range(4))
    r.shuffle(order)
    texts = [f"{sf(opts[i])} {q['unit']}".strip() for i in order]
    return {"q": _strip_marks(q["q"]), "opts": texts, "ans": order.index(0), "ex": "; ".join(plain(w) for w in q["work"])}


# ------------------------------------------------------------------ Question Bank
def qbank(CHS):
    out = []
    for n, C in sorted(CHS.items()):
        r = random.Random(f"qb{n}")
        k = 0
        def add(**kw):
            nonlocal k
            k += 1
            kw.setdefault("tags", [kw.get("topic", "")])
            out.append(dict(id=f"q{n:02d}-{k:02d}", chapter=n, title=C["title"], mech=None, **kw))
        for m in C["mcq"][:5]:
            order = list(range(4))
            r.shuffle(order)
            opts = [m["opts"][i] for i in order]
            add(topic=C["meta"].get("short", C["title"]), type="mcq", level=1, marks=1, q=m["q"] + " [1]", options=opts, answer=LET[order.index(m["ans"])], ms=[m["ex"] or m["opts"][m["ans"]]], guidance="")
        for s in C["short"][:5]:
            typ = "explain" if re.match(r"(Explain|Suggest|Discuss|Compare|Evaluate)", s["q"]) else "short"
            mk = _marks(s["q"])
            add(topic=C["meta"].get("short", C["title"]), type=typ, level=2 if mk <= 3 else 3, marks=mk, q=s["q"], options=None, answer=None, ms=s["ms"], guidance=s["g"] or "")
        for w in C["why"][:1]:
            mk, pts = _why_ms(w, min(4, max(2, len(w["kw"]))))
            add(topic=C["meta"].get("short", C["title"]), type="explain", level=2, marks=mk, q=f"{w['q']} [{mk}]", options=None, answer=None, ms=pts, guidance="Credit any clear wording that makes each point.")
        # 14 questions per chapter (15 for chapters 1-5): 24 chapters give 341, the same as OrgChem's bank
        ncalc = 14 - (min(5, len(C["mcq"])) + min(5, len(C["short"])) + min(1, len(C["why"]))) + (1 if n <= 5 else 0)
        for i in range(ncalc):
            q = numeric.make(n, i, "qb")
            add(topic=q["topic"], type="calc", level=2 if q["marks"] <= 2 else 3, marks=q["marks"], q=f"{q['q']} [{q['marks']}]", options=None, answer=None, ms=_calc_ms(q),
                guidance=f"Accept answers within 3 % of {q['ans_text']}. ecf from an earlier step. Penalise a missing or wrong unit once per paper.")
        # more questions, added after the originals so earlier ids (and saved results) keep pointing at the same questions
        for m in C["mcq"][5:13]:
            order = list(range(4))
            r.shuffle(order)
            opts = [m["opts"][i] for i in order]
            add(topic=C["meta"].get("short", C["title"]), type="mcq", level=1, marks=1, q=m["q"] + " [1]", options=opts, answer=LET[order.index(m["ans"])], ms=[m["ex"] or m["opts"][m["ans"]]], guidance="")
        for s in C["short"][5:9]:
            typ = "explain" if re.match(r"(Explain|Suggest|Discuss|Compare|Evaluate|Describe)", s["q"]) else "short"
            mk = _marks(s["q"])
            add(topic=C["meta"].get("short", C["title"]), type=typ, level=2 if mk <= 3 else 3, marks=mk, q=s["q"], options=None, answer=None, ms=s["ms"], guidance=s["g"] or "")
        for w in C["why"][1:6]:
            mk, pts = _why_ms(w, min(4, max(2, len(w["kw"]))))
            add(topic=C["meta"].get("short", C["title"]), type="explain", level=2, marks=mk, q=f"{w['q']} [{mk}]", options=None, answer=None, ms=pts, guidance="Credit any clear wording that makes each point.")
        for i in range(ncalc, ncalc + 5):
            q = numeric.make(n, i, "qb")
            add(topic=q["topic"], type="calc", level=2 if q["marks"] <= 2 else 3, marks=q["marks"], q=f"{q['q']} [{q['marks']}]", options=None, answer=None, ms=_calc_ms(q),
                guidance=f"Accept answers within 3 % of {q['ans_text']}. ecf from an earlier step. Penalise a missing or wrong unit once per paper.")
    return out


# ------------------------------------------------------------------ papers
class Pools:
    """Hands out each chapter's questions in rotation so papers repeat as little as possible."""

    def __init__(self, CHS):
        self.CHS = CHS
        self.i = {}
        self.r = random.Random(2026)
        self.sh = {}
        for n, C in CHS.items():
            for key in ("mcq", "short", "why", "defs"):
                L = list(range(len(C[key])))
                self.r.shuffle(L)
                self.sh[(n, key)] = L

    def take(self, n, key):
        L = self.sh[(n, key)]
        if not L:
            return None
        k = self.i.get((n, key), 0)
        self.i[(n, key)] = k + 1
        return self.CHS[n][key][L[k % len(L)]]


def _structured(P, n, qnum, seed, target):
    """One Section B question about chapter n: [(label, text, marks, ms_answer, guidance, ao)]."""
    C = P.CHS[n]
    r = random.Random(seed)
    parts = []
    t, d = P.take(n, "defs")
    mk, ms = _def_ms(t, d)
    parts.append((f"Define the term *{t.lower() if not t.isupper() else t}*.", mk, " <br> ".join(ms), "ALLOW equivalent wording.", "AO1.1"))
    g1 = numeric.make(n, r.randrange(100), f"p{seed}a")
    parts.append((_strip_marks(g1["q"]), g1["marks"], " <br> ".join(_calc_ms(g1)), f"Accept {g1['ans_text']} ± 3 %. ecf from earlier parts.", "AO2.1"))
    if r.random() < 0.5 and C["short"]:
        s = P.take(n, "short")
        parts.append((_strip_marks(s["q"]), _marks(s["q"]), " <br> ".join(s["ms"]), s["g"] or "Credit equivalent wording.", "AO1.2"))
    else:
        w = P.take(n, "why")
        mk, pts = _why_ms(w, min(4, max(2, len(w["kw"]))))
        parts.append((w["q"], mk, " <br> ".join(pts), "Each point needs a clear statement; IGNORE irrelevant material.", "AO2.2"))
    tot = sum(p[1] for p in parts)
    tries = 0
    while tot < target and tries < 4:
        tries += 1
        if r.random() < 0.55:
            g = numeric.make(n, r.randrange(100), f"p{seed}b{tries}")
            if g["gen"] == g1["gen"]:
                continue
            parts.append((_strip_marks(g["q"]), g["marks"], " <br> ".join(_calc_ms(g)), f"Accept {g['ans_text']} ± 3 %.", "AO2.1"))
        else:
            w = P.take(n, "why")
            mk, pts = _why_ms(w, min(4, max(2, len(w["kw"]))))
            parts.append((w["q"], mk, " <br> ".join(pts), "Credit equivalent physics.", "AO3.1"))
        tot = sum(p[1] for p in parts)
    return parts


def _paper_md(P, code, title, chapters_in, mcqs, sqs, paper_path, ms_path, mins, tabs_md, crumbs, n_for_fm, tabs_ms=None):
    total = len(mcqs) + sum(sum(p[1] for p in parts) for _, parts in sqs)
    qs_list = [[i + 1, 1] for i in range(len(mcqs))] + [[len(mcqs) + k + 1, sum(p[1] for p in parts)] for k, (_, parts) in enumerate(sqs)]
    hdr = fm(["oc-paper", "oc-site", "oc-exam", "oc-xpaper"], ["oc/paper"] + ([f"oc/ch{n_for_fm:02d}"] if n_for_fm else []),
             **({"chapter": n_for_fm} if n_for_fm else {}), page="paper", paper=code, marks=total, type="paper", markscheme=ms_path.split("/")[-1][:-3], chapters=chapters_in)
    body = [hdr, site("Exam Prep" if not n_for_fm else "Chapters"), crumbs, tabs_md or "",
            dv("openx", {"items": [[ms_path, "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
            f"> [!paper] {code} · Introduction to Astrophysics practice paper\n> **{title}**\n> Time allowed: **{mins // 60} hour{'s' if mins >= 120 else ''}{f' {mins % 60} minutes' if mins % 60 else ''}** · Total: **{total} marks**\n>\n> **Instructions**\n> - Answer **all** the questions.\n> - Section A: write the letter of the correct answer ({len(mcqs)} marks). Section B: answer in the spaces provided ({total - len(mcqs)} marks).\n> - The number of marks for each question is shown in brackets [ ].\n> - Show your working in calculations and give units.\n> - You may use a calculator and the [[Physics Data Sheet]] and [[Astrophysics Data Sheet]].\n>\n> When you finish, mark it with [[{ms_path.split('/')[-1][:-3]}]] and log your score and mistakes in [[Exam Prep]].",
            dv("timer", {"paper": paper_path, "code": code, "mins": mins, "qs": qs_list}),
            dv("xmark", {"paper": paper_path, "ms": ms_path, "code": code, "marks": total}),
            "\n## Section A\nYou should spend a maximum of 20 minutes on this section.\n"]
    ms = [fm(["oc-paper", "oc-site", "oc-exam", "oc-xpaper"], ["oc/markscheme"], **({"chapter": n_for_fm} if n_for_fm else {}), page="markscheme", paper=code, type="markscheme"),
          site("Exam Prep" if not n_for_fm else "Chapters"), crumbs, tabs_ms or "",
          dv("openx", {"items": [[paper_path, "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
          f"> [!ms] {code} Mark Scheme · {title}\n> Maximum mark **{total}**. AO1 = knowledge and understanding, AO2 = application, AO3 = analysis, interpretation and evaluation.\n> **ALLOW** = accept this alternative · **DO NOT ALLOW** = reject · **IGNORE** = neither credit nor penalise · **ecf** = error carried forward · **ORA** = or reverse argument · **/** = alternative wording · **()** = words not needed for the mark.",
          ]
    tab = ["## Section A\n\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|"]
    for i, (m, chn) in enumerate(mcqs):
        body.append(f'<span class="xq">{i+1}</span> {m["q"]}\n\n> [!mcq|c{2 if max(len(o) for o in m["opts"]) > 28 else 4}]\n' + "\n".join(f"> - **{LET[k]}** {o}" for k, o in enumerate(m["opts"])) +
                    '\n\n<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>\n')
        tab.append(f"| {i+1} | {LET[m['ans']]} | 1 | AO1.1 | {(m['ex'] or '').replace('|', '/')} |")
    ms.append("\n".join(tab))
    body.append("## Section B\n")
    for k, (stem, parts) in enumerate(sqs):
        qn = len(mcqs) + k + 1
        body.append(f'<span class="xq">{qn}</span> {stem}\n')
        tab = [f"### Question {qn}\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|"]
        for pi, (txt, mk, ans, guide, ao) in enumerate(parts):
            L = "abcdefgh"[pi]
            lines = 2 if mk <= 2 else 4
            body.append(f'<span class="xp">({L})</span> {txt} <span class="xm">[{mk}]</span>\n\n> [!answerlines|{lines}]\n>\n')
            tab.append(f"| {qn} ({L}) | {ans.replace('|', '/')} | {mk} | {ao} | {guide.replace('|', '/')} |")
        ms.append("\n".join(tab))
    foot = pagefoot([("Past Papers", "← Back to Past Papers"), ("00 Home", "⌂ Home")])
    return join(*body, foot), join(*ms, foot), total


def build(CHS, TOTAL, PARTS=()):
    P = Pools(CHS)
    chs = sorted(CHS)
    papers, pages = [], {}
    rr = random.Random(77)
    used_mcq = set()

    def mcq_for(n, i, seed):
        r = random.Random(seed)
        if i % 3 == 2:
            return numeric_mcq(numeric.make(n, r.randrange(100), f"m{seed}"), r)
        m = P.take(n, "mcq")
        order = list(range(4))
        r.shuffle(order)
        return {"q": m["q"], "opts": [m["opts"][x] for x in order], "ans": order.index(m["ans"]), "ex": m["ex"]}

    # chapter papers
    for n in chs:
        C = CHS[n]
        nn = f"{n:02d}"
        code = f"CH{nn}"
        folder = CH.folder(C)
        pp, mp = f"{folder}/{nn} Exam Paper.md", f"{folder}/{nn} Mark Scheme.md"
        mcqs = [(mcq_for(n, i, f"{code}-{i}"), n) for i in range(10)]
        sqs = []
        for k in range(4):
            sec = CH.sections(C)
            topic = sec[(k * 2) % len(sec)][1] if sec else C["title"]
            sqs.append((f"This question is about {C['title'].lower() if not C['title'][0:2].isupper() else C['title']}.", _structured(P, n, k, f"{code}-{k}", 12)))
        t0 = CH.tabs(C, "Paper", TOTAL, "Exam Paper")
        tabs = t0.replace("**Paper**", "**Paper** [[" + nn + " Mark Scheme|Mark scheme]]")
        tabs_ms = t0.replace("**Paper**", "[[" + nn + " Exam Paper|Paper]] **Mark scheme**")
        crumbs = CH.crumbs(C)
        pmd, mmd, tot = _paper_md(P, code, f"Chapter {n}: {C['title']}", [n], mcqs, sqs, pp, mp, 75, tabs, crumbs, n, tabs_ms)
        pages[pp], pages[mp] = pmd, mmd
        papers.append({"code": code, "paper": pp, "ms": mp, "title": f"Chapter {n}: {C['title']}", "chapter": n, "marks": tot, "chapters": [n]})
    # full past papers
    for p in range(1, 41 - len(chs)):
        code = f"PP{p:02d}"
        pp, mp = f"06 Exam Prep/Past Papers/{code} Past Paper.md", f"06 Exam Prep/Past Papers/{code} Mark Scheme.md"
        order = chs[:]
        random.Random(f"pp{p}").shuffle(order)
        mcq_ch = (order * 2)[:10]
        sq_ch = sorted(set(order[(p * 5 + k) % len(order)] for k in range(5)))
        while len(sq_ch) < min(5, len(chs)):
            sq_ch = sorted(set(sq_ch + [order[len(sq_ch)]]))
        mcqs = [(mcq_for(n, i, f"{code}-{i}"), n) for i, n in enumerate(mcq_ch)]
        sqs = [(f"This question is about {CHS[n]['title'].lower()}.", _structured(P, n, k, f"{code}-{k}", 14)) for k, n in enumerate(sq_ch)]
        crumbs = back([["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [None, code]])
        pmd, mmd, tot = _paper_md(P, code, f"Past Paper {p} · whole course", sorted(set(mcq_ch + sq_ch)), mcqs, sqs, pp, mp, 120, None, crumbs, None)
        pages[pp], pages[mp] = pmd, mmd
        papers.append({"code": code, "paper": pp, "ms": mp, "title": f"Past Paper {p} · whole course", "chapter": None, "marks": tot, "chapters": sorted(set(mcq_ch + sq_ch))})
    # mini papers: 30 marks, ~6 MCQ then written and calculation questions, max 2 written per chapter
    minis = []
    for s in range(1, 51):
        r = random.Random(f"mini{s}")
        qs, m, per = [], 0, {}
        order = chs[:]
        r.shuffle(order)
        for i in range(6):
            n = order[i % len(order)]
            x = mcq_for(n, i if i % 3 != 2 else 0, f"mini{s}-{i}") if i % 3 != 2 else numeric_mcq(numeric.make(n, r.randrange(100), f"mm{s}-{i}"), r)
            qs.append({"id": f"mp{s}-{i+1}", "chapter": n, "type": "mcq", "marks": 1, "q": x["q"], "options": x["opts"], "answer": LET[x["ans"]], "ms": [x["ex"] or x["opts"][x["ans"]]], "guidance": ""})
            m += 1
        k = 6
        oi = 0
        while m < 30 and oi < 60:
            n = order[(6 + oi) % len(order)]
            oi += 1
            if per.get(n, 0) >= 2:
                continue
            kind = ["calc", "why", "short", "calc"][(s + oi) % 4]
            if kind == "calc":
                g = numeric.make(n, r.randrange(100), f"mc{s}-{oi}")
                if g["marks"] > 4 or m + g["marks"] > 30:
                    continue
                q = {"type": "calc", "marks": g["marks"], "q": f"{g['q']} [{g['marks']}]", "ms": _calc_ms(g), "guidance": f"Accept answers within 3 % of {g['ans_text']}."}
            elif kind == "short" and CHS[n]["short"]:
                sh = P.take(n, "short")
                mk = _marks(sh["q"])
                if mk > 4 or m + mk > 30:
                    continue
                q = {"type": "short", "marks": mk, "q": sh["q"], "ms": sh["ms"], "guidance": sh["g"] or ""}
            else:
                w = P.take(n, "why")
                mk = min(4, max(2, len(w["kw"])))
                if m + mk > 30:
                    mk = 30 - m
                    if mk < 2:
                        continue
                mk, pts = _why_ms(w, mk)
                q = {"type": "explain", "marks": mk, "q": f"{w['q']} [{mk}]", "ms": pts, "guidance": "Credit equivalent wording."}
            k += 1
            q.update({"id": f"mp{s}-{k}", "chapter": n, "options": None, "answer": None})
            qs.append(q)
            per[n] = per.get(n, 0) + 1
            m += q["marks"]
        minis.append({"n": s, "title": f"Mini Paper {s}", "marks": m, "qs": qs})

    # ---- more papers (built after the minis so every earlier paper keeps its questions)
    def full_paper(p, code, title, pool_chs, folder, mins, n_mcq, n_sq, target, crumb):
        pp, mp = f"{folder}/{code} Past Paper.md", f"{folder}/{code} Mark Scheme.md"
        order = pool_chs[:]
        random.Random(f"{code}-{p}").shuffle(order)
        mcq_ch = (order * 10)[:n_mcq]
        sq_ch = [(order * 10)[(p * 3 + k) % (len(order) * 10)] for k in range(n_sq)]
        mcqs = [(mcq_for(n, i, f"{code}-{i}"), n) for i, n in enumerate(mcq_ch)]
        sqs = [(f"This question is about {CHS[n]['title'].lower()}.", _structured(P, n, 10 + k, f"{code}-{k}", target)) for k, n in enumerate(sq_ch)]
        crumbs = back([["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [None, code]])
        chs_in = sorted(set(mcq_ch + sq_ch))
        pmd, mmd, tot = _paper_md(P, code, title, chs_in, mcqs, sqs, pp, mp, mins, None, crumbs, None)
        pages[pp], pages[mp] = pmd, mmd
        return {"code": code, "paper": pp, "ms": mp, "title": title, "chapter": None, "marks": tot, "chapters": chs_in}
    for p in range(41 - len(chs), 41):
        papers.append(full_paper(p, f"PP{p:02d}", f"Past Paper {p} · whole course", chs, "06 Exam Prep/Past Papers", 120, 10, 5, 14, None))
    # topic papers: two per field, each covering only that field's chapters
    k = 0
    for name, a0, b0 in PARTS:
        fch = [n for n in chs if a0 <= n <= b0]
        if not fch:
            continue
        for v in (1, 2):
            k += 1
            code = f"TP{k:02d}"
            x = full_paper(100 + k, code, f"Topic Paper · {name} {'AB'[v - 1]}", fch, "06 Exam Prep/Topic Papers", 60, 8, 3, 12, None)
            x["field"] = name
            papers.append(x)
    return papers, pages, minis


def list_block(PAPERS):
    ch = [p for p in PAPERS if p["chapter"]]
    full = [p for p in PAPERS if not p["chapter"] and not p.get("field")]
    topic = [p for p in PAPERS if p.get("field")]
    rows = ["## Full past papers", "| Paper | Marks | Chapters | Mark scheme |", "|---|---|---|---|"]
    rows += [f"| [[{p['paper'][:-3]}\\|{p['code']} · {p['title']}]] | {p['marks']} | {', '.join(map(str, p['chapters']))} | [[{p['ms'][:-3]}\\|Mark scheme]] |" for p in full]
    rows += ["", "## Topic papers", "One field at a time: an hour each, two per field.", "", "| Paper | Marks | Chapters | Mark scheme |", "|---|---|---|---|"]
    rows += [f"| [[{p['paper'][:-3]}\\|{p['code']} · {p['title'].replace('Topic Paper · ', '')}]] | {p['marks']} | {', '.join(map(str, p['chapters']))} | [[{p['ms'][:-3]}\\|Mark scheme]] |" for p in topic]
    rows += ["", "## Chapter papers", "| Paper | Marks | Mark scheme |", "|---|---|---|"]
    rows += [f"| [[{p['paper'][:-3]}\\|{p['code']} · {p['title']}]] | {p['marks']} | [[{p['ms'][:-3]}\\|Mark scheme]] |" for p in ch]
    return dv("exam-prep", {"papers": "all"}) + "\n" + "\n".join(rows)
