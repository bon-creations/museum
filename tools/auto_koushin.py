#!/usr/bin/env python3
"""version.txt が上がったのに 更新のきろく(koushin.html)に のっていない版を、コミットの 題から 自動で 書き足す。
- 手で書いた 記録が あれば、なにも しない(かさねて 書かない)
- いま ある いちばん 大きい 版より 新しい ものだけ 足す
"""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
import html
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
KOUSHIN = ROOT / "koushin.html"
JST = ZoneInfo("Asia/Tokyo")


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout


text = KOUSHIN.read_text(encoding="utf-8")
have = {int(v) for v in re.findall(r"<b>v(\d+)</b>", text)}
floor = max(have) if have else 0
first = re.search(r'<li data-d="[^"]+">', text)
if not first:
    raise SystemExit("koushin.html の 書き方が ちがうので なにもしません")

new = {}
for line in git("log", "-n", "60", "--format=%H|%cI|%s", "--", "version.txt").splitlines():
    sha, when, subject = line.split("|", 2)
    try:
        n = int(git("show", f"{sha}:version.txt").strip())
    except Exception:
        continue
    if n <= floor or n in have or n in new:
        continue
    body = re.sub(r"\s*\(v\d+\)\s*$", "", subject).strip()
    body = re.sub(r"^[A-Za-z]+(\([^)]*\))?!?:\s*", "", body).strip()
    if not body or body.lower().startswith(("refresh", "auto")):
        continue
    date = datetime.fromisoformat(when).astimezone(JST).date().isoformat()
    new[n] = (date, body)

if not new:
    raise SystemExit(0)

rows = ""
for n in sorted(new, reverse=True):
    date, body = new[n]
    rows += f'<li data-d="{date}"><b>v{n}</b>　{html.escape(body)}</li>\n'
text = text[: first.start()] + rows + text[first.start():]
KOUSHIN.write_text(text, encoding="utf-8")
print("added", sorted(new))
