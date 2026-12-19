#!/usr/bin/env python3
"""Build the AstroPhys website.  usage: build.py <out dir>
Content: content/chNN.md (one per chapter). Engine: OrgChem's _Scripts (engine-scripts/) retargeted by lib/engine.py.
Shell: shell-app/ + shell-root/. Output: a static site (index.html, app/, v/ vault with _manifest.json)."""
import sys, os, json, hashlib, shutil, re, time, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "lib"))
import content, chapters as CH, engine, hubs, trdata, numeric, papers, refpages, potd, subtopics
from registry import TRAINERS
from pagekit import j

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "astro-site")
OUT = os.path.abspath(OUT)
V = os.path.join(OUT, "v")
BUILT = time.strftime("%Y-%m-%d %H%M", time.gmtime())
PARTS = [["Foundations", 1, 2], ["Gravity", 3, 4], ["Light and matter", 5, 5], ["Planets", 6, 7], ["Observing", 8, 9], ["Stars", 10, 13], ["Stellar death", 14, 16], ["High-energy processes", 17, 20], ["Galaxies and cosmology", 21, 24]]

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(V)
FILES = {}


def put(rel, text):
    FILES[rel] = text if isinstance(text, (bytes, bytearray)) else text.encode("utf-8")


def putj(rel, obj):
    put(rel, json.dumps(obj, ensure_ascii=False, separators=(",", ":")))


# ------------------------------------------------------------------ chapters
CHS = {}
for p in sorted(glob.glob(os.path.join(HERE, "content", "ch*.md"))):
    C = content.parse(p)
    CHS[C["n"]] = C
N = len(CHS)
TOTAL = max(CHS)
chapters_json, glossary, equations, qfiles, book_spec, spec_modules, cards_by_ch = {}, [], [], {}, [], [], {}
n_cards = n_q = n_derivs = 0
for n, C in sorted(CHS.items()):
    nn = f"{n:02d}"
    folder = CH.folder(C)
    nums = numeric.batch(n, 14, "pq")
    Q = CH.practice_questions(C, nums)
    qfiles[n] = Q
    put(f"{folder}/{nn} Source Notes.md", CH.source_page(C, TOTAL))
    put(f"{folder}/{nn} Simple Notes.md", CH.simple_page(C, TOTAL))
    put(f"{folder}/{nn} Derivations.md", CH.deriv_page(C, TOTAL))
    fc, cnt = CH.flashcards_page(C, TOTAL)
    put(f"{folder}/{nn} Flashcards.md", fc)
    put(f"{folder}/{nn} Practice Questions.md", CH.practice_page(C, TOTAL, Q))
    put(f"02 Definitions/{nn} Definitions.md", CH.defs_page(C, TOTAL))
    put(f"03 Equations/{nn} Equations.md", CH.eqns_page(C, TOTAL))
    cards_by_ch[n] = [(t, q, a) for t, tag, cs in CH.flashcard_sections(C) for q, a in cs]
    n_cards += cnt
    n_q += len(Q)
    n_derivs += len(C["derivs"])
    chapters_json[str(n)] = {"title": C["title"], "folder": folder, "mechanisms": len(C["derivs"]), "cards": cnt, "questions": len(Q), "book_answers": 0, "my_solutions": len(Q),
                             "definitions": len(C["defs"]), "equations": len(C["eqns"]), "paper": True, "simple": True, "built": BUILT}
    for t, d in C["defs"]:
        glossary.append({"id": f"{nn}-{re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')}", "chapter": n, "term": t, "def": d, "full": d, "link": f"{nn} Definitions#{t}"})
    for e in C["eqns"]:
        equations.append({"name": e["name"], "chapter": n, "latex": e["latex"], "where": e["where"], "use": e["use"], "page": f"{nn} Equations"})
    secs = []
    for sid, st in CH.sections(C):
        body = re.search(rf"^## {re.escape(sid)} .+?$(.*?)(?=^## |\Z)", C["source"], flags=re.S | re.M).group(1)
        pts = [re.sub(r"\*\*", "", re.sub(r"^\s*[-*]\s+", "", x)).strip() for x in body.split("\n") if re.match(r"^\s*[-*]\s+", x)]
        if not pts:
            pts = [x.strip() for x in re.split(r"(?<=\.)\s+", re.sub(r"\s+", " ", re.sub(r"^>.*$", "", body, flags=re.M))) if len(x.strip()) > 30][:4]
        secs.append({"id": sid, "t": st, "items": [{"t": (x[:60] + "…") if len(x) > 60 else x, "d": x, "id": f"{sid}.{i+1}"} for i, x in enumerate(pts[:8])]})
    book_spec.append({"n": n, "t": C["title"], "secs": secs, "src": f"{nn} Source Notes", "simple": f"{nn} Simple Notes"})
    for gi, (g, pts) in enumerate((x["t"], x["pts"]) for x in C["spec"]):
        spec_modules.append({"id": f"{n}.{gi+1}", "title": f"Chapter {n} · {g}", "points": [{"id": f"{n}.{gi+1}.{k+1}", "text": p, "chapters": [n], "links": [{"ch": n, "t": C["title"]}]} for k, p in enumerate(pts)]})

