"""Verify and submit the listed iOS app update through App Store Connect."""

from __future__ import annotations

from dataclasses import dataclass, replace
from datetime import datetime, timezone
import hashlib
import json
import logging
import os
import re
import sys
import time

from asc_setup import Client, HttpFailure, ROOT, SetupError, identity, ref, require, unique
from asc_validate import screenshot_config


APP = "/v1/apps/6830358918"
VERSION = "1.0.4"
BUILD_WINDOW = tuple(datetime.fromisoformat(value) for value in (
    "2026-12-05T04:30:34+00:00", "2026-12-05T04:46:56+00:00",
))
TAG = re.compile(r"asc-kakomon-(?:ios104-(build|listing-check|listing-repair|submit|status)-)?v" + re.escape(VERSION)
                 + r"-b([1-9][0-9]*)-r[A-Za-z0-9][A-Za-z0-9-]{0,39}")
DISCOVERY_TAG = re.compile(r"asc-kakomon-ios104-discover-v" + re.escape(VERSION) + r"-r[A-Za-z0-9][A-Za-z0-9-]{0,39}")
EDITABLE = {"PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED"}
SUBMISSION_STATES = {"WAITING_FOR_REVIEW", "IN_REVIEW", "COMPLETING", "COMPLETE"}
SUBMITTED_VERSION_STATES = {
    "WAITING_FOR_REVIEW", "IN_REVIEW", "ACCEPTED", "PENDING_DEVELOPER_RELEASE", "PENDING_APPLE_RELEASE",
    "PROCESSING_FOR_DISTRIBUTION", "READY_FOR_DISTRIBUTION", "PROCESSING_FOR_APP_STORE", "READY_FOR_SALE",
}
REVIEW_CONTACT = ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")
REVIEW_FIELDS = (*REVIEW_CONTACT, "demoAccountName", "demoAccountRequired")
REVIEW_DEMO_NAMES = frozenset({"App Review", "AppReview"})
VERSION_METADATA = {
    "description": "description", "keywords": "keywords", "promotionalText": "promotional_text",
    "supportUrl": "support_url", "whatsNew": "release_notes",
}
APP_METADATA = {"name": "name", "subtitle": "subtitle", "privacyPolicyUrl": "privacy_url"}


@dataclass(frozen=True)
class Release:
    version: str
    previous: str
    previous_build: int
    upload_window: tuple[datetime, datetime] | None


IOS104 = Release(VERSION, "1.0.3", 22, BUILD_WINDOW)
IOS105 = Release("1.0.5", "1.0.4", 24, None)
IOS106 = Release("1.0.6", "1.0.5", 25, None)


class DraftStateError(SetupError):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def request(env):
    name = env.get("CM_TAG", "")
    if DISCOVERY_TAG.fullmatch(name):
        return "discover", None
    require(env.get("CM_TRIGGER_SOURCE") == "webhook", "Dedicated release tag webhook required")
    tag = TAG.fullmatch(name)
    require(tag, "Invalid iOS 1.0.4 release tag")
    mode, number = tag.groups()
    require(int(number) > 22, "The replacement must be newer than build 22")
    return "listing" if mode in (None, "listing-check") else mode, number


def release_request(env):
    name = env.get("CM_TAG", "")
    if name.startswith(("asc-kakomon-ios106-", "asc-kakomon-v1.0.6-")):
        release = IOS106
    elif name.startswith(("asc-kakomon-ios105-", "asc-kakomon-v1.0.5-")):
        release = IOS105
    else:
        return (*request(env), IOS104)
    require(env.get("CM_TRIGGER_SOURCE") == "webhook", "Dedicated release tag webhook required")
    prefix = "ios" + release.version.replace(".", "")
    version = re.escape(release.version)
    if discovery := re.fullmatch(
        rf"asc-kakomon-{prefix}-discover-v{version}-r[0-9]{{8}}-t([0-9]{{10}})-t([0-9]{{10}})", name
    ):
        start, end = map(int, discovery.groups())
        require(0 < end - start <= 7_200, "Expected the signed TestFlight run's start and end times")
        window = tuple(datetime.fromtimestamp(value, timezone.utc) for value in (start, end))
        return "discover", None, replace(release, upload_window=window)
    tag = re.fullmatch(
        rf"asc-kakomon-(?:{prefix}-(build|listing-check|listing-repair|submit|status)-)?"
        rf"v{version}-b([1-9][0-9]*)-r[A-Za-z0-9][A-Za-z0-9-]{{0,39}}", name
    )
    require(tag, f"Invalid iOS {release.version} release tag")
    mode, number = tag.groups()
    require(int(number) > release.previous_build, f"The replacement must be newer than build {release.previous_build}")
    if mode is None:
        mode = "listing-upload"
    return "listing" if mode == "listing-check" else mode, number, release


