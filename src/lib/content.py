"""Parse one hand-written chapter file (content/chNN.md) into a dict.

Sections start with a line '=== name'. Formats:
  meta     key: value lines
  source   markdown; '## N.x Title' headings are sections (each becomes a "Read N.x" block)
  simple   markdown
  defs     'Term :: definition' (one per line)
  eqns     '### Name' blocks: '$$ latex $$', 'where ...', then a 'Use ...' line (optional 'Example ...')
  cards    'Q :: A'
  why      'Q :: model answer :: kw1; kw2a | kw2b; kw3'   (keywords: ';' separates points, '|' alternatives)
  mcq      blocks separated by blank lines: question line, '* right', '- wrong' x3, optional '? explanation'
  tf       'statement :: T|F :: explanation'
  short    blocks: 'Q text [m]' / 'ms: point | point' / 'kw: k1; k2' (optional) / 'g: guidance' (optional)
  derivs   '### Title' then numbered steps '1. ...' and optional 'goal: ...'
  order    '### Title' then '- step' lines in the right order
  oddone   'a; b; c; d :: odd :: reason'  (odd must be one of the four)
  classify '### Title :: cat1; cat2; cat3' then 'item :: cat' lines
  cause    'cause :: effect'
  mistakes 'wrong statement :: correction'
  spec     '- outcome' lines (grouped by '### group' headings)
  recall   (unused; recall checks come from cards)
"""
import re


def _weave(simple, EX):
    """Put each section's longer explanation under its simple-notes heading, after the bullets and before 'Why it matters'."""
    parts = re.split(r"^(## .+)$", simple, flags=re.M)
    out = [parts[0]]
    for i in range(1, len(parts), 2):
        h, body = parts[i], parts[i + 1]
        m = re.search(r"\((\d+)\.(\d+)(?:\s*[–-]\s*(?:\d+\.)?(\d+))?\)", h)
        ids = [f"{m.group(1)}.{k}" for k in range(int(m.group(2)), int(m.group(3) or m.group(2)) + 1)] if m else []
        txt = "\n\n".join(EX[x] for x in ids if x in EX)
        if txt:
            block = "\n\n" + txt + "\n\n"
            w = body.find("> [!why]")
            body = (body[:w].rstrip() + block + body[w:]) if w >= 0 else (body.rstrip() + block)
        out += [h, body]
    return "".join(out)


