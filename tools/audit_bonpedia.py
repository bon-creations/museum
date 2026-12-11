#!/usr/bin/env python3
"""Bonpedia health audit. Reports candidates only; never edits article content."""
from collections import Counter, defaultdict
from html import unescape
from pathlib import Path
import json
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "bp_index.js"
IDS = ROOT / "bp_ids.js"
MAP = ROOT / "bp_map.js"
def read(path):
    return path.read_text(encoding="utf-8") if path.exists() else ""

def is_published_article(path):
    source = read(path)
    if re.search(r'<meta\b[^>]*name=["\']robots["\'][^>]*content=["\'][^"\']*noindex', source, re.I):
        return False
    if re.search(r'<meta\b[^>]*http-equiv=["\']refresh["\']', source, re.I):
        return False
    return bool(re.search(r'<div\b[^>]*class=["\'][^"\']*\bwp-article\b', source, re.I))

ARTICLES = [p for p in sorted(ROOT.glob("bp_*.html")) if is_published_article(p)]

def extract_index():
    source = read(INDEX)
    rows = re.findall(r'\["(bp_[^"]+\.html)","([^"]*)","([^"]*)","([^"]*)"', source)
    return rows

def extract_object(source, name):
    match = re.search(r"window\." + re.escape(name) + r"\s*=\s*(\{.*?\})\s*;", source, re.S)
    if not match:
        return {}
    try:
        return json.loads(match.group(1))
    except json.JSONDecodeError:
        return {}

def normalize(value):
    value = unicodedata.normalize("NFKC", value)
    return re.sub(r"\s+", "", value).casefold()

rows = extract_index()
indexed = {row[0] for row in rows}
all_article_files = {p.name for p in ROOT.glob("bp_*.html")}
actual = {p.name for p in ARTICLES}
missing_index = sorted(actual - indexed)
missing_files = sorted(indexed - all_article_files)
non_article_refs = sorted((indexed & all_article_files) - actual)
titles = defaultdict(list)
for filename, title, category, summary in rows:
    titles[normalize(title)].append((filename, title))
duplicate_titles = [items for items in titles.values() if len(items) > 1]

indexed_titles = defaultdict(list)
for filename, title, category, summary in rows:
    indexed_titles[normalize(title)].append((filename, title))
duplicate_title_candidates = []
for path in ARTICLES:
    if path.name in indexed:
        continue
    source = read(path)
    h1 = re.search(r'<header\b[^>]*id=["\']top["\'][^>]*>.*?<h1\b[^>]*>(.*?)</h1>', source, re.I | re.S)
    if not h1:
        h1 = re.search(r'<h1\b[^>]*>(.*?)</h1>', source, re.I | re.S)
    if not h1:
        continue
    title = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", h1.group(1))).strip()
    matches = indexed_titles.get(normalize(title), [])
    if matches:
        duplicate_title_candidates.append((path.name, title, matches))

incoming = Counter()
for path in ARTICLES:
    source = read(path)
    body_match = re.search(r'<div class="wp-article">(.*?)(?:<nav class="wp-pn"|<footer)', source, re.S)
    body = body_match.group(1) if body_match else source
    for target in re.findall(r'href=["\'](bp_[^"\'#?]+\.html)', body):
        if target != path.name:
            incoming[target] += 1
orphans = sorted(name for name in indexed if name in actual and incoming[name] == 0)

id_map = extract_object(read(IDS), "BP_IDS")
page_map = extract_object(read(MAP), "BP_MAP")
bad_ids = sorted((key, value.split("#", 1)[0]) for key, value in id_map.items()
                 if not (ROOT / value.split("#", 1)[0]).exists())
bad_map = sorted((key, value) for key, value in page_map.items()
                 if not (ROOT / value).exists())
# Article presentation and metadata checks. These are review candidates only.
def visible_text(fragment):
    fragment = re.sub(r'<(script|style)\b[^>]*>.*?</\1\s*>', ' ', fragment, flags=re.I | re.S)
    fragment = re.sub(r'<[^>]+>', ' ', fragment)
    return re.sub(r'\s+', ' ', unescape(fragment)).strip()

