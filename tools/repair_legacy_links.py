from pathlib import Path

# Replace obsolete Bonpedia fragments with the current article anchors.
REPLACEMENTS = {
    "bp_w16.html#g16-index": "bp_w16.html#w16-index",
    "bp_w16.html#g16-travel": "bp_w16.html#w16-transport",
    "bp_w16.html#g16-school": "bp_w16.html#w16-school",
    "bp_w16.html#g16-med": "bp_w16.html#w16-health",
    "bp_w9.html#g9-tokyo": "bp_w9.html#w9-capital",
    "bp_w9.html#g9-chikei": "bp_w9.html#w9-capital",
    "bp_w22.html#g22-bolu": "bp_g22-bolu.html",
    "bp_w22.html#g22-bontai": "bp_g22-bontai.html",
}

changed = []
for path in Path(".").glob("*.html"):
    original = path.read_text(encoding="utf-8")
    updated = original
    for old, new in REPLACEMENTS.items():
        updated = updated.replace(old, new)
    if updated != original:
        path.write_text(updated, encoding="utf-8")
        changed.append(path.name)

print("Repaired", len(changed), "files")
for name in changed:
    print("-", name)
