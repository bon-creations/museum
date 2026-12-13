#!/usr/bin/env python3
"""Build a deterministic page registry and searchable text index for the museum."""
from __future__ import annotations

import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
REGISTRY_OUTPUT = ROOT / "page-registry.json"
SEARCH_OUTPUT = ROOT / "search-index.json"
BASE_URL = "https://bon-creations.github.io/museum/"
EXCLUDED_DIRS = {".git", ".github", "node_modules", ".venv", "venv", "dist", "build"}
SKIP_TAGS = {"script", "style", "noscript", "svg", "nav", "footer", "template"}


def classify(path: Path) -> str:
    parts = path.parts
    name = path.name.lower()
    if "bonpedia-app" in parts or name.startswith("bp_") or name == "bonpedia.html":
        return "bonpedia"
    if "game" in parts or "games" in parts:
        return "game"
    return "museum"


class VisibleText(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.skip_depth = 0
        self.title_depth = 0
        self.title_parts: list[str] = []
        self.text_parts: list[str] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in SKIP_TAGS:
            self.skip_depth += 1
        if tag == "title":
            self.title_depth += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in SKIP_TAGS and self.skip_depth:
            self.skip_depth -= 1
        if tag == "title" and self.title_depth:
            self.title_depth -= 1

    def handle_data(self, data: str) -> None:
        value = re.sub(r"\s+", " ", data).strip()
        if not value:
            return
        if self.title_depth:
            self.title_parts.append(value)
        if not self.skip_depth:
            self.text_parts.append(value)


def extract_page(path: Path) -> dict:
    parser = VisibleText()
    try:
        parser.feed(path.read_text(encoding="utf-8", errors="replace"))
    except OSError:
        return {}
    title = " ".join(parser.title_parts).strip() or path.stem
    body = re.sub(r"\s+", " ", " ".join(parser.text_parts)).strip()
    return {"title": title[:240], "text": body[:12000]}


def main() -> None:
    pages = []
    search_pages = []
    for path in ROOT.rglob("*.html"):
        relative = path.relative_to(ROOT)
        if any(part in EXCLUDED_DIRS for part in relative.parts):
            continue
        rel = relative.as_posix()
        url = BASE_URL + quote(rel, safe="/")
        category = classify(relative)
        pages.append({"path": rel, "url": url, "category": category})
        extracted = extract_page(path)
        if extracted:
            search_pages.append({
                "path": rel, "url": url, "category": category,
                "title": extracted["title"], "text": extracted["text"],
            })

    pages.sort(key=lambda item: item["path"].casefold())
    search_pages.sort(key=lambda item: item["path"].casefold())
    registry = {"schema_version": 1, "page_count": len(pages), "pages": pages}
    search_index = {
        "schema_version": 1,
        "page_count": len(search_pages),
        "generated_from": "local HTML pages",
        "pages": search_pages,
    }
    REGISTRY_OUTPUT.write_text(json.dumps(registry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    SEARCH_OUTPUT.write_text(json.dumps(search_index, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Registered {len(pages)} HTML pages; indexed {len(search_pages)} searchable pages.")


if __name__ == "__main__":
    main()