index_title_by_file = {row[0]: row[1] for row in rows}
missing_h1 = []
missing_description = []
missing_breadcrumb = []
title_mismatches = []
duplicate_article_ids = []
for path in ARTICLES:
    source = read(path)
    h1 = re.search(r'<h1\b[^>]*>(.*?)</h1>', source, re.I | re.S)
    h1_text = visible_text(h1.group(1)) if h1 else ''
    if not h1_text:
        missing_h1.append(path.name)
    desc = re.search(r'<meta\b(?=[^>]*name=["\']description["\'])(?=[^>]*content=["\']([^"\']*)["\'])[^>]*>', source, re.I)
    if not desc or not desc.group(1).strip():
        missing_description.append(path.name)
    if not re.search(r'<nav\b[^>]*class=["\'][^"\']*\bwp-bc\b', source, re.I):
        missing_breadcrumb.append(path.name)
    expected = index_title_by_file.get(path.name)
    if h1_text and expected and normalize(h1_text) != normalize(expected):
        title_mismatches.append((path.name, h1_text, expected))
    ids_in_page = re.findall(r'\bid=["\']([^"\']+)["\']', source, re.I)
    repeated = sorted(value for value, count in Counter(ids_in_page).items() if count > 1)
    if repeated:
        duplicate_article_ids.append((path.name, repeated))

report = {
    "article_count": len(ARTICLES),
    "indexed_count": len(rows),
    "not_in_search_index": missing_index,
    "index_points_to_missing_files": missing_files,
    "index_points_to_non_article_files": non_article_refs,
    "duplicate_titles": duplicate_titles,
    "duplicate_title_candidates": duplicate_title_candidates,
    "orphan_candidates": orphans,
    "broken_legacy_id_targets": bad_ids,
    "broken_page_map_targets": bad_map,
    "missing_h1": missing_h1,
    "missing_description": missing_description,
    "missing_breadcrumb": missing_breadcrumb,
    "title_mismatches": title_mismatches,
    "duplicate_article_ids": duplicate_article_ids,
}
lines = [
    "# Bonpedia 自動点検レポート",
    "",
    f"- 記事ファイル: {len(ARTICLES)}",
    f"- 検索インデックス登録: {len(rows)}",
    f"- 検索インデックス未登録: {len(missing_index)}",
    f"- 存在しないファイルへの登録: {len(missing_files)}",
    f"- リダイレクト等への登録: {len(non_article_refs)}",
    f"- 題名重複候補: {len(duplicate_titles)}",
    f"- 未登録記事の題名重複候補: {len(duplicate_title_candidates)}",
    f"- 孤立記事候補: {len(orphans)}",
    f"- 古いIDリンクの不正な転送先: {len(bad_ids)}",
    f"- ページ対応表の不正な転送先: {len(bad_map)}",
    f"- H1がない記事: {len(missing_h1)}",
    f"- descriptionがない記事: {len(missing_description)}",
    f"- パンくずがない記事: {len(missing_breadcrumb)}",
    f"- 検索題名とH1の不一致: {len(title_mismatches)}",
    f"- 重複IDがある記事: {len(duplicate_article_ids)}",
]
def section(title, items, render=str):
    lines.extend(["", f"## {title}"])
    if not items:
        lines.append("- なし")
    else:
        lines.extend("- " + render(item) for item in items)

section("検索インデックス未登録", missing_index)
section("存在しないファイルへの登録", missing_files)
section("リダイレクト等への登録", non_article_refs)
section("題名重複候補", duplicate_titles,
        lambda group: " / ".join(f"{title} ({file})" for file, title in group))
section("未登録記事の題名重複候補", duplicate_title_candidates,
        lambda item: f"{item[1]} ({item[0]}) → " + " / ".join(file for file, title in item[2]))
section("孤立記事候補", orphans)
section("古いIDリンクの不正な転送先", bad_ids, lambda item: f"{item[0]} → {item[1]}")
section("ページ対応表の不正な転送先", bad_map, lambda item: f"{item[0]} → {item[1]}")
section("H1がない記事", missing_h1)
section("descriptionがない記事", missing_description)
section("パンくずがない記事", missing_breadcrumb)
section("検索題名とH1の不一致", title_mismatches,
        lambda item: f"{item[0]}: H1「{item[1]}」 / 検索「{item[2]}」")
section("重複IDがある記事", duplicate_article_ids,
        lambda item: f"{item[0]}: " + ", ".join(item[1]))

summary = "\n".join(lines) + "\n"
print(summary)
summary_path = ROOT / "bonpedia-audit-report.md"
summary_path.write_text(summary, encoding="utf-8")
if "GITHUB_STEP_SUMMARY" in __import__("os").environ:
    with open(__import__("os").environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as stream:
        stream.write(summary)
(ROOT / "bonpedia-audit-report.json").write_text(
    json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
)