SUB = subtopics.Matcher(CHS)
for n, Q in qfiles.items():
    for x in Q:
        sec = SUB.best(n, x)
        if sec:
            x["sec"] = sec
    putj(f"_Data/q/{n:02d}.json", Q)
putj("_Data/chapters.json", chapters_json)
putj("_Data/fields.json", {"fields": [{"name": nm, "icon": ic, "from": a0, "to": b0} for (nm, a0, b0), ic in zip(PARTS, ["🧭", "🪐", "🌈", "🌍", "🔭", "⭐", "💥", "⚡", "🌌"])]})
SUB.tag(glossary, "chapter")
putj("_Data/glossary.json", glossary)
putj("_Data/equations.json", equations)
putj("_Data/book-spec.json", {"chapters": book_spec})
putj("_Data/spec.json", {"source": "AstroPhys learning outcomes, written for this site from Winn, Norton and Longair", "verified": BUILT, "modules": spec_modules})

# ------------------------------------------------------------------ question bank, papers, mini papers
putj("_Data/sections.json", SUB.sections_json(CHS))
QB = papers.qbank(CHS)
SUB.tag(QB, "chapter")
putj("_Data/qbank.json", QB)
PAPERS, paper_pages, minis = papers.build(CHS, TOTAL, PARTS)
for rel, txt in paper_pages.items():
    put(rel, txt)
putj("_Data/papers.json", PAPERS)
putj("_Data/minipapers.json", minis)

# ------------------------------------------------------------------ trainers
TR = trdata.build(CHS, cards_by_ch)
for k, t in TR.items():
    SUB.tag(t["items"])
    putj(f"_Data/tr/{k}.json", t)
tr_counts = {k: len(t["items"]) for k, t in TR.items()}
# item -> subtopic lookup for the Progress pages (trainer item i of trainer k is "k-i")
putj("_Data/sec-index.json", {"tr": {k: "|".join(x.get("sec") or "" for x in t["items"]) for k, t in TR.items()},
                              "qb": {q["id"]: q.get("sec") or "" for q in QB}})
pool = {"qbank": len(QB), "chq": n_q, "daily": None, "mini": len(minis), "mock": len(QB), "paper": len(PAPERS), "srs": len(equations) + len(glossary), "redo": None, "glossary": len(glossary)}
putj("_Data/trainers.json", [{"k": k, "i": i, "t": page, "p": page, "d": d, "g": g, "n": tr_counts.get(k, pool.get(k))} for k, page, i, d, g, s in TRAINERS])
putj("_Data/home.json", {"mechs": n_derivs, "mols": len(re.findall(r"\bR\(\{\s*id:", "".join(open(f, encoding="utf-8").read() for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "engine-new/astro3d/models_*.js"))))), "tables": 0, "tablesOk": 0})
putj("_Data/planets.json", potd.planets_json())
putj("_Data/objects.json", potd.objects_json())
putj("_Data/explore.json", refpages.explore_json(CHS))

# ------------------------------------------------------------------ hubs, tools, reference pages
S = {"chapters": N, "cards": n_cards, "parts": [p for p in PARTS if p[1] <= TOTAL], "defs": len(glossary), "eqns": len(equations), "derivs": n_derivs, "qbank": len(QB), "chq": n_q,
     "papers": len(PAPERS), "minis": len(minis), "spec": sum(len(m["points"]) for m in spec_modules), "tr_counts": tr_counts, "tr_about": {k: t["about"] for k, t in TR.items()},
     "paper_list": papers.list_block(PAPERS),
     "zenprog": {"trainers": [[k, page, i, d, g, tr_counts.get(k, pool.get(k)) or 0] for k, page, i, d, g, s in TRAINERS],
                 "totals": {"qbank": len(QB), "chq": n_q, "chapters": N, "papers": len(PAPERS), "minis": len(minis)}}}
for rel, txt in hubs.pages(S).items():
    put(rel, txt)
for rel, txt in refpages.pages(CHS, S).items():
    put(rel, txt)

# ------------------------------------------------------------------ engine scripts
SCR = os.path.join(OUT, "_scripts_tmp")
engine.build(SCR, {"derivs": n_derivs})
icons = json.load(open(os.path.join(SCR, "icons", "icons.json"), encoding="utf-8"))
import tricons
icons["icons"].update(tricons.NEW)
for k, page, i, d, g, s in TRAINERS:
    icons["pages"][page] = tricons.TRAINER_ICONS.get(page) or icons["pages"].get(page) or {"Recall": "zap", "Understanding": "sparkles", "Calculation": "calculator", "Exam Practice": "file-text"}[g]
