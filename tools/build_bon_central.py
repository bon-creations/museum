#!/usr/bin/env python3
"""Build free BON CENTRAL status data from repository files and Git history."""
from datetime import datetime, timezone, timedelta
from pathlib import Path
from html import unescape
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "bon-central-data.json"
JST = timezone(timedelta(hours=9))


def git(*args):
    return subprocess.run(
        ["git", *args],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
    ).stdout.strip()


def last_commit(path):
    value = git("log", "-1", "--format=%cI", "--", path)
    return datetime.fromisoformat(value).astimezone(JST).isoformat() if value else ""


novels = []
for path in sorted(ROOT.glob("novel*.html")):
    name = path.name
    html = path.read_text(encoding="utf-8")
    if re.search(r'<meta\b[^>]*name=["\']robots["\'][^>]*content=["\'][^"\']*noindex', html, re.I):
        continue
    if re.search(r'<meta\b[^>]*http-equiv=["\']refresh["\']', html, re.I):
        continue
    match = re.search(r"<title[^>]*>(.*?)</title>", html, re.I | re.S)
    title = unescape(re.sub(r"<[^>]+>", "", match.group(1))).strip() if match else name
    novels.append({"path": name, "title": title, "updated_at": last_commit(name)})

novels.sort(key=lambda row: row["updated_at"], reverse=True)

history = (ROOT / "koushin.html").read_text(encoding="utf-8")
versions = [int(x) for x in re.findall(r"<b>v(\d+)</b>", history)]
dates = re.findall(r'<time[^>]*datetime=["\'](\d{4}-\d{2}-\d{2})["\']', history)
now = datetime.now(timezone.utc).astimezone(JST)

data = {
    "site_version": (ROOT / "version.txt").read_text(encoding="utf-8").strip(),
    "novels": {
        "count": len(novels),
        "latest": novels[0] if novels else None,
        "recent": novels[:5],
    },
    "archive": {
        "version_entries": len(versions),
        "latest_version": max(versions) if versions else None,
        "latest_record_date": max(dates) if dates else "",
    },
}

generated_at = now.isoformat()
if OUTPUT.exists():
    try:
        previous = json.loads(OUTPUT.read_text(encoding="utf-8"))
        previous_data = {key: value for key, value in previous.items() if key != "generated_at"}
        if previous_data == data:
            generated_at = previous.get("generated_at", generated_at)
    except (json.JSONDecodeError, OSError, AttributeError):
        pass

payload = {"generated_at": generated_at, **data}
serialized = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != serialized:
    OUTPUT.write_text(serialized, encoding="utf-8")

print(f"BON CENTRAL data: {len(novels)} novel pages, {len(versions)} archive entries")
