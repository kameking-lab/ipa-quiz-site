"""Offline artwork and evidence checks. Never approve simulator frames here."""
import hashlib
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from PIL import Image

import asc_capture
import asc_compose as art


class CompositionTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.directory = Path(tmp.name)
        self.frame = self.directory / "frame.png"

    def test_catalog_headline_does_not_count_catalog_rows_as_qualifications(self):
        scene = art.SCENES["07-catalog"]
        self.assertNotRegex(scene.lead + scene.title, r"\d")

    def test_seven_distinct_poses_and_current_free_limits(self):
        self.assertEqual(list(art.SCENES), [
            "01-explanation", "02-listening", "03-ai", "04-free", "05-review", "06-record", "07-catalog",
        ])
        self.assertEqual(len({s.art for s in art.SCENES.values()}), 7)
        self.assertEqual(art.SCENES["02-listening"].title, "過去問を聞き流し")
        self.assertEqual(art.SCENES["03-ai"].bubble, "無料で1日3回")
        self.assertEqual(art.SCENES["04-free"].lead, "まずは1日10問")
        self.assertEqual(art.SCENES["04-free"].title, "無料で解ける")

    def test_reject_wrong_size_or_jpeg_even_when_renamed(self):
        device = art.CONFIG["devices"][0]
        for size, kind in [((1320, 2868), "PNG"), ((1206, 2622), "JPEG")]:
            Image.new("RGB", size).save(self.frame, format=kind)
            with self.assertRaisesRegex(ValueError, "native PNG"):
                art.compose(self.frame, "01-explanation", device)

    def test_both_device_sizes_keep_unobstructed_screen_center(self):
        for device in art.CONFIG["devices"]:
            size = device["width"], device["height"]
            Image.new("RGB", size, "teal").save(self.frame)
            original = art.sha(self.frame)
            for name in ("01-explanation", "02-listening", "06-record"):
                poster = art.compose(self.frame, name, device)
                self.assertEqual((poster.mode, poster.size), ("RGB", size))
                self.assertEqual(poster.getpixel((size[0] // 2, size[1] // 2)), (0, 128, 128))
                self.assertNotEqual(poster.getpixel((0, 0)), (0, 128, 128))
                self.assertEqual(original, art.sha(self.frame))

    def test_all_fourteen_records_bind_originals_and_jpegs_without_approval(self):
        def simulate(device, app, raw, routes):
            self.assertEqual(list(routes), list(art.SCENES))
            entries = []
            for name in routes:
                path = raw / f"{name}-{device['slug']}.png"
                Image.new("RGB", (device["width"], device["height"]), "white").save(path)
                entries.append({"raw_file": path.name, "readiness": "log"})
            return entries

        with patch.object(asc_capture, "ROOT", self.directory), patch.object(asc_capture, "log"), \
                patch.object(asc_capture, "run", return_value="abc123"), \
                patch.object(asc_capture, "capture_device", side_effect=simulate):
            asc_capture.capture_listing(Path("App.app"), art.CONFIG["devices"])
            with self.assertRaises(FileExistsError):
                asc_capture.capture_listing(Path("App.app"), art.CONFIG["devices"])

        output = self.directory / "build/ios106-shots"
        manifest = json.loads((output / "manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest["version"], "1.0.6")
        self.assertEqual(len({row["file"] for row in manifest["images"]}), 14)
        for row in manifest["images"]:
            self.assertTrue(row["file"].startswith(row["scene"] + "-"))
            self.assertEqual(row["visual_review"]["status"], "pending")
            self.assertIsNone(row["visual_review"]["no_loading"])
            self.assertTrue(row["visual_review"]["check"])
            self.assertEqual(row["readiness"], "log")
            self.assertEqual(row["source_png_sha256"], art.sha(output / "raw" / row["raw_file"]))
            jpeg = output / "ja" / row["file"]
            self.assertEqual(row["sha256"], hashlib.sha256(jpeg.read_bytes()).hexdigest())
            with Image.open(jpeg) as image:
                self.assertEqual(image.format, "JPEG")
                self.assertEqual(image.size, (row["width"], row["height"]))
                image.load()


if __name__ == "__main__":
    unittest.main()
