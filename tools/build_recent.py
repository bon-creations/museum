#!/usr/bin/env python3
"""Build the Bonpedia homepage's recent article changes from Git history."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "bp_index.js"
OUTPUT = ROOT / "bp_recent.js"

source = INDEX.read_text(encoding="utf-8")
match = re.search(r"window\.BP_INDEX\s*=\s*(\[.*?\])\s*;", source, re.S)
if not match:
    raise SystemExit("BP_INDEX を読み取れません。")
rows = json.loads(match.group(1))
by_path = {row[0]: row for row in rows if isinstance(row, list) and len(row) >= 4}

log = subprocess.run(
    ["git", "log", "-n", "50", "--format=%H%x1f%s", "--name-only", "--", "bp_*.html"],
    cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8"
).stdout

recent = []
seen = set()
subject = ""
for line in log.splitlines():
    if "\x1f" in line:
        subject = line.split("\x1f", 1)[1].strip()
        continue
    name = line.strip()
    if not name or not name.startswith("bp_") or not name.endswith(".html") or name in seen:
        continue
    seen.add(name)
    path = ROOT / name
    if not path.is_file() or name not in by_path:
        continue
    html = path.read_text(encoding="utf-8")
    if re.search(r'<meta\b[^>]*name=["\']robots["\'][^>]*content=["\'][^"\']*noindex', html, re.I):
        continue
    if re.search(r'<meta\b[^>]*http-equiv=["\']refresh["\']', html, re.I):
        continue
    if not re.search(r'<div\b[^>]*class=["\'][^"\']*\bwp-article\b', html, re.I):
        continue
    row = by_path[name]
    title = row[1]
    description = subject if subject and re.search(r"[ぁ-んァ-ヶ一-龯]", subject) else row[3]
    description = re.sub(r"\s+", " ", description).strip()
    if len(description) > 90:
        description = description[:89].rstrip() + "…"
    recent.append({"path": name, "title": title, "summary": description})
    if len(recent) == 3:
        break

last_commit = subprocess.run(
    ["git", "log", "-1", "--format=%cI", "--", "bp_*.html"],
    cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8"
).stdout.strip()
if last_commit:
    last_updated = datetime.fromisoformat(last_commit).astimezone(ZoneInfo("Asia/Tokyo")).strftime("%Y年%-m月%-d日")
else:
    last_updated = ""

OUTPUT.write_text(
    "/* tools/build_recent.py が Git の更新履歴から生成 */\n"
    "window.BP_RECENT=" + json.dumps(recent, ensure_ascii=False, separators=(",", ":")) + ";\n"
    "window.BP_LAST_UPDATED=" + json.dumps(last_updated, ensure_ascii=False) + ";\n",
    encoding="utf-8"
)
print(f"最近の更新を {len(recent)} 件生成しました。")
print(f"Bonpedia最終更新日: {last_updated or '不明'}")