def upload_during_testflight(build, release=IOS104):
    uploaded = datetime.fromisoformat(build["attributes"]["uploadedDate"])
    return release.upload_window[0] <= uploaded <= release.upload_window[1]


def discover_uploaded_build(client, release=IOS104):
    start, end = release.upload_window
    result = client.request("GET", f"{APP}/buildUploads", query={
        "filter[cfBundleShortVersionString]": release.version, "filter[platform]": "IOS",
        "include": "build", "limit": 50,
    })
    uploads = result["data"]
    matches = [
        row for row in uploads if any(
            value and start <= datetime.fromisoformat(value) <= end
            for value in (row["attributes"].get("createdDate"), row["attributes"].get("uploadedDate"))
        )
    ]
    if len(matches) != 1:
        raise DraftStateError(30 if uploads else 31, "No unique build upload from the approved TestFlight run")
    upload = matches[0]
    build_id = attached_version(upload, "build")
    if not build_id:
        raise DraftStateError(32, "The matched upload has no processed build")
    build = client.one(f"/v1/builds/{build_id}")
    require(build["attributes"]["version"] == upload["attributes"]["cfBundleVersion"],
            "Build version differs from the matched upload")
    return build


def read_build(client, number, release=IOS104):
    if number is None:
        return discover_uploaded_build(client, release)
    query = {"filter[app]": "6830358918", "filter[preReleaseVersion.version]": release.version,
             "filter[preReleaseVersion.platform]": "IOS", "filter[version]": number, "limit": 50}
    builds = client.all("/v1/builds", query)
    if release.upload_window is None:
        return unique(builds, f"iOS {release.version} build {number}")
    if len(builds) == 1 and upload_during_testflight(builds[0], release):
        return builds[0]
    # The upload record is authoritative when Apple's processed-build timestamp differs.
    build = discover_uploaded_build(client, release)
    if build["attributes"]["version"] != number or (builds and not any(row["id"] == build["id"] for row in builds)):
        raise DraftStateError(65, "Selected build does not match the approved TestFlight upload")
    return build


def version_state(version):
    attrs = version["attributes"]
    return attrs.get("appVersionState") or attrs.get("appStoreState")


def review_submissions(client, state=None):
    query = {"filter[platform]": "IOS", "include": "appStoreVersionForReview"}
    if state:
        query["filter[state]"] = state
    return client.all(f"{APP}/reviewSubmissions", query)


def attached_version(row, relation):
    value = row.get("relationships", {}).get(relation, {}).get("data")
    return value["id"] if value else None


def review_items(client, draft_id):
    return client.all(f"/v1/reviewSubmissions/{draft_id}/items", {"include": "appStoreVersion"})


def verify_copyright(client, version):
    require(version_state(version) in (EDITABLE | {"READY_FOR_REVIEW"}), "Version must be editable or staged")
    if not version["attributes"].get("copyright"):
        raise DraftStateError(66, "The version needs its ASC copyright")


def review_detail_resource(client, version, fields):
    return client.one(f"/v1/appStoreVersions/{version['id']}/appStoreReviewDetail", {
        "fields[appStoreReviewDetails]": ",".join(fields),
    })


def verify_contact(client, version):
    # Only inspect the current version's code. Never copy it, log it or put it in a report.
    detail = review_detail_resource(client, version, (*REVIEW_FIELDS, "demoAccountPassword"))["attributes"]
    if not all((detail.get(field) or "").strip() for field in REVIEW_CONTACT):
        raise DraftStateError(67, "The ASC review contact is incomplete")
    # ASC keeps the owner-entered label without the space ("AppReview"); reviewers never type it.
    if detail.get("demoAccountRequired") is not True or detail.get("demoAccountName") not in REVIEW_DEMO_NAMES:
        raise DraftStateError(75, "The ASC review demo account metadata is incomplete")
    code = detail.get("demoAccountPassword")
    if not isinstance(code, str) or not re.fullmatch(r"[A-Za-z0-9_-]{43,128}", code):
        raise DraftStateError(77, "The ASC App Review login code is missing or invalid")


