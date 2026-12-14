"""Compose 1.0.6 artwork from native frames. Only crop and scale the app screen."""
import argparse
from dataclasses import dataclass
import hashlib
import io
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT.parent / "public"
CONFIG = json.loads((ROOT / "asc/capture.json").read_text(encoding="utf-8"))
FONT = PUBLIC / "fonts/noto-sans-jp-700.woff"
STUDY = "images/home/study-room-mascots/"
MASTER = "corner"


@dataclass(frozen=True)
class Scene:
    lead: str
    title: str
    bubble: str
    light: str
    deep: str
    art: str
    # Upper part of the illustration visible above the rim, in 1320px design units.
    art_width: int
    art_x: int
    mirror: bool
    check: str
    inset: int = 55
    crop_top: float = 0


SCENES = {
    "01-explanation": Scene("解いたらすぐ", "解説が読める", "選択肢ごとに解説", "#FFE294", "#B93F21",
                            "mascot/chihuahua-guide.webp", 567, 699, True,
                            "エの正解表示、平均値・中央値の解説と選択肢ごとの解説が読める", inset=43),
    "02-listening": Scene("画面を消して", "過去問を聞き流し", "ロック画面で操作", "#FFC8D6", "#AA274A",
                          STUDY + "ap-break.webp", 765, 492, True,
                          "FP2級のページの上に問5、再生位置、一時停止、15秒戻る、次の問題と再生速度が見える",
                          inset=39, crop_top=.135),
    "03-ai": Scene("気になる点は", "AIに質問", "無料で1日3回", "#A9EADB", "#00645C",
                   "images/pet-v1/ip-puppy-petted.webp", 707, 534, True,
                   "全画面で中央値の質問と回答例、追加質問が読める"),
    "04-free": Scene("まずは1日10問", "無料で解ける", "ログイン不要", "#FFDFAD", "#AF411B",
                     "images/home/room-chihuahuas/study/sit-front.png", 553, 697, False,
                     "ログイン不要で1日10問の案内と資格選択ボタンが見える", inset=18),
    "05-review": Scene("間違えた問題を", "まとめて復習", "苦手に印をつける", "#E0D3FF", "#613C9F",
                       "mascot/chihuahua-study.webp", 552, 730, False,
                       "苦手4問のボタンと前回不正解の印が見える", inset=40),
    "06-record": Scene("毎日の学習を", "ひと目で確認", "正答率もわかる", "#C5E1FF", "#245998",
                       "mascot/chihuahua-celebrate.webp", 645, 670, False,
                       "313問、連続1日・最長5日と学習カレンダーが見える", inset=65),
    "07-catalog": Scene("学びたい資格を", "すぐ探せる", "資格名で検索", "#D5F0A6", "#28603B",
                        STUDY + "away-exam-ip.webp", 765, 673, True,
                        "検索欄に「情報」、結果に基本情報技術者が見え、見出しに資格数がない"),
}


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def mascot(scene, width):
    path = PUBLIC / scene.art
    if not path.is_file():
        # Sparse checkout omits public/images. Read only the named illustration.
        path = io.BytesIO(subprocess.check_output(["git", "show", "HEAD:public/" + scene.art], cwd=ROOT))
    with Image.open(path) as source:
        art = source.convert("RGBA")
    bounds = art.getchannel("A").point(lambda alpha: 255 if alpha > 14 else 0).getbbox()
    art = art.crop(bounds)
    if scene.mirror:
        art = ImageOps.mirror(art)
    return art.resize((width, round(art.height * width / art.width)), Image.Resampling.LANCZOS)


