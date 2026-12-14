"""Page helpers: the same page shapes OrgChem's vault uses (site bar, breadcrumbs, tabs, dataviewjs blocks)."""
import json

SITE_NAME = "AstroPhys"
LOGO = "✦ AstroPhys"
SEARCH_PH = "Search chapters, definitions, equations…"
NAV = [("Chapters", "Chapters"), ("Trainers", "Trainers"), ("Look Up", "Look Up"), ("3D Models", "3D"),
       ("Explore", "Explore"), ("Exam Prep", "Exams"), ("Progress", "Progress")]


def j(o):
    return json.dumps(o, ensure_ascii=False)


def fm(cssclasses, tags, **extra):
    lines = ["---", f"cssclasses: {j(cssclasses)}"]
    for k, v in extra.items():
        lines.append(f"{k}: {j(v)}")
    lines.append(f"tags: {j(tags)}")
    lines.append("---")
    return "\n".join(lines) + "\n"


def site(active=None):
    parts = [f"[[00 Home|{LOGO}]]", f"[[Search|{SEARCH_PH}]]"]
    for page, label in NAV:
        link = f"[[{page}|{label}]]"
        parts.append(f"**{link}**" if page == active else link)
    return "> [!site]\n> " + " ".join(parts) + "\n"


def dv(script, args=None, raw=None):
    if raw is not None:
        call = f'await dv.view("_Scripts/{script}", {raw})'
    elif args is None:
        call = f'await dv.view("_Scripts/{script}")'
    else:
        call = f'await dv.view("_Scripts/{script}", {j(args)})'
    return ("```dataviewjs\nif (!window.ocMathObs) { try { await dv.view(\"_Scripts/math\"); } catch (e) {} }\n"
            + call + "\n```\n")


def back(crumbs):
    return dv("back", {"crumbs": crumbs})


def subnav(items, active):
    """items: [(page, label)]; active label is bold and unlinked (OrgChem style)."""
    out = []
    for page, label in items:
        out.append(f"**{label}**" if label == active else f"[[{page}|{label}]]")
    return "> [!subnav]\n> " + " ".join(out) + "\n"


def lede(text):
    return "> [!lede]\n> " + text + "\n"


def about(text):
    return "> [!about]- How this page works\n> " + text.replace("\n", "\n> ") + "\n"


def pagefoot(items):
    return "> [!pagefoot]\n> " + " ".join(f"[[{p}|{l}]]" for p, l in items) + "\n"


def cards(items):
    return dv("cards", {"items": items})


def join(*blocks):
    return "\n".join(b.rstrip("\n") + "\n" for b in blocks if b)
