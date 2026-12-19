"""Offline validation, including image dimensions, complete sets and capture hashes."""
import argparse
import hashlib
import json
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parents[1]


def screenshot_config(root, *, legacy=False):
    """Use the listing for ASC checks and the legacy routes only for capture diagnostics."""
    config = json.loads((root / "asc/capture.json").read_text(encoding="utf-8"))
    screens = config["legacyScreens" if legacy else "screens"]
    devices = config["devices"]
    if legacy:
        if len(screens) != 5 or sorted(set(screens)) != screens:
            raise ValueError("Require the five distinct legacy scenes in capture order")
    elif screens != config["shots106"] or len(screens) != 7 or sorted(set(screens)) != screens:
        raise ValueError("Require the seven distinct iOS 1.0.6 scenes in listing order")
    sizes = {d["slug"]: (d["width"], d["height"]) for d in devices}
    if len(devices) != 2 or sizes != {"iphone-medium": (1206, 2622), "iphone-large": (1320, 2868)}:
        raise ValueError("Require both iPhone sizes: 1206x2622 and 1320x2868")
    return {**config, "screens": screens}


def jpeg_size(path):
    data = path.read_bytes()
    if data[:2] != b"\xff\xd8" or data[-2:] != b"\xff\xd9":
        raise ValueError("Not a complete JPEG: " + path.name)
    offset = 2
    while offset < len(data):
        if data[offset] != 255:
            raise ValueError("Invalid JPEG marker")
        while data[offset] == 255:
            offset += 1
        marker = data[offset]
        offset += 1
        if marker in (0xD8, 0xD9):
            continue
        size = struct.unpack(">H", data[offset:offset + 2])[0]
        if size < 2:
            raise ValueError("Invalid JPEG segment")
        if marker in (0xC0, 0xC1, 0xC2):
            height, width = struct.unpack(">HH", data[offset + 3:offset + 7])
            if data[offset + 7] != 3:
                raise ValueError("Screenshots must be RGB JPEG (no alpha)")
            return width, height
        if marker == 0xDA:
            break
        offset += size
    raise ValueError("JPEG dimensions missing")


def validate(screenshots=False, root=ROOT, *, legacy_screenshots=False):
    if screenshots and legacy_screenshots:
        raise ValueError("Choose either listing or legacy screenshot validation")
    metadata = root / "fastlane/metadata/ja"
    limits = {"name": 30, "subtitle": 30, "description": 4000, "promotional_text": 170}
    for field, limit in limits.items():
        value = (metadata / (field + ".txt")).read_text(encoding="utf-8").rstrip("\n")
        if not value or len(value) > limit:
            raise ValueError("Invalid length: " + field)
    keywords = (metadata / "keywords.txt").read_text(encoding="utf-8").rstrip("\n")
    if not keywords or len(keywords.encode()) > 100:
        raise ValueError("Keywords exceed 100 UTF-8 bytes")
    for field in ("privacy_url", "support_url"):
        if not (metadata / (field + ".txt")).read_text().strip().startswith("https://www.kakomon-ai.jp/"):
            raise ValueError("Unexpected URL")
    notes = (root / "asc/review-notes.ja.txt").read_text(encoding="utf-8").rstrip("\n")
    if len(notes.encode()) > 4000:
        raise ValueError("Review notes exceed 4000 UTF-8 bytes")
    # No plaintext credential/contact placeholders may leak into deliver metadata.
    allowed = {"ja/" + name + ".txt" for name in (*limits, "keywords", "support_url", "privacy_url")}
    allowed.add("primary_category.txt")
    release_notes = metadata / "release_notes.txt"
    if release_notes.is_file():
        notes_value = release_notes.read_text(encoding="utf-8").rstrip("\n")
        if not notes_value.strip() or len(notes_value) > 4000:
            raise ValueError("Invalid length: release_notes")
        allowed.add("ja/release_notes.txt")
    files = {p.relative_to(root / "fastlane/metadata").as_posix() for p in (root / "fastlane/metadata").rglob("*") if p.is_file()}
    if files != allowed:
        raise ValueError("Unexpected or missing metadata files: " + str(files.symmetric_difference(allowed)))
    if not screenshots and not legacy_screenshots:
        return
    config = screenshot_config(root, legacy=legacy_screenshots)
    directory = root / "fastlane/screenshots/ja"
    manifest = json.loads((directory.parent / "manifest.json").read_text(encoding="utf-8"))
    expected = {f"{screen}-{device['slug']}.jpg": (device["width"], device["height"])
                for screen in config["screens"] for device in config["devices"]}
    actual = {p.name for p in directory.iterdir() if p.is_file()}
    if actual != set(expected):
        raise ValueError(f"Require exactly {len(config['screens'])} screenshots in each of the two required sizes")
    entries = manifest["images"]
    if len(entries) != len(expected) or {e["file"] for e in entries} != set(expected):
        raise ValueError("Capture manifest doesn't match images")
    for entry in entries:
        path = directory / entry["file"]
        if jpeg_size(path) != expected[path.name]:
            raise ValueError("Wrong screenshot size: " + path.name)
        if hashlib.sha256(path.read_bytes()).hexdigest() != entry["sha256"]:
            raise ValueError("Changed image after capture: " + path.name)
    return len(entries)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--screenshots", action="store_true", help="validate the App Store listing")
    mode.add_argument("--legacy-screenshots", action="store_true", help="validate the legacy simulator capture only")
    args = parser.parse_args()
    count = validate(args.screenshots, legacy_screenshots=args.legacy_screenshots)
    label = "Legacy capture" if args.legacy_screenshots else "ASC metadata"
    print(label + (f" and {count} screenshots" if count else "") + " validation PASS")