assert all(v in icons["icons"] for v in icons["pages"].values() if v), [v for v in icons["pages"].values() if v not in icons["icons"]]
for page, ic in [("Physics Data Sheet", "clipboard"), ("Astrophysics Data Sheet", "clipboard"), ("Data Book", "book"), ("Planetary Data", "layers"), ("Constants and Units", "clipboard"), ("Stars and the Main Sequence", "star"), ("Galaxies and Cosmology", "layers"), ("Spectrum and Lines", "activity"), ("Derivation Index", "trending"), ("Past Papers", "file-text"),
                 ("Orbit Lab", "rotate"), ("Light Lab", "sun"), ("Star Lab", "star"), ("Stellar Death Lab", "zap"), ("High-Energy Lab", "zap"), ("Galaxy Lab", "rotate"), ("Cosmology Lab", "map")]:
    icons["pages"][page] = ic
json.dump(icons, open(os.path.join(SCR, "icons", "icons.json"), "w", encoding="utf-8"), ensure_ascii=False)
for root, dirs, fs in os.walk(SCR):
    for f in fs:
        full = os.path.join(root, f)
        put("_Scripts/" + os.path.relpath(full, SCR).replace(os.sep, "/"), open(full, "rb").read())
shutil.rmtree(SCR)

# ------------------------------------------------------------------ write vault + manifest
def fm_of(text):
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---", 4)
    out = {}
    for line in text[4:end].split("\n"):
        m = re.match(r'^([A-Za-z0-9_-]+):\s*(.*)$', line)
        if m:
            try:
                out[m.group(1)] = json.loads(m.group(2))
            except Exception:
                out[m.group(1)] = m.group(2).strip('"')
    return out


files, hashes, fms = [], {}, {}
from zen import zen_css
for rel in sorted(FILES):
    data = FILES[rel]
    if rel.endswith(".css"):
        data = zen_css(data.decode("utf-8")).encode("utf-8")
    elif rel.startswith("_Scripts/") and rel.endswith(".js"):
        # inline CSS inside the views' templates: the gold accent follows the theme accent
        data = re.sub(rb'((?:color|background|background-color|border-color|stroke|fill|--c|--a|--tc|--nc)\s*:\s*)#f5c542', rb'\1var(--oc-accent)', data)
    dst = os.path.join(V, rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, "wb").write(data)
    files.append(rel)
    hashes[rel] = hashlib.sha1(data).hexdigest()[:8]
    if rel.endswith(".md"):
        f = fm_of(data.decode("utf-8"))
        if f:
            fms[rel] = f
shutil.copytree(os.path.join(HERE, "shell-app"), os.path.join(OUT, "app"))
for f in os.listdir(os.path.join(OUT, "app")):
    if f.endswith(".css") and f not in ("zen.css", "nav.css"):
        fp = os.path.join(OUT, "app", f); css = zen_css(open(fp, encoding="utf-8").read()); open(fp, "w", encoding="utf-8").write(css)
ver = hashlib.sha1(json.dumps(hashes, sort_keys=True).encode()).hexdigest()[:10]
appver = hashlib.sha1(b"".join(open(os.path.join(r, f), "rb").read() for r, d, fs in sorted(os.walk(os.path.join(OUT, "app"))) for f in sorted(fs))).hexdigest()[:10]
man = {"v": ver, "app": appver, "built": time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime()), "files": files, "h": [hashes[f] for f in files], "fm": fms}
open(os.path.join(V, "_manifest.json"), "w", encoding="utf-8").write(json.dumps(man, ensure_ascii=False, separators=(",", ":")))
for top in ("index.html", "sw.js", "manifest.webmanifest", "404.html"):
    p = os.path.join(HERE, "shell-root", top)
    if os.path.exists(p):
        open(os.path.join(OUT, top), "w", encoding="utf-8").write(open(p, encoding="utf-8").read().replace("__VER__", ver + "-" + appver))
shutil.copytree(os.path.join(HERE, "shell-root", "icons"), os.path.join(OUT, "icons"))
open(os.path.join(OUT, ".nojekyll"), "w").write("")
print(f"chapters {N} · flashcards {n_cards} · practice questions {n_q} · qbank {len(QB)} · papers {len(PAPERS)} · minis {len(minis)} · defs {len(glossary)} · eqns {len(equations)} · derivs {n_derivs}")
print("trainers", {k: v for k, v in tr_counts.items()})
print("files", len(files), "ver", ver, appver)