def restore_review_metadata(client, version, release=IOS104):
    require(version_state(version) in EDITABLE, "Expected an editable iOS version")
    current = review_detail_resource(client, version, REVIEW_FIELDS)
    attributes = current["attributes"]
    missing = [field for field in REVIEW_FIELDS if not attributes.get(field)]
    if not missing:
        return
    previous = unique(client.all(f"{APP}/appStoreVersions", {
        "filter[platform]": "IOS", "filter[versionString]": release.previous,
    }), "previous iOS App Store version")
    source = review_detail_resource(client, previous, REVIEW_FIELDS)["attributes"]
    contact = {field: source[field] for field in REVIEW_CONTACT if field in missing and source.get(field)}
    if contact:
        client.patch("appStoreReviewDetails", current["id"], contact)
    if any(field in missing for field in ("demoAccountName", "demoAccountRequired")):
        if source.get("demoAccountRequired") is not True or not source.get("demoAccountName"):
            raise DraftStateError(76, "The previous version cannot supply demo account metadata")
        updates = {field: source[field] for field in ("demoAccountName", "demoAccountRequired") if field in missing}
        client.patch("appStoreReviewDetails", current["id"], updates)


def verify_notes(client, version):
    detail = review_detail_resource(client, version, ("notes",))["attributes"]
    notes = (ROOT / "asc/review-notes.ja.txt").read_text(encoding="utf-8").strip()
    require(not any(word in notes for word in ("未確認", "未検証", "確認予定")), "Review notes contain internal status language")
    if (detail.get("notes") or "").replace("\r\n", "\n").strip() != notes:
        raise DraftStateError(68, "ASC review notes mismatch")


def editable_app_info_path(client):
    editable = EDITABLE | {"READY_FOR_REVIEW", "WAITING_FOR_REVIEW"}
    infos = [row for row in client.all(f"{APP}/appInfos")
             if (row["attributes"].get("state") or version_state(row)) in editable]
    if len(infos) != 1:
        raise DraftStateError(69, "Expected one editable app information record")
    return f"/v1/appInfos/{infos[0]['id']}"


def verify_advertising(client, _version):
    path = editable_app_info_path(client)
    rating = client.one(f"{path}/ageRatingDeclaration")["attributes"]
    if rating.get("advertising") is not True:
        raise DraftStateError(72, "ASC advertising declaration required")
    return path


def verify_localized_metadata(client, path, fields, error_code):
    ja = unique([row for row in client.all(path) if row["attributes"]["locale"] == "ja"], "Japanese localization")
    metadata = ROOT / "fastlane/metadata/ja"
    for key, filename in fields.items():
        expected = (metadata / f"{filename}.txt").read_text(encoding="utf-8").strip()
        actual = (ja["attributes"].get(key) or "").replace("\r\n", "\n").strip()
        if actual != expected:
            raise DraftStateError(error_code, f"ASC Japanese metadata mismatch: {key}")
    return ja["id"]


def verify_screenshots(client, localization_id):
    config = screenshot_config(ROOT)
    directory = ROOT / "fastlane/screenshots/ja"
    expected = []
    for device in config["devices"]:
        files = [directory / f"{screen}-{device['slug']}.jpg" for screen in config["screens"]]
        expected.append(tuple(hashlib.md5(path.read_bytes(), usedforsecurity=False).hexdigest() for path in files))

    path = f"/v1/appStoreVersionLocalizations/{localization_id}/appScreenshotSets"
    for attempt in range(12):
        complete_sets = []
        for group in client.all(path):
            shots = client.all(f"/v1/appScreenshotSets/{group['id']}/appScreenshots", {
                "fields[appScreenshots]": "assetDeliveryState,sourceFileChecksum",
            })
            attributes = [shot["attributes"] for shot in shots]
            if not attributes:
                continue
            if any(shot.get("assetDeliveryState", {}).get("state") != "COMPLETE" for shot in attributes):
                break
            complete_sets.append(tuple((shot.get("sourceFileChecksum") or "").lower() for shot in attributes))
        else:
            if sorted(complete_sets) == sorted(expected):
                return sum(map(len, expected))
        if attempt < 11:
            time.sleep(5)
    raise DraftStateError(64, f"ASC did not confirm both ordered sets of {len(config['screens'])} Japanese screenshots")


