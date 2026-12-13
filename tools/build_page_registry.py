#!/usr/bin/env python3
"""Build a deterministic inventory of every local HTML page in the museum."""
from __future__ import annotations

import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "page-registry.json"
BASE_URL = "https://bon-creations.github.io/museum/"
EXCLUDED_DIRS = {".git", ".github", "node_modules", ".venv", "venv", "dist", "build"}


def classify(path: Path) -> str:
    parts = path.parts
    name = path.name.lower()
    if "bonpedia-app" in parts or name.startswith("bp_") or name == "bonpedia.html":
        return "bonpedia"
    if "game" in parts or "games" in parts:
        return "game"
    return "museum"


def main() -> None:
    pages = []
    for path in ROOT.rglob("*.html"):
        relative = path.relative_to(ROOT)
        if any(part in EXCLUDED_DIRS for part in relative.parts):
            continue
        rel = relative.as_posix()
        pages.append({
            "path": rel,
            "url": BASE_URL + quote(rel, safe="/"),
            "category": classify(relative),
        })

    pages.sort(key=lambda item: item["path"].casefold())
    payload = {
        "schema_version": 1,
        "page_count": len(pages),
        "pages": pages,
    }
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Registered {len(pages)} HTML pages in {OUTPUT.name}")


if __name__ == "__main__":
    main()
