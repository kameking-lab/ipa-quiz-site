"""Run the simulator journey serially and retain captures, even on test failures."""
import json
import math
import os
from pathlib import Path
import signal
import struct
import subprocess
import sys
import wave

from asc_simulators import TYPE_PREFIX, RUNTIME_PREFIX, compatible, version_number

SIZES = {
    "se": ("iPhone-SE-3rd-generation", "iPhone-SE-2nd-generation"),
    "standard": ("iPhone-17", "iPhone-16", "iPhone-15"),
    "large": ("iPhone-17-Pro-Max", "iPhone-16-Pro-Max", "iPhone-15-Pro-Max"),
}


def xcrun(*args):
    return subprocess.check_output(["xcrun", *args], text=True).strip()


def make_audio():
    root = Path("build/ios104-fixture")
    for name, length in (("sample", 28), ("full", 45)):
        # Short tones at each boundary let the simulator exercise actual background media.
        with wave.open(str(root / f"ios104-{name}.wav"), "wb") as sound:
            sound.setparams((1, 2, 8000, 0, "NONE", "not compressed"))
            sound.writeframes(b"".join(
                struct.pack("<h", int(2500 * math.sin(2 * math.pi * 440 * i / 8000)) if i % 20000 < 1000 else 0)
                for i in range(8000 * length)
            ))


def devices():
    inventory = json.loads(xcrun("simctl", "list", "-j"))
    types = {entry["identifier"]: entry for entry in inventory["devicetypes"]}
    runtimes = sorted(
        (r for r in inventory["runtimes"] if r["isAvailable"] and r["identifier"].startswith(RUNTIME_PREFIX)),
        key=lambda runtime: version_number(runtime["version"]), reverse=True,
    )
    for size, names in SIZES.items():
        pair = next(((TYPE_PREFIX + model, runtime["identifier"])
                     for runtime in runtimes for model in names
                     if TYPE_PREFIX + model in types and compatible(types[TYPE_PREFIX + model], runtime)), None)
        if pair is None:
            raise RuntimeError(f"No installed iOS runtime supports {size}: {names}")
        yield size, *pair


def run_journey(size, model, runtime):
    output = Path("build/ios104-simulator") / size
    output.mkdir(parents=True, exist_ok=False)
    udid = xcrun("simctl", "create", f"Kakomon iOS104 {size}", model, runtime)
    video = None
    result = output / "journey.xcresult"
    try:
        xcrun("simctl", "boot", udid)
        xcrun("simctl", "bootstatus", udid, "-b")
        xcrun("simctl", "ui", udid, "content_size", "accessibility-extra-extra-extra-large")
        with (output / "recording.log").open("wb") as log:
            video = subprocess.Popen(
                ["xcrun", "simctl", "io", udid, "recordVideo", "--codec=h264", str(output / "journey.mp4")],
                stdout=log, stderr=subprocess.STDOUT,
            )
            status = subprocess.call([
                "xcodebuild", "-workspace", "ios/App/App.xcworkspace", "-scheme", "Ios104Journey",
                "-configuration", "Debug", "-destination", f"platform=iOS Simulator,id={udid}",
                "-parallel-testing-enabled", "NO", "-resultBundlePath", str(result),
                "-derivedDataPath", "build/ios104-derived", "CODE_SIGNING_ALLOWED=NO",
                "SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) DEBUG IOS104_SIM", "test",
            ], env={**os.environ, "TEST_RUNNER_IOS104_MAX_TEXT": "1"})
        if result.is_dir():
            subprocess.call(["xcrun", "xcresulttool", "export", "attachments", "--path", str(result),
                             "--output-path", str(output / "images")])
        return status
    finally:
        if video is not None and video.poll() is None:
            video.send_signal(signal.SIGINT)
            try:
                video.wait(10)
            except subprocess.TimeoutExpired:
                video.terminate()
                video.wait(5)
        subprocess.call(["xcrun", "simctl", "shutdown", udid])
        subprocess.call(["xcrun", "simctl", "delete", udid])


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "--make-audio":
        make_audio()
    else:
        failures = {}
        for simulator in devices():
            try:
                if code := run_journey(*simulator):
                    failures[simulator[0]] = code
            except (OSError, subprocess.SubprocessError) as error:
                failures[simulator[0]] = str(error)
        if failures:
            print(json.dumps(failures))
            raise SystemExit(1)