def verify_listing(client, version):
    verify_copyright(client, version)
    verify_notes(client, version)
    info_path = verify_advertising(client, version)
    path = f"/v1/appStoreVersions/{version['id']}/appStoreVersionLocalizations"
    ja = verify_localized_metadata(client, path, VERSION_METADATA, 61)
    verify_localized_metadata(client, f"{info_path}/appInfoLocalizations", APP_METADATA, 62)
    category = (ROOT / "fastlane/metadata/primary_category.txt").read_text(encoding="utf-8").strip()
    if client.one(f"{info_path}/primaryCategory")["id"] != category:
        raise DraftStateError(63, "ASC primary category mismatch")
    return verify_screenshots(client, ja)


def stage_update(client, version):
    drafts = review_submissions(client, "READY_FOR_REVIEW")
    matching = []
    empty = []
    for draft in drafts:
        draft_id = draft["id"]
        items = review_items(client, draft_id)
        if not items:
            empty.append(draft_id)
        elif attached_version(draft, "appStoreVersionForReview") == version["id"] or any(
            attached_version(item, "appStoreVersion") == version["id"] for item in items
        ):
            if len(items) != 1 or attached_version(items[0], "appStoreVersion") != version["id"]:
                raise DraftStateError(21, "The version is already staged with other review items")
            matching.append(draft_id)
    if matching:
        return unique(matching, "app-only ready draft")
    if version_state(version) not in EDITABLE:
        raise DraftStateError(22, "No reusable app-only draft for the staged version")
    draft_id = empty[0] if empty else client.create(
        "reviewSubmissions", {"platform": "IOS"}, {"app": ref("apps", "6830358918")}
    )["id"]
    client.create("reviewSubmissionItems", relationships={
        "reviewSubmission": ref("reviewSubmissions", draft_id),
        "appStoreVersion": ref("appStoreVersions", version["id"]),
    })
    verify_app_only(client, draft_id, version)
    return draft_id


def verify_app_only(client, draft_id, version):
    items = review_items(client, draft_id)
    if len(items) != 1 or attached_version(items[0], "appStoreVersion") != version["id"]:
        raise DraftStateError(23, "Expected only the specified iOS version in the review draft")


PREFLIGHT = {
    "copyright": verify_copyright,
    "contact": verify_contact,
    "notes": verify_notes,
    "advertising": verify_advertising,
    "stage": stage_update,
}


def submit_update(client, version):
    verify_contact(client, version)
    verify_listing(client, version)
    draft_id = stage_update(client, version)
    for _ in range(8):
        current = client.one(f"/v1/appStoreVersions/{version['id']}")
        if version_state(current) == "READY_FOR_REVIEW":
            break
        if version_state(current) in SUBMITTED_VERSION_STATES:
            return
        time.sleep(5)
    else:
        raise DraftStateError(24, "The staged version did not reach Ready for Review")
    verify_app_only(client, draft_id, version)
    result = client.patch("reviewSubmissions", draft_id, {"submitted": True})["attributes"]
    require(result.get("state") in SUBMISSION_STATES, "ASC did not confirm submission")


def report(result):
    output = ROOT / "build/asc/iossubmit.json"
    output.parent.mkdir(parents=True, exist_ok=True)
    data = json.dumps(result, ensure_ascii=False)
    output.write_text(data + "\n", encoding="utf-8")
    if result["version"] == IOS106.version:
        # The shared metadata workflow collects result.json as an artifact.
        output.with_name("result.json").write_text(data + "\n", encoding="utf-8")
    print(f"ASC STATUS BEGIN\n{data}\nASC STATUS END", flush=True)


