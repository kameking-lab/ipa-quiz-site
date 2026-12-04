"""Run the simulator journey serially and retain captures, even on test failures."""
import argparse
from collections import deque
import json
import math
import os
from pathlib import Path
import re
import signal
import struct
import subprocess
from threading import Event, Thread
import wave

from asc_simulators import TYPE_PREFIX, RUNTIME_PREFIX, compatible, version_number

SIZES = {
    "se": ("iPhone-SE-3rd-generation", "iPhone-SE--2nd-generation-", "iPhone-SE-2nd-generation"),
    "standard": ("iPhone-17", "iPhone-16", "iPhone-15"),
    "large": ("iPhone-18-Pro-Max", "iPhone-17-Pro-Max", "iPhone-16-Pro-Max", "iPhone-15-Pro-Max"),
}


def xcrun(*args):
    return subprocess.check_output(["xcrun", *args], text=True, timeout=120).strip()


def make_audio():
    root = Path("build/ios104-fixture")
    for name, length in (("sample", 28), ("full", 60)):
        # Short tones at each boundary let the simulator exercise actual background media.
        with wave.open(str(root / f"ios104-{name}.wav"), "wb") as sound:
            sound.setparams((1, 2, 8000, 0, "NONE", "not compressed"))
            sound.writeframes(b"".join(
                struct.pack("<h", int(2500 * math.sin(2 * math.pi * 440 * i / 8000)) if i % 20000 < 1000 else 0)
                for i in range(8000 * length)
            ))


def devices(sizes):
    inventory = json.loads(xcrun("simctl", "list", "-j"))
    types = {entry["identifier"]: entry for entry in inventory["devicetypes"]}
    # StoreKit Test configuration updates fail on the installed iOS 26.5
    # runtime. Keep iOS 27 runtimes eligible on the matching Xcode runner.
    def runtime_priority(runtime):
        version = version_number(runtime["version"])
        return runtime["version"] == "26.2" or version >= version_number("27.0"), version

    runtimes = sorted(
        (r for r in inventory["runtimes"] if r["isAvailable"] and r["identifier"].startswith(RUNTIME_PREFIX)),
        key=runtime_priority, reverse=True,
    )
    for size in sizes:
        names = SIZES[size]
        pair = next(((TYPE_PREFIX + model, runtime["identifier"])
                     for runtime in runtimes for model in names
                     if TYPE_PREFIX + model in types and compatible(types[TYPE_PREFIX + model], runtime)), None)
        if pair is None:
            raise RuntimeError(f"No installed iOS runtime supports {size}: {names}")
        yield size, *pair


def run_logged(path, command, timeout, env=None):
    print(f"{command[-1]} → {path}", flush=True)
    try:
        with path.open("wb") as log:
            return subprocess.run(command, env=env, stdout=log, stderr=subprocess.STDOUT, timeout=timeout).returncode
    finally:
        with path.open("rb") as log:
            for line in deque(log, maxlen=50):
                print(line.decode(errors="replace"), end="", flush=True)


def capture_stages(test_log, output, udid, done, captures):
    images = output / "screenshots"
    images.mkdir()
    marker = re.compile(r"\bIOS104_SCREENSHOT ([0-9]{2}[a-z]?-[a-z0-9-]+)\b")
    with test_log.open(encoding="utf-8", errors="replace") as activity, (output / "screenshots.log").open("wb") as log:
        while True:
            line = activity.readline()
            if not line:
                if done.wait(0.1):
                    break
                continue
            if match := marker.search(line):
                stage = match[1]
                path = images / f"{stage}.png"
                try:
                    result = subprocess.run(["xcrun", "simctl", "io", udid, "screenshot", str(path)],
                                            stdout=log, stderr=subprocess.STDOUT, timeout=8)
                    captures[stage] = result.returncode == 0 and path.is_file() and path.stat().st_size > 0
                except (OSError, subprocess.TimeoutExpired) as error:
                    log.write(f"{stage}: {error}\n".encode())
                    captures[stage] = False


def run_journey(size, model, runtime):
    output = Path("build/ios104-simulator") / size
    output.mkdir(parents=True, exist_ok=False)
    print(f"{size}: {model}, {runtime}", flush=True)
    udid = xcrun("simctl", "create", f"Kakomon iOS104 {size}", model, runtime)
    video = None
    result = output / "journey.xcresult"
    command = [
        "xcodebuild", "-workspace", "ios/App/App.xcworkspace", "-scheme", "Ios104Journey",
        "-configuration", "Debug", "-destination", f"platform=iOS Simulator,id={udid}",
        "-parallel-testing-enabled", "NO", "-derivedDataPath", "build/ios104-derived", "CODE_SIGNING_ALLOWED=NO",
        "SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) DEBUG IOS104_SIM",
    ]
    try:
        xcrun("simctl", "boot", udid)
        status = run_logged(output / "xcodebuild.log", [*command,
                            "-resultBundlePath", str(output / "build.xcresult"), "build-for-testing"], timeout=900)
        if status:
            return status
        subprocess.run(["xcrun", "simctl", "bootstatus", udid, "-b"], check=True, timeout=300)
        xcrun("simctl", "ui", udid, "content_size", "accessibility-extra-extra-extra-large")
        xcrun("simctl", "ui", udid, "appearance", "dark")
        with (output / "recording.log").open("wb") as log:
            video = subprocess.Popen(
                ["xcrun", "simctl", "io", udid, "recordVideo", "--codec=h264", str(output / "journey.mp4")],
                stdout=log, stderr=subprocess.STDOUT,
            )
        test_log = output / "test.log"
        test_log.touch()
        done = Event()
        captures = {}
        reader = Thread(target=capture_stages, args=(test_log, output, udid, done, captures), daemon=True)
        reader.start()
        try:
            status = run_logged(test_log, [*command, "-resultBundlePath", str(result), "test-without-building"],
                                timeout=900, env={**os.environ, "TEST_RUNNER_IOS104_MAX_TEXT": "1"})
        finally:
            done.set()
            reader.join(timeout=15)
        if status == 0 and (reader.is_alive() or "17-online-resumed" not in captures or not all(captures.values())):
            print(f"Missing or failed stage screenshots: {captures}", flush=True)
            status = 1
        if result.is_dir():
            summary_path = output / "summary.json"
            with summary_path.open("w") as summary:
                summary_status = subprocess.call(["xcrun", "xcresulttool", "get", "test-results", "summary",
                                                  "--path", str(result)], stdout=summary)
            if summary_status == 0:
                summary = json.loads(summary_path.read_text())
                for failure in summary.get("testFailures", []):
                    print(failure["failureText"], flush=True)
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
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--make-audio", action="store_true")
    mode.add_argument("--size", choices=SIZES)
    args = parser.parse_args()
    if args.make_audio:
        make_audio()
    else:
        failures = {}
        for simulator in devices((args.size,) if args.size else SIZES):
            try:
                if code := run_journey(*simulator):
                    failures[simulator[0]] = code
            except (OSError, subprocess.SubprocessError) as error:
                failures[simulator[0]] = str(error)
        if failures:
            print(json.dumps(failures))
            raise SystemExit(1)
