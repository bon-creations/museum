#!/usr/bin/env python3
"""Add newly published Bonpedia article pages to BP_INDEX without rewriting existing entries."""
from html import unescape
from pathlib import Path
import json
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "bp_index.js"

def read(path):
    return path.read_text(encoding="utf-8")

def text_of(fragment):
    fragment = re.sub(r"<script\b[^>]*>.*?</script\s*>", " ", fragment, flags=re.I | re.S)
    fragment = re.sub(r"<style\b[^>]*>.*?</style\s*>", " ", fragment, flags=re.I | re.S)
    fragment = re.sub(r"<[^>]+>", " ", fragment)
    fragment = unescape(fragment)
    return re.sub(r"\s+", " ", fragment).strip()

source = read(INDEX)
match = re.search(r"window\.BP_INDEX\s*=\s*(\[.*?\])\s*;", source, re.S)
if not match:
    raise SystemExit("BP_INDEX の配列を読み取れません。既存ファイルは変更していません。")

rows = json.loads(match.group(1))
known = {row[0] for row in rows if isinstance(row, list) and row}
def normalize_title(value):
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", value)).casefold()
known_titles = {normalize_title(row[1]) for row in rows if isinstance(row, list) and len(row) > 1}
added = []
duplicate_candidates = []

for path in sorted(ROOT.glob("bp_*.html")):
    if path.name in known:
        continue
    html = read(path)
    # Redirect/retired pages are not new encyclopedia articles.
    if re.search(r'<meta\b[^>]*name=["\']robots["\'][^>]*content=["\'][^"\']*noindex', html, re.I):
        continue
    if re.search(r'<meta\b[^>]*http-equiv=["\']refresh["\']', html, re.I):
        continue
    if not re.search(r'<div\b[^>]*class=["\'][^"\']*\bwp-article\b', html, re.I):
        continue

    h1 = re.search(r'<header\b[^>]*id=["\']top["\'][^>]*>.*?<h1\b[^>]*>(.*?)</h1>', html, re.I | re.S)
    if not h1:
        h1 = re.search(r'<h1\b[^>]*>(.*?)</h1>', html, re.I | re.S)
    if not h1:
        continue
    title = text_of(h1.group(1))
    if not title:
        continue
    normalized_title = normalize_title(title)
    if normalized_title in known_titles:
        duplicate_candidates.append((path.name, title))
        continue

    desc = re.search(r'<meta\b[^>]*name=["\']description["\'][^>]*content=["\']([^"\']*)["\']', html, re.I)
    summary = unescape(desc.group(1)).strip() if desc else ""
    if not summary:
        first_p = re.search(r'<div\b[^>]*class=["\'][^"\']*\bwp-article\b[^>]*>.*?<p\b[^>]*>(.*?)</p>', html, re.I | re.S)
        summary = text_of(first_p.group(1)) if first_p else title
    summary = re.sub(r"\s+", " ", summary).strip()

    category = "未分類・要確認"
    breadcrumb = re.search(r'<nav\b[^>]*class=["\'][^"\']*\bwp-bc\b[^"\']*["\'][^>]*>(.*?)</nav>', html, re.I | re.S)
    if breadcrumb:
        links = re.findall(r'<a\b[^>]*>(.*?)</a>', breadcrumb.group(1), re.I | re.S)
        if len(links) >= 2:
            candidate = text_of(links[1])
            if candidate and candidate != "Bonpedia":
                category = candidate

    rows.append([path.name, title, category, summary])
    known.add(path.name)
    known_titles.add(normalized_title)
    added.append(path.name)

if duplicate_candidates:
    print("題名が既存記事と重なるため、検索登録を保留:")
    for name, title in duplicate_candidates:
        print(" - " + name + ": " + title)

if added:
    encoded = json.dumps(rows, ensure_ascii=False, separators=(",", ":"))
    new_source = source[:match.start(1)] + encoded + source[match.end(1):]
    INDEX.write_text(new_source, encoding="utf-8")
    print("検索インデックスに追加:")
    for name in added:
        print(" - " + name)
else:
    print("新規登録対象の記事はありません。BP_INDEX は変更していません。")
