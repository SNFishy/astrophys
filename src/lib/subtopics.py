"""Subtopics: every chapter's numbered sections (12.1, 12.2, ...) and, for every trainer or bank item, the section it
belongs to. Items are matched to the section whose own text shares the most distinctive words with the item
(BM25 over that chapter's sections), so the trainers can offer "just 12.3" as well as whole chapters."""
import math, re
from collections import Counter
import chapters as CH

STOP = set("""the a an and or of to in on for with by from at as is are was were be been being this that these those it its
which what when where why how who whom than then there their they them into onto over under about between through about
can could would should will shall may might must not no yes true false more most less least much many each every any all
some such only also very just your you our we his her one two three four five six seven eight nine ten use used using
explain define state describe calculate show give find what's does do did done has have had make makes made so if
because while both either neither same other another per like""".split())


def _toks(s):
    s = re.sub(r"\$[^$]*\$", lambda m: " " + re.sub(r"\\[a-zA-Z]+", " ", m.group(0)) + " ", str(s))
    out = []
    for w in re.findall(r"[a-zA-Z][a-zA-Z\-]{2,}", s.lower()):
        w = w.strip("-")
        if w in STOP or len(w) < 3:
            continue
        for suf in ("ies", "es", "s"):
            if w.endswith(suf) and len(w) > len(suf) + 3:
                w = w[: -len(suf)] + ("y" if suf == "ies" else "")
                break
        out.append(w)
    return out


def _text(x):
    if isinstance(x, str):
        return x
    if isinstance(x, dict):
        return " ".join(_text(v) for k, v in x.items() if k not in ("id", "c", "tag", "unit", "chapter", "type", "sec"))
    if isinstance(x, (list, tuple)):
        return " ".join(_text(v) for v in x)
    return ""


class Matcher:
    def __init__(self, CHS):
        self.sec = {}      # n -> [(id, title)]
        self.docs = {}     # n -> [Counter]
        self.idf = {}
        for n, C in CHS.items():
            secs = CH.sections(C)
            self.sec[n] = secs
            docs = []
            for sid, st in secs:
                m = re.search(rf"^## {re.escape(sid)} .+?$(.*?)(?=^## |\Z)", C["source"], flags=re.S | re.M)
                body = (st + " ") * 3 + (m.group(1) if m else "")
                # simple-notes headings name their sections in brackets: "## Tunnelling (12.4)" or "(12.5–12.6)"
                for h, b in re.findall(r"^## (.+?)$(.*?)(?=^## |\Z)", C.get("simple", ""), flags=re.S | re.M):
                    if sid in self._ids_in(h, secs):
                        body += " " + h + " " + b
                docs.append(Counter(_toks(body)))
            self.docs[n] = docs
            df = Counter()
            for d in docs:
                df.update(set(d))
            N = max(1, len(docs))
            self.idf[n] = {w: math.log(1 + (N - k + .5) / (k + .5)) for w, k in df.items()}

    @staticmethod
    def _ids_in(h, secs):
        m = re.search(r"\((\d+)\.(\d+)(?:\s*[–-]\s*(?:\d+\.)?(\d+))?\)", h)
        if not m:
            return set()
        a, b = int(m.group(2)), int(m.group(3) or m.group(2))
        return {f"{m.group(1)}.{k}" for k in range(a, b + 1)}

    def best(self, n, item):
        docs = self.docs.get(n)
        if not docs:
            return None
        q = Counter(_toks(_text(item)))
        if not q:
            return None
        idf = self.idf[n]
        avg = sum(sum(d.values()) for d in docs) / len(docs) or 1
        best, bs, second = None, 0.0, 0.0
        for i, d in enumerate(docs):
            L = sum(d.values()) or 1
            s = 0.0
            for w in q:
                f = d.get(w, 0)
                if f:
                    s += idf.get(w, 0) * f * 2.2 / (f + 1.2 * (.25 + .75 * L / avg))
            if s > bs:
                best, second, bs = i, bs, s
            elif s > second:
                second = s
        if best is None or bs < 0.6:
            return None
        return self.sec[n][best][0]

    def tag(self, items, ch_key="c"):
        hit = 0
        for x in items:
            n = x.get(ch_key)
            if n is None:
                continue
            s = self.best(n, x)
            if s:
                x["sec"] = s
                hit += 1
        return hit

    def sections_json(self, CHS):
        return {str(n): [[sid, st] for sid, st in self.sec[n]] for n in sorted(CHS)}
