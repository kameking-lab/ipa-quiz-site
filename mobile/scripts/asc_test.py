import hashlib
import json
from pathlib import Path
import shutil
import struct
import subprocess
import tempfile
import unittest

from asc_validate import ROOT, jpeg_size, validate


def jpeg(width, height):
    # Minimal JPEG header fixture for the header parser; never an upload artifact.
    return b'\xff\xd8\xff\xc0' + struct.pack('>HBHHB', 17, 8, height, width, 3) + b'\x01\x11\x00\x02\x11\x00\x03\x11\x00\xff\xd9'


class AscValidationTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        for directory in ('fastlane/metadata', 'asc'):
            shutil.copytree(ROOT / directory, self.root / directory)
        self.directory = self.root / 'fastlane/screenshots/ja'
        self.directory.mkdir(parents=True)
        self.write_screenshots('screens')

    def write_screenshots(self, screen_key):
        config = json.loads((self.root / 'asc/capture.json').read_text())
        entries = []
        for device in config['devices']:
            for screen in config[screen_key]:
                path = self.directory / f"{screen}-{device['slug']}.jpg"
                path.write_bytes(jpeg(device['width'], device['height']))
                entries.append({'file': path.name, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
        (self.directory.parent / 'manifest.json').write_text(json.dumps({'images': entries}))

    def tearDown(self):
        self.temp.cleanup()

    def test_valid_sets(self):
        self.assertEqual(validate(True, self.root), 14)
        with self.assertRaisesRegex(ValueError, 'exactly 5'):
            validate(root=self.root, legacy_screenshots=True)
        with self.assertRaisesRegex(ValueError, 'either listing or legacy'):
            validate(True, self.root, legacy_screenshots=True)

    def use_legacy_screenshots(self):
        for image in self.directory.iterdir():
            image.unlink()
        self.write_screenshots('legacyScreens')

    def test_legacy_set_only_passes_capture_diagnostics(self):
        self.use_legacy_screenshots()
        self.assertEqual(validate(root=self.root, legacy_screenshots=True), 10)
        with self.assertRaisesRegex(ValueError, 'exactly 7'):
            validate(True, self.root)
        next(self.directory.iterdir()).unlink()
        with self.assertRaisesRegex(ValueError, 'exactly 5'):
            validate(root=self.root, legacy_screenshots=True)

    @unittest.skipUnless(shutil.which('bash'), 'The simulator capture script requires Bash')
    def test_default_capture_finishes_with_legacy_screenshots(self):
        self.use_legacy_screenshots()
        scripts = self.root / 'scripts'
        scripts.mkdir()
        for name in ('asc_capture.sh', 'asc_validate.py'):
            shutil.copy(ROOT / 'scripts' / name, scripts)
        # Stub only the macOS build and capture stages. Run the shell's real final validation.
        for name in ('asc_capture.py', 'asc_build_check.py', 'asc_diagnostics.py'):
            (scripts / name).touch()
        shell = 'uname() { echo Darwin; }; cmp() { :; }; xcodebuild() { :; }; source "$0"'
        result = subprocess.run(['bash', '-c', shell, 'scripts/asc_capture.sh'], cwd=self.root,
                                text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('10 screenshots validation PASS', result.stdout)

    def test_rejects_legacy_order_and_wrong_device_config(self):
        path = self.root / 'asc/capture.json'
        config = json.loads(path.read_text())
        for screens in (config['legacyScreens'], config['screens'][::-1], config['screens'] * 2):
            path.write_text(json.dumps(dict(config, screens=screens)))
            with self.assertRaisesRegex(ValueError, 'listing order'):
                validate(True, self.root)
        config['devices'][0]['width'] = 1320
        path.write_text(json.dumps(config))
        with self.assertRaisesRegex(ValueError, 'both iPhone sizes'):
            validate(True, self.root)

    def test_missing_frame_rejected(self):
        next(self.directory.iterdir()).unlink()
        with self.assertRaisesRegex(ValueError, 'exactly 7'):
            validate(True, self.root)

    def test_changed_image_rejected(self):
        path = next(self.directory.iterdir())
        # A valid dimension header must not permit changed bytes after capture.
        path.write_bytes(path.read_bytes()[:-2] + b'altered\xff\xd9')
        with self.assertRaisesRegex(ValueError, 'Changed image'):
            validate(True, self.root)

    def test_wrong_dimensions_rejected(self):
        next(self.directory.iterdir()).write_bytes(jpeg(1242, 2208))
        with self.assertRaisesRegex(ValueError, 'Wrong screenshot size'):
            validate(True, self.root)

    def test_credential_file_rejected(self):
        p = self.root / 'fastlane/metadata/review_information/demo_password.txt'
        p.parent.mkdir(exist_ok=True)
        p.write_text('placeholder')
        with self.assertRaisesRegex(ValueError, 'Unexpected'):
            validate(root=self.root)

    def test_keyword_bytes_rejected(self):
        (self.root / 'fastlane/metadata/ja/keywords.txt').write_text('語' * 34, encoding='utf-8')
        with self.assertRaisesRegex(ValueError, '100 UTF-8 bytes'):
            validate(root=self.root)

    def test_release_notes_are_optional_but_must_fit_the_store_limit(self):
        notes = self.root / 'fastlane/metadata/ja/release_notes.txt'
        notes.unlink(missing_ok=True)
        validate(root=self.root)
        for value in (' \n', '語' * 4001):
            with self.subTest(length=len(value)):
                notes.write_text(value, encoding='utf-8')
                with self.assertRaisesRegex(ValueError, 'Invalid length: release_notes'):
                    validate(root=self.root)

    def test_truncated_jpeg_rejected(self):
        p = next(self.directory.iterdir())
        p.write_bytes(p.read_bytes()[:-2])
        with self.assertRaises(ValueError):
            jpeg_size(p)


if __name__ == '__main__':
    unittest.main()
