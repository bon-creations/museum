#!/usr/bin/env python3
"""Generate the daily homepage news feed from today's update-history group."""
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from zoneinfo import ZoneInfo
import json
import re

ROOT = Path(__file__).resolve().parents[1]
HISTORY = ROOT / "koushin.html"
OUTPUT = ROOT / "daily-news.json"
TODAY = datetime.now(ZoneInfo("Asia/Tokyo")).date().isoformat()


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)

    def text(self):
        return re.sub(r"\s+", " ", " ".join(self.parts)).strip()


html = HISTORY.read_text(encoding="utf-8")
# 更新履歴の書き方: <li data-d="YYYY-MM-DD"><b>v1234</b>　本文<span class="kgo">→ <a href=..>..</a></span></li>(新しい順)
items = re.findall(r'<li data-d="(\d{4}-\d{2}-\d{2})">([\s\S]*?)</li>', html)


def build(date):
    out, seen = [], set()
    for d, item in items:
        if d != date:
            continue
        version_match = re.search(r"<b>(v\d+)</b>", item)
        version = version_match.group(1) if version_match else ""
        if version and version in seen:
            continue
        if version:
            seen.add(version)
        link_match = re.search(r'<a\b[^>]*href=["\']([^"\']+)["\']', item, re.I)
        href = link_match.group(1) if link_match else "koushin.html"
        body = re.sub(r'<span class="kgo">[\s\S]*?</span>', "", item)
        parser = TextExtractor()
        parser.feed(body)
        text = parser.text()
        if version:
            text = re.sub(r"^" + re.escape(version) + r"\s*", "", text)
        if text:
            out.append({"version": version, "text": text, "href": href})
        if len(out) >= 8:
            break
    return out


date = TODAY
entries = build(date)
if not entries and items:
    # きょうの 更新が まだ ない ときは、いちばん あたらしい 日の 更新を 出す
    date = max(d for d, _ in items)
    entries = build(date)

payload = {"date": date, "entries": entries}
OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