def compose(source, name, device):
    scene = SCENES[name]
    w, h = device["width"], device["height"]
    with Image.open(source) as frame:
        if frame.size != (w, h) or frame.format != "PNG":
            raise ValueError(f"Expected native PNG {w}x{h}, got {frame.format} {frame.size}")
        screen = frame.convert("RGB")

    def px(n):
        return round(n * w / 1320)

    canvas = Image.new("RGB", (w, h), scene.light)
    gradient = Image.linear_gradient("L").resize(canvas.size)
    canvas.paste("#FFF9ED", (0, 0, w, h), gradient.point(lambda x: x * .68))
    draw = ImageDraw.Draw(canvas, "RGBA")
    draw.ellipse(tuple(map(px, (600, 415, 2290, 2105))), fill=(255, 255, 255, 70))
    draw.ellipse(tuple(map(px, (-1100, 810, 1740, 3650))), fill=(255, 255, 255, 66))

    def lettering(text, x, y, size, limit, color, weight=2):
        stroke = px(weight)
        while True:
            font = ImageFont.truetype(str(FONT), px(size))
            box = draw.textbbox((0, 0), text, font=font, stroke_width=stroke)
            length = box[2] - box[0]
            if length <= px(limit):
                break
            size = min(size - 1, int(size * px(limit) / length))
        left = px(x) - (box[0] + box[2]) // 2
        draw.text((left, px(y) - (box[1] + box[3]) // 2), text, font=font, fill=color, stroke_width=stroke)

    lettering(scene.lead, 660, 121, 131, 1150, "#153633")
    draw.rounded_rectangle(tuple(map(px, (134, 344, 1186, 396))), px(26), "#FFFFFF")
    lettering(scene.title, 660, 307, 181, 1180, scene.deep, 3)

    top = px(884)
    dog = mascot(scene, px(scene.art_width))
    canvas.paste(dog, (px(scene.art_x), px(430)), dog)
    # The AI scene leaves room for the desk lamp and a separate example label.
    bubble_y, bubble_right = (565, 563) if name == "03-ai" else (621, 675)
    center = (57 + bubble_right) // 2
    draw.rounded_rectangle(tuple(map(px, (57, bubble_y - 93, bubble_right, bubble_y + 93))), px(95), "#FFFFFF")
    draw.polygon([(px(bubble_right + dx), px(bubble_y + dy))
                  for dx, dy in [(-57, -20), (34, 38), (-65, 45)]], "#FFFFFF")
    lettering(scene.bubble, center, bubble_y, 74, bubble_right - 123, scene.deep, 1)
    if name == "03-ai":
        draw.rounded_rectangle(tuple(map(px, (center - 121, 716, center + 121, 800))), px(42), scene.deep)
        lettering("回答例", center, 756, 50, 210, "#FFFFFF", 1)

    # The bezel is painted last, so the mascot never covers the captured pixels.
    # Account for extra line wraps on the smaller screen and crop between rows.
    medium_insets = {"01-explanation": 29, "03-ai": 82, "04-free": 60, "05-review": 55,
                     "06-record": 118, "07-catalog": 38}
    inset = medium_insets.get(name, scene.inset) if device["slug"] == "iphone-medium" else scene.inset
    inset, rim, radius = px(inset), px(23), px(159)
    sw = w - 2 * (inset + rim)
    shadow = Image.new("L", canvas.size)
    ImageDraw.Draw(shadow).rounded_rectangle((inset, top + px(22), w - inset, h + radius), radius, 90)
    canvas.paste("#162B29", (0, 0, w, h), shadow.filter(ImageFilter.GaussianBlur(px(23))))
    draw.rounded_rectangle((inset, top, w - inset - 1, h + radius), radius, "#192123", "#555E5D", px(4))
    mask = Image.new("L", (sw, h - top - rim))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, sw - 1, mask.height + radius), radius - rim, 255)
    # Preserve aspect ratio and center the listening dialog rather than its backdrop.
    first = h * scene.crop_top
    box = (0, first, w, first + mask.height * w / sw)
    canvas.paste(screen.resize(mask.size, Image.Resampling.LANCZOS, box), (inset + rim, top + rim), mask)
    return canvas


def render(raw, output):
    output.mkdir(parents=True, exist_ok=True)
    records = []
    for device in CONFIG["devices"]:
        for name in CONFIG["shots106"]:
            scene = SCENES[name]
            stem = name + "-" + device["slug"]
            source = raw / (stem + ".png")
            path = output / (stem + ".jpg")
            poster = compose(source, name, device)
            poster.save(path, quality=96, subsampling=0)
            review = dict.fromkeys(("readable_japanese", "no_loading", "no_empty_ad_slot", "no_test_ad",
                                    "no_personal_information", "correct_scene", "status_bar_0941_full",
                                    "light_standard_type", "crop_clear", "headline_clear", "no_content_obscured"), None)
            records.append({
                "file": path.name, "scene": name, "headline": [scene.lead, scene.title], "bubble": scene.bubble,
                "width": poster.width, "height": poster.height, "sha256": sha(path),
                "raw_file": source.name, "source_png_sha256": sha(source),
                "visual_review": {"status": "pending", "check": scene.check, **review},
            })
    return records


def preview(directory):
    records = render(directory / "raw", directory / "ja")
    manifest = {"capture_engine": "Chromium preview", "style": MASTER, "images": records}
    (directory / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    rows = [(directory / "previous/ja", CONFIG["legacyScreens"], "前回　5枚"),
            (directory / "ja", CONFIG["shots106"], "今回　7枚")]
    board = Image.new("RGB", (2598, 1770), "#F5F3EC")
    draw = ImageDraw.Draw(board)
    for row, (folder, slots, label) in enumerate(rows):
        y = row * 880
        x = (board.width - 366 * len(slots)) // 2
        draw.text((x + 9, y + 6), label, font=ImageFont.truetype(str(FONT), 44), fill="#163A36")
        for index, slot in enumerate(slots):
            with Image.open(folder / (slot + "-iphone-large.jpg")) as art:
                art.thumbnail((348, 760), Image.Resampling.LANCZOS)
                board.paste(art, (x + 9 + index * 366, y + 92))
    board.save(directory / "compare.png")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("preview_directory", type=Path, help="raw/ and previous/ja/ inputs")
    preview(parser.parse_args().preview_directory)
