#!/usr/bin/env python3
"""Conservative image optimization for the BON CREATIONS static site."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from io import BytesIO
import os
import re

from PIL import Image

ROOT = Path(".")
SITE_KIND = os.environ.get("SITE_KIND", "museum")
MAX_EDGE = 2560
MIN_BYTES = 180_000
saved_total = 0
changed = 0
scanned = 0

def optimize(path: Path) -> int:
    global scanned
    scanned += 1
    original = path.stat().st_size
    try:
        with Image.open(path) as source:
            if getattr(source, "is_animated", False):
                return 0
            width, height = source.size
            if original < MIN_BYTES and max(width, height) <= MAX_EDGE:
                return 0
            image = source.copy()
            if max(width, height) > MAX_EDGE:
                scale = MAX_EDGE / max(width, height)
                size = (max(1, round(width * scale)), max(1, round(height * scale)))
                if image.mode == "P":
                    image = image.convert("RGBA" if "transparency" in source.info else "RGB")
                image = image.resize(size, Image.Resampling.LANCZOS)

            fmt = source.format
            options = {}
            if fmt == "PNG":
                if image.mode not in ("1", "L", "LA", "P", "RGB", "RGBA", "I", "I;16"):
                    image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
                options = {"format": "PNG", "optimize": True, "compress_level": 9}
            elif fmt == "JPEG":
                if image.mode not in ("RGB", "L"):
                    image = image.convert("RGB")
                options = {"format": "JPEG", "quality": 90, "optimize": True, "progressive": True}
                if source.info.get("exif"):
                    options["exif"] = source.info["exif"]
            elif fmt == "WEBP":
                if image.mode not in ("RGB", "RGBA"):
                    image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
                options = {"format": "WEBP", "quality": 90, "method": 6}
            else:
                return 0

            if source.info.get("icc_profile"):
                options["icc_profile"] = source.info["icc_profile"]
            output = BytesIO()
            image.save(output, **options)
            data = output.getvalue()
            if len(data) >= original * 0.98:
                return 0
            path.write_bytes(data)
            return original - len(data)
    except Exception as exc:
        print(f"SKIP {path}: {exc}")
        return 0

for path in ROOT.rglob("*"):
    if not path.is_file() or any(part in {".git", ".github", ".venv", "node_modules"} for part in path.parts):
        continue
    if path.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
        continue
    reduction = optimize(path)
    if reduction:
        changed += 1
        saved_total += reduction
        print(f"OPTIMIZED {path}: -{reduction:,} bytes")

print(f"Scanned {scanned} images; optimized {changed}; saved {saved_total:,} bytes.")

if not changed:
    print("No worthwhile image changes; version and history remain untouched.")
    raise SystemExit(0)

version_path = ROOT / "version.txt"
version_text = version_path.read_text(encoding="utf-8").strip()
if not version_text.isdigit():
    raise SystemExit("version.txt must contain digits only.")
new_version = int(version_text) + 1
version_path.write_text(str(new_version), encoding="utf-8")

today = datetime.now(ZoneInfo("Asia/Tokyo")).date()
date_key = today.strftime("%Y%m%d")
date_label = today.strftime("%Y/%m/%d")
index_path = ROOT / "index.html"
index = index_path.read_text(encoding="utf-8")
index, n = re.subn(
    r'(<meta\s+name="site-version"\s+content=")' + r'\d{8}-\d+(")',
    lambda m: m.group(1) + f"{date_key}-{new_version:04d}" + m.group(2),
    index,
    count=1,
)
if n != 1:
    raise SystemExit("Could not update the site-version meta tag.")
index_path.write_text(index, encoding="utf-8")

if SITE_KIND == "museum":
    history_path = ROOT / "koushin.html"
    history = history_path.read_text(encoding="utf-8")
    marker = f'<li><time datetime="{today.isoformat()}">{date_label}</time><ul class="sub">'
    if marker not in history:
        raise SystemExit("Today's museum history group was not found.")
    entry = (
        f'<li><b>v{new_version}</b>　画像を軽量化し、博物館の表示を軽くしたぞ。'
        f'透過や見た目を保ちながら、容量の大きな画像を中心に最適化したのだ。 '
        f'<span class="kgo">→ <a href="index.html">博物館トップ</a></span></li>'
    )
    history = history.replace(marker, marker + entry, 1)
    history, n = re.subn(r'<small>\((\d+)件\)</small>', lambda m: f'<small>({int(m.group(1)) + 1}件)</small>', history, count=1)
    if n != 1:
        raise SystemExit("Could not update the museum history count.")
    history_path.write_text(history, encoding="utf-8")
else:
    history_path = ROOT / "bp_koushin.html"
    history = history_path.read_text(encoding="utf-8")
    marker = '<div class="bp-history">'
    if marker not in history:
        raise SystemExit("Bonpedia history container was not found.")
    entry = (
        f'<article class="entry"><time datetime="{today.isoformat()}">{today.year}年{today.month}月{today.day}日</time>'
        f'<p><b>v{new_version}</b> 画像を軽量化し、ボンペディアの表示を軽くしたぞ。'
        f'透過や見た目を保ちながら、容量の大きな画像を中心に最適化したのだ。</p>'
        f'<p><a href="bonpedia.html">Bonpedia</a></p></article>'
    )
    history = history.replace(marker, marker + entry, 1)
    history_path.write_text(history, encoding="utf-8")

print(f"Updated site version to {new_version}.")