def parse(path):
    text = open(path, encoding="utf-8").read()
    secs, cur, buf = {}, None, []
    for line in text.split("\n"):
        m = re.match(r"^=== (\w+)\s*$", line)
        if m:
            if cur:
                secs[cur] = "\n".join(buf).strip("\n")
            cur, buf = m.group(1), []
        else:
            buf.append(line)
    if cur:
        secs[cur] = "\n".join(buf).strip("\n")
    # extra questions for the chapter live in content/extra/chNN.md (same '=== section' format); they are appended
    import os
    xp = os.path.join(os.path.dirname(path), "extra", os.path.basename(path))
    if os.path.exists(xp):
        xc, xb = None, []
        for line in open(xp, encoding="utf-8").read().split("\n") + ["=== __end"]:
            m = re.match(r"^=== (\w+)\s*$", line)
            if m:
                if xc and "\n".join(xb).strip():
                    sep = "\n\n" if xc in ("mcq", "short", "derivs", "order", "classify", "eqns") else "\n"
                    secs[xc] = (secs.get(xc, "").rstrip("\n") + sep + "\n".join(xb).strip("\n")).strip("\n")
                xc, xb = m.group(1), []
            else:
                xb.append(line)
    C = {"raw": secs}
    meta = {}
    for l in secs.get("meta", "").split("\n"):
        if ":" in l:
            k, v = l.split(":", 1)
            meta[k.strip()] = v.strip()
    C["meta"] = meta
    C["n"] = int(meta["n"])
    C["title"] = meta["title"]
    C["source"] = secs.get("source", "")
    C["simple"] = secs.get("simple", "")
    # longer plain-words explanations per section: '@ 12.1' then paragraphs, inserted into the simple notes
    C["explain"] = {}
    for blk in re.split(r"^@ ", secs.get("explain", ""), flags=re.M):
        if blk.strip():
            sid, _, body = blk.partition("\n")
            C["explain"][sid.strip()] = body.strip()
    if C["explain"]:
        C["simple"] = _weave(C["simple"], C["explain"])
    C["defs"] = [tuple(x.strip() for x in l.split("::", 1)) for l in lines(secs.get("defs"))]
    C["eqns"] = blocks_h3(secs.get("eqns", ""))
    C["cards"] = [tuple(x.strip() for x in l.split("::", 1)) for l in lines(secs.get("cards"))]
    C["why"] = []
    for l in lines(secs.get("why")):
        p = [x.strip() for x in l.split("::")]
        C["why"].append({"q": p[0], "a": p[1], "kw": [[a.strip() for a in k.split("|")] for k in p[2].split(";")] if len(p) > 2 else []})
    C["mcq"] = []
    for blk in re.split(r"\n\s*\n", secs.get("mcq", "").strip()):
        if not blk.strip():
            continue
        L = [x for x in blk.split("\n") if x.strip()]
        q = L[0].strip()
        opts, ans, ex = [], None, ""
        for x in L[1:]:
            x = x.strip()
            if x.startswith("* "):
                ans = len(opts); opts.append(x[2:].strip())
            elif x.startswith("- "):
                opts.append(x[2:].strip())
            elif x.startswith("? "):
                ex = x[2:].strip()
        assert ans is not None and len(opts) == 4, (path, q, opts)
        C["mcq"].append({"q": q, "opts": opts, "ans": ans, "ex": ex})
    C["tf"] = []
    for l in lines(secs.get("tf")):
        p = [x.strip() for x in l.split("::")]
        C["tf"].append({"s": p[0], "t": p[1].upper().startswith("T"), "ex": p[2] if len(p) > 2 else ""})
    C["short"] = []
    for blk in re.split(r"\n\s*\n", secs.get("short", "").strip()):
        if not blk.strip():
            continue
        d = {"q": "", "ms": [], "kw": [], "g": ""}
        for x in blk.split("\n"):
            x = x.strip()
            if x.startswith("ms:"):
                d["ms"] = [y.strip() for y in x[3:].split(" | ")]
            elif x.startswith("kw:"):
                d["kw"] = [[a.strip() for a in k.split("|")] for k in x[3:].split(";")]
            elif x.startswith("g:"):
                d["g"] = x[2:].strip()
            elif x:
                d["q"] = (d["q"] + " " + x).strip()
        m = re.search(r"\[(\d+)\]\s*$", d["q"])
        d["marks"] = int(m.group(1)) if m else len(d["ms"])
        C["short"].append(d)
    C["derivs"] = []
    for name, body in blocks_h3_raw(secs.get("derivs", "")):
        steps, goal, given = [], "", ""
        for x in body.split("\n"):
            x = x.strip()
            mm = re.match(r"^\d+\.\s+(.*)$", x)
            if mm:
                steps.append(mm.group(1))
            elif x.startswith("goal:"):
                goal = x[5:].strip()
            elif x.startswith("start:"):
                given = x[6:].strip()
        C["derivs"].append({"name": name, "steps": steps, "goal": goal, "start": given})
    C["order"] = []
    for name, body in blocks_h3_raw(secs.get("order", "")):
        C["order"].append({"name": name, "steps": [x.strip()[2:].strip() for x in body.split("\n") if x.strip().startswith("- ")]})
    C["oddone"] = []
    for l in lines(secs.get("oddone")):
        p = [x.strip() for x in l.split("::")]
        items = [x.strip() for x in p[0].split(";")]
        assert p[1] in items, (path, l)
        C["oddone"].append({"items": items, "odd": p[1], "why": p[2] if len(p) > 2 else ""})
    C["classify"] = []
    for name, body in blocks_h3_raw(secs.get("classify", "")):
        title, cats = [x.strip() for x in name.split("::")]
        cats = [c.strip() for c in cats.split(";")]
        items = []
        for x in body.split("\n"):
            if "::" in x:
                a, b = [y.strip() for y in x.split("::")]
                assert b in cats, (path, x, cats)
                items.append((a, b))
        C["classify"].append({"name": title, "cats": cats, "items": items})
    C["cause"] = [tuple(x.strip() for x in l.split("::", 1)) for l in lines(secs.get("cause"))]
    C["mistakes"] = [tuple(x.strip() for x in l.split("::", 1)) for l in lines(secs.get("mistakes"))]
    C["spec"] = []
    grp = None
    for l in secs.get("spec", "").split("\n"):
        if l.startswith("### "):
            grp = {"t": l[4:].strip(), "pts": []}
            C["spec"].append(grp)
        elif l.strip().startswith("- ") and grp is not None:
            grp["pts"].append(l.strip()[2:])
    C["teach"] = secs.get("teach", "").strip()
    return C


def lines(s):
    return [l for l in (s or "").split("\n") if l.strip() and not l.strip().startswith("//")]


def blocks_h3_raw(s):
    out = []
    for blk in re.split(r"^### ", s or "", flags=re.M)[1:]:
        nl = blk.find("\n")
        out.append((blk[:nl].strip() if nl >= 0 else blk.strip(), blk[nl + 1:].strip() if nl >= 0 else ""))
    return out


def blocks_h3(s):
    out = []
    for name, body in blocks_h3_raw(s):
        latex = ""
        m = re.search(r"\$\$(.+?)\$\$", body, re.S)
        if m:
            latex = m.group(1).strip()
        where = use = example = ""
        for x in body.split("\n"):
            x = x.strip()
            if x.startswith("where"):
                where = x
            elif x.startswith("Use") or x.startswith("Used"):
                use = x
            elif x.startswith("Example"):
                example = x
        out.append({"name": name, "latex": latex, "where": where, "use": use, "example": example, "md": body})
    return out
