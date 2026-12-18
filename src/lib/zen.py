"""Theme pass for the StudyZen redesign: hard-coded dark-theme colours in CSS become variables,
so one stylesheet (app/zen.css) can switch the whole site between light and dark.
Only declarations are touched; custom-property definitions (--x: ...) are left alone."""
import re

DECL = re.compile(r'(?<![\w-])([a-zA-Z-]+)(\s*:\s*)([^;{}]+)')
WHITE = re.compile(r'rgba\(\s*255\s*,\s*255\s*,\s*255\s*,')
GOLD_RGB = re.compile(r'245\s*,\s*197\s*,\s*66')
HEX = {
    # page backgrounds
    "#0f1117": "var(--background-primary)", "#12151c": "var(--background-primary)", "#0c0e13": "var(--background-primary)",
    # card surfaces
    "#161a23": "var(--s-card)", "#14171f": "var(--s-card)", "#1c2029": "var(--s-card)", "#1b2030": "var(--s-card-h)", "#222733": "var(--s-card-h)",
    # text greys and lines
    "#e6e8ee": "var(--text-normal)", "#dadada": "var(--text-normal)", "#c3c8d4": "var(--text-normal)",
    "#9aa3b2": "var(--text-muted)", "#a3abb9": "var(--text-muted)", "#8b93a3": "var(--text-muted)",
    "#6b7386": "var(--text-faint)", "#7d8595": "var(--text-faint)",
    "#2d3340": "var(--s-line)",
    "#151922": "var(--s-card)", "#1a1f2a": "var(--s-card)", "#10131b": "var(--background-primary)", "#0f1219": "var(--background-primary)", "#0e1117": "var(--background-primary)",
    "#2b313d": "var(--s-card-h)", "#3a4252": "var(--s-card-h)", "#1b2233": "var(--s-card-h)", "#8b93a7": "var(--text-muted)",
}
TEXT_HEX = {"#2dd4bf": "var(--z-good)", "#4ade80": "var(--z-good)", "#34d399": "var(--z-good)", "#fb7185": "var(--z-bad)", "#ff6b78": "var(--z-bad)"}
WHITE8 = re.compile(r'#ffffff([0-9a-f]{2})\b', re.I)
DARKBG = re.compile(r'rgba\(\s*18\s*,\s*21\s*,\s*28\s*,')
BLACK = re.compile(r'rgba\(\s*0\s*,\s*0\s*,\s*0\s*,')
DARK_INK = re.compile(r'#(?:111|111111|0f1117|14171f|0b0d12|0b0d14|1a1a1a|1b1405)\b', re.I)


ACCENT_BG = re.compile(r'background[^:;{}]*:[^;{}]*(#f5c542|--oc-accent\b|--oc-gold\b|--interactive-accent\b|--ot-accent\b|--[a-z]+-acc\b|245\s*,\s*197\s*,\s*66\s*\))', re.I)


def _val(prop, val, on_accent=False):
    p = prop.lower()
    if p.startswith("--") or p in ("src", "content", "font-family", "grid-template-areas"):
        return val
    if p == "color" or p.endswith("-color") and "background" not in p and "border" not in p:
        if on_accent:
            val = DARK_INK.sub("var(--text-on-accent)", val)
        for h, v in TEXT_HEX.items():
            val = re.sub(re.escape(h) + r'\b', v, val, flags=re.I)
    val = re.sub(r'#f5c542\b', "var(--oc-accent)", val, flags=re.I)
    val = GOLD_RGB.sub("var(--oc-accent-rgb)", val)
    val = WHITE.sub("rgba(var(--ink-rgb),", val)
    val = WHITE8.sub(lambda m: f"rgba(var(--ink-rgb), {int(m.group(1), 16) / 255:.3f})", val)
    val = DARKBG.sub("rgba(var(--bg-rgb),", val)
    if p not in ("box-shadow", "text-shadow", "filter") and "shadow" not in p:
        val = BLACK.sub("rgba(var(--shade-rgb),", val)
    for h, v in HEX.items():
        val = re.sub(re.escape(h) + r'\b', v, val, flags=re.I)
    return val


def _block(body):
    acc = bool(ACCENT_BG.search(body))
    return DECL.sub(lambda m: m.group(1) + m.group(2) + _val(m.group(1), m.group(3), acc), body)


def zen_css(text):
    """Re-colour every declaration block; dark text becomes var(--text-on-accent) only in blocks
    whose background is the accent (so it turns white on purple, but stays dark on other chips)."""
    return re.sub(r'\{([^{}]*)\}', lambda m: "{" + _block(m.group(1)) + "}", text)