def run(client, mode, number, phase=None, release=IOS104):
    if phase != "submit" and phase is not None and mode != "submit":
        return
    try:
        identity(client)
    except SetupError as error:
        if mode == "discover" and not isinstance(error, HttpFailure):
            raise DraftStateError(28, "ASC app identity does not match") from None
        raise
    build = read_build(client, number, release)
    attrs = build["attributes"]
    if mode == "discover":
        number = attrs["version"]
        require(re.fullmatch(r"[1-9][0-9]*", number) and int(number) > release.previous_build, "Unexpected ASC build number")
    result = {"version": release.version, "build": number, "uploadedDate": attrs["uploadedDate"],
              "processingState": attrs["processingState"], "expired": attrs["expired"]}
    if mode in {"build", "discover"}:
        report(result)
    if mode != "status" and (attrs["processingState"] != "VALID" or attrs["expired"] is not False):
        raise DraftStateError(29, "Build is not ready for distribution")
    if mode == "discover":
        # Codemagic's GitHub check exposes the step status without Codemagic login.
        # Reserve 123–250 for verified build numbers in this diagnostic alone.
        return 100 + int(number) if int(number) <= 150 else 71
    if mode == "build":
        return

    version = unique(client.all(f"{APP}/appStoreVersions", {
        "filter[platform]": "IOS", "filter[versionString]": release.version,
    }), "iOS App Store version")
    version_path = f"/v1/appStoreVersions/{version['id']}"
    selected = client.one(f"{version_path}/build")
    release_type = version["attributes"].get("releaseType")
    if not selected or selected["id"] != build["id"]:
        raise DraftStateError(73, "ASC selected build differs from tag")
    if release_type != "AFTER_APPROVAL":
        raise DraftStateError(74, "ASC release method differs from automatic release")
    result["releaseType"] = release_type
    if mode in ("listing", "listing-repair", "listing-upload"):
        screenshots = verify_listing(client, version)
        if mode in ("listing-repair", "listing-upload"):
            restore_review_metadata(client, version, release)
        verify_contact(client, version)
        result.update(advertising=True, reviewNotesMatch=True, japaneseMetadataMatch=True,
                      japaneseScreenshots=screenshots)
        report(result)
        return
    if phase in PREFLIGHT:
        if version_state(version) not in SUBMITTED_VERSION_STATES:
            PREFLIGHT[phase](client, version)
        return
    if mode == "submit" and version_state(version) not in SUBMITTED_VERSION_STATES:
        submit_update(client, version)
        for _ in range(8):
            version = client.one(version_path)
            if version_state(version) in SUBMITTED_VERSION_STATES:
                break
            time.sleep(5)
    result["reviewState"] = version_state(version)
    require(result["reviewState"], "ASC did not return a version state")
    submissions = [row for row in review_submissions(client)
                   if attached_version(row, "appStoreVersionForReview") == version["id"]
                   and row["attributes"]["state"] in SUBMISSION_STATES]
    latest = max((row["attributes"].get("submittedDate") or "" for row in submissions), default="")
    result["submittedDate"] = latest or None
    report(result)
    if mode == "submit":
        require(result["reviewState"] in SUBMITTED_VERSION_STATES and bool(latest),
                "ASC has not confirmed submission of this version and its submission date")


if __name__ == "__main__":
    logging.disable(logging.CRITICAL)
    try:
        phase = sys.argv[1] if len(sys.argv) == 2 else None
        mode, number, release = release_request(os.environ)
        if phase == "--validate":
            # The existing metadata workflow validates the tag before installing ASC dependencies.
            require(release.version == IOS106.version, "Expected iOS 1.0.6")
            print(json.dumps({"version": release.version, "build": number, "mode": mode}))
            sys.exit(0)
        require(phase in (None, "submit", *PREFLIGHT), "Unknown iOS review step")
        sys.exit(run(Client(), mode, number, phase=phase, release=release))
    except HttpFailure as error:
        print(str(error), file=sys.stderr)
        sys.exit({400: 40, 401: 41, 403: 43, 404: 44, 409: 49, 422: 52, 429: 59}.get(error.status, 70))
    except DraftStateError as error:
        print(str(error), file=sys.stderr)
        sys.exit(error.code)
    except SetupError as error:
        print(str(error), file=sys.stderr)
        sys.exit(10)
    except Exception:
        print("ASC check failed; response and credentials withheld", file=sys.stderr)
        sys.exit(11)
