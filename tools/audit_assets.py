#!/usr/bin/env python3
"""Read-only cross-page audit of local assets and JavaScript syntax."""
from __future__ import annotations

import json
import re
import subprocess
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
REPORT = ROOT / "asset-audit-report.json"
IGNORE_DIRS = {".git", ".github", "node_modules", ".venv", "venv", "dist", "build"}
TEXT_EXTS = {".html", ".htm", ".css", ".js", ".mjs"}
MEDIA_EXTS = {
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif", ".ico",
    ".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac",
    ".mp4", ".webm", ".mov", ".woff", ".woff2", ".ttf", ".otf",
}
CHECK_EXTS = TEXT_EXTS | MEDIA_EXTS | {
    ".json", ".xml", ".pdf", ".txt", ".wasm", ".map"
}
URL_ATTRS = {"src", "href", "poster", "data-src", "data-href", "xlink:href"}
URL_RE = re.compile(r"""url\(\s*['"]?([^)'"]+)['"]?\s*\)""", re.I)
JS_LITERAL_RE = re.compile(
    r"""["']([^"'\\\n]+\.(?:png|jpe?g|webp|gif|svg|avif|ico|mp3|wav|ogg|m4a|aac|flac|mp4|webm|mov|woff2?|ttf|otf|json|xml|pdf))(["'?#])""",
    re.I,
)
SKIP_PREFIXES = ("http://", "https://", "//", "data:", "blob:", "mailto:", "tel:", "javascript:", "about:")


class RefParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.refs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        data = dict(attrs)
        for key in URL_ATTRS:
            value = data.get(key)
            if value:
                if key == "href" and value.strip().startswith("#"):
                    continue
                self.refs.append(value.strip())
        srcset = data.get("srcset")
        if srcset:
            for item in srcset.split(","):
                candidate = item.strip().split()
                if candidate:
                    self.refs.append(candidate[0])


def ignored(path: Path) -> bool:
    return any(part in IGNORE_DIRS for part in path.relative_to(ROOT).parts)


def source_files() -> list[Path]:
    return [p for p in ROOT.rglob("*") if p.is_file() and p.suffix.lower() in TEXT_EXTS and not ignored(p)]


def resolve_ref(source: Path, raw: str) -> Path | None:
    raw = raw.strip().strip("'\"")
    if not raw or raw.startswith(SKIP_PREFIXES) or raw.startswith("#"):
        return None
    if unquote(raw).startswith("#"):
        return None
    parsed = urlsplit(raw)
    if parsed.scheme or parsed.netloc:
        return None
    path_text = unicodedata.normalize("NFD", unquote(parsed.path))
    if not path_text:
        return None
    if path_text.startswith("/"):
        candidate = ROOT / path_text.lstrip("/")
    else:
        candidate = source.parent / path_text
    try:
        resolved = candidate.resolve()
        resolved.relative_to(ROOT.resolve())
    except (ValueError, OSError):
        return None
    if path_text.endswith("/"):
        resolved = resolved / "index.html"
    return resolved


def main() -> int:
    missing: list[dict[str, str]] = []
    refs_by_source: dict[str, list[str]] = {}
    source_list = source_files()

    for source in source_list:
        try:
            text = source.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        refs: list[str] = []
        if source.suffix.lower() in {".html", ".htm"}:
            parser = RefParser()
            parser.feed(text)
            refs.extend(parser.refs)
        if source.suffix.lower() == ".css":
            refs.extend(URL_RE.findall(text))
        if source.suffix.lower() in {".js", ".mjs"}:
            for match in JS_LITERAL_RE.finditer(text):
                raw = match.group(1)
                # Generated download names and MIME accept strings are not local file paths.
                if raw == "BON-MUSEUM-card.png" or raw.startswith("application/"):
                    continue
                refs.append(raw)
        refs_by_source[source.relative_to(ROOT).as_posix()] = refs

        for raw in refs:
            target = resolve_ref(source, raw)
            if target is None:
                continue
            if not target.exists():
                missing.append({
                    "source": source.relative_to(ROOT).as_posix(),
                    "reference": raw,
                    "expected_path": target.relative_to(ROOT).as_posix() if target.is_relative_to(ROOT) else str(target),
                })

    js_files = [p for p in ROOT.rglob("*.js") if p.is_file() and not ignored(p)]
    js_files += [p for p in ROOT.rglob("*.mjs") if p.is_file() and not ignored(p)]
    syntax_errors: list[dict[str, str]] = []
    for js in js_files:
        result = subprocess.run(
            ["node", "--check", str(js)],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        if result.returncode:
            syntax_errors.append({
                "path": js.relative_to(ROOT).as_posix(),
                "error": (result.stderr or result.stdout).strip()[-3000:],
            })

    media_files = [
        p for p in ROOT.rglob("*")
        if p.is_file() and p.suffix.lower() in MEDIA_EXTS and not ignored(p)
    ]
    report = {
        "checked_at_utc": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
        "source_file_count": len(source_list),
        "javascript_file_count": len(js_files),
        "media_file_count": len(media_files),
        "reference_count": sum(len(v) for v in refs_by_source.values()),
        "missing_reference_count": len(missing),
        "javascript_syntax_error_count": len(syntax_errors),
        "missing_references": missing,
        "javascript_syntax_errors": syntax_errors,
        "note": "Read-only audit. It does not modify or delete website assets.",
    }
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"Sources scanned: {len(source_list)}")
    print(f"JavaScript checked: {len(js_files)}")
    print(f"Media files inventoried: {len(media_files)}")
    print(f"Local references checked: {report['reference_count']}")
    print(f"Missing references: {len(missing)}")
    print(f"JavaScript syntax errors: {len(syntax_errors)}")
    for item in missing[:100]:
        print(f"MISSING: {item['source']} -> {item['reference']} ({item['expected_path']})")
    for item in syntax_errors[:100]:
        print(f"JS ERROR: {item['path']}\n{item['error']}")
    print(f"Report: {REPORT.name}")
    return 1 if missing or syntax_errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
