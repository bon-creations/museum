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
groups = re.findall(
    r'<li>\s*<time datetime="(\d{4}-\d{2}-\d{2})">[\s\S]*?</time>\s*'
    r'<ul class="sub">([\s\S]*?)</ul>\s*</li>',
    html,
)
entries = []
for date, body in groups:
    if date != TODAY:
        continue
    seen = set()
    for item in re.findall(r"<li>([\s\S]*?)</li>", body):
        version_match = re.search(r"<b>(v\d+)</b>", item)
        version = version_match.group(1) if version_match else ""
        if version and version in seen:
            continue
        if version:
            seen.add(version)
        parser = TextExtractor()
        parser.feed(item)
        text = parser.text()
        if version:
            text = re.sub(r"^" + re.escape(version) + r"\s*", "", text)
        link_match = re.search(r'<a\b[^>]*href=["\']([^"\']+)["\']', item, re.I)
        href = link_match.group(1) if link_match else "koushin.html"
        if text:
            entries.append({"version": version, "text": text, "href": href})
        if len(entries) >= 8:
            break
    break

payload = {"date": TODAY, "entries": entries}
OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Daily news for {TODAY}: {len(entries)} entries")
