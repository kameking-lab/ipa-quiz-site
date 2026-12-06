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
import time
import wave

from asc_simulators import TYPE_PREFIX, RUNTIME_PREFIX, compatible, version_number

SIZES = {
    "se": ("iPhone-SE-3rd-generation", "iPhone-SE--2nd-generation-", "iPhone-SE-2nd-generation"),
    "standard": ("iPhone-17", "iPhone-16", "iPhone-15"),
    "large": ("iPhone-18-Pro-Max", "iPhone-17-Pro-Max", "iPhone-16-Pro-Max", "iPhone-15-Pro-Max"),
}
NOTICE_FRAMES = {"18-update-available", "19-update-dismissed", "20-update-relaunched",
                 "21-update-same", "22-update-failure"}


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


def stop_recording(video):
    if video.poll() is None:
        video.send_signal(signal.SIGINT)
        try:
            video.wait(15)
        except subprocess.TimeoutExpired:
            video.terminate()
            video.wait(5)


def capture_stages(test_log, output, started_at):
    marker = re.compile(r"\bIOS104_SCREENSHOT ([0-9]{2}[a-z]?-[a-z0-9-]+) ([0-9]+\.[0-9]+)\b")
    stages = {}
    with test_log.open(encoding="utf-8", errors="replace") as activity:
        for line in activity:
            if match := marker.search(line):
                stages[match[1]] = float(match[2])
    if not stages or not (output / "journey.mp4").is_file():
        return False
    (output / "stage-frames.tsv").write_text("".join(f"{stage}\t{offset:.3f}\n" for stage, offset in stages.items()))
    status = run_logged(output / "screenshots.log", ["build/ios104-capture-frames", str(output), str(started_at)], timeout=90)
    required = {"06-ad-dismissed", "17-online-resumed"}
    ad_frames = {"05-google-test-ad"}
    if os.environ.get("IOS105_UPDATE_QA") == "1":
        ad_frames.add("05b-layout-test-ad")
        required.update(NOTICE_FRAMES | {"08-storekit-sheet", "09-playing"})
        if output.name == "standard":
            required.add("23-lookup-cors")
    return status == 0 and required <= stages.keys() and bool(ad_frames & stages.keys())


def capture_notice_attachments(output):
    images = output / "images"
    manifest = images / "manifest.json"
    if not manifest.is_file():
        return False
    required = NOTICE_FRAMES | ({"23-lookup-cors"} if output.name == "standard" else set())
    screenshots = output / "screenshots"
    screenshots.mkdir()
    captured = set()
    for test in json.loads(manifest.read_text(encoding="utf-8")):
        for attachment in test["attachments"]:
            name = re.split(r"[_.]", attachment["suggestedHumanReadableName"], maxsplit=1)[0]
            if name in required:
                data = (images / attachment["exportedFileName"]).read_bytes()
                if data.startswith(b"\x89PNG\r\n\x1a\n"):
                    (screenshots / f"{name}.png").write_bytes(data)
                    captured.add(name)
    if missing := required - captured:
        print(f"{output.name}: missing XCTest screenshots {sorted(missing)}", flush=True)
    return captured == required


def run_journey(size, model, runtime, notice_only):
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
        started_at = time.time()
        if not notice_only:
            with (output / "recording.log").open("wb") as log:
                video = subprocess.Popen(
                    ["xcrun", "simctl", "io", udid, "recordVideo", "--codec=h264", str(output / "journey.mp4")],
                    stdout=log, stderr=subprocess.STDOUT,
                )
        test_log = output / "test.log"
        test_env = {**os.environ, "TEST_RUNNER_IOS104_MAX_TEXT": "1"}
        if os.environ.get("IOS105_UPDATE_QA") == "1":
            test_env["TEST_RUNNER_IOS105_UPDATE_QA"] = "1"
            if size == "standard":
                test_env["TEST_RUNNER_IOS105_CORS_PROBE"] = "1"
        selected_tests = []
        if notice_only:
            test_env["TEST_RUNNER_IOS105_NOTICE_ONLY"] = "1"
            selected_tests.append("-only-testing:Ios104Journey/Ios104Journey/testUpdateNotice")
            if size == "standard":
                selected_tests.append("-only-testing:Ios104Journey/Ios104Journey/testWebViewLookupCORS")
        try:
            status = run_logged(test_log, [*command, *selected_tests,
                                "-resultBundlePath", str(result), "test-without-building"],
                                timeout=1440 if os.environ.get("IOS105_UPDATE_QA") == "1" else 1080, env=test_env)
        except subprocess.TimeoutExpired:
            print("The iPhone journey timed out", flush=True)
            status = 1
        finally:
            if video is not None:
                stop_recording(video)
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
        captured = capture_notice_attachments(output) if notice_only else capture_stages(test_log, output, started_at)
        if not captured and status == 0:
            print("Missing or failed stage screenshots", flush=True)
            status = 42 if notice_only else 1
        return status
    finally:
        if video is not None:
            stop_recording(video)
        subprocess.call(["xcrun", "simctl", "shutdown", udid])
        subprocess.call(["xcrun", "simctl", "delete", udid])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--make-audio", action="store_true")
    mode.add_argument("--size", choices=SIZES)
    mode.add_argument("--update-notice-only", action="store_true")
    args = parser.parse_args()
    if args.update_notice_only and os.environ.get("IOS105_UPDATE_QA") != "1":
        parser.error("--update-notice-only requires IOS105_UPDATE_QA=1")
    if args.make_audio:
        make_audio()
    else:
        if not args.update_notice_only:
            subprocess.run(["xcrun", "swiftc", "-parse-as-library", "tests/ios104/CaptureFrames.swift", "-o",
                            "build/ios104-capture-frames"], check=True, timeout=120)
        failures = {}
        for simulator in devices((args.size,) if args.size else SIZES):
            try:
                if code := run_journey(*simulator, notice_only=args.update_notice_only):
                    failures[simulator[0]] = code
            except (OSError, subprocess.SubprocessError) as error:
                failures[simulator[0]] = str(error)
        if failures:
            print(json.dumps(failures))
            if args.update_notice_only:
                # Surface screenshot-export versus XCTest failure in the GitHub check summary.
                raise SystemExit(42 if all(code == 42 for code in failures.values()) else 41)
            raise SystemExit(1)
