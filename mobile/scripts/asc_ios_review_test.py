"""Test the release-specific tag and build selection without contacting ASC."""

import hashlib
import json
import unittest
from unittest.mock import DEFAULT, Mock, patch

from asc_ios104_review import (
    APP_METADATA, REVIEW_CONTACT, VERSION_METADATA, DraftStateError, IOS104, IOS105, IOS106,
    read_build, release_request, restore_review_metadata, run, stage_update, submit_update, verify_contact,
)
from asc_setup import ROOT, SetupError


class IosUpdateReleaseTest(unittest.TestCase):
    def tag(self, name, source="webhook"):
        return release_request({"CM_TAG": name, "CM_TRIGGER_SOURCE": source})

    def test_legacy_and_update_routes_stay_separate(self):
        self.assertEqual(self.tag("asc-kakomon-ios104-status-v1.0.4-b24-r01"), ("status", "24", IOS104))
        self.assertEqual(self.tag("asc-kakomon-v1.0.5-b25-r01"), ("listing-upload", "25", IOS105))
        self.assertEqual(self.tag("asc-kakomon-v1.0.6-b26-r01"), ("listing-upload", "26", IOS106))
        for action in ("build", "listing-check", "listing-repair", "submit", "status"):
            with self.subTest(action=action):
                self.assertEqual(self.tag(f"asc-kakomon-ios106-{action}-v1.0.6-b26-r01"),
                                 ("listing" if action == "listing-check" else action, "26", IOS106))
                self.assertEqual(self.tag(f"asc-kakomon-ios105-{action}-v1.0.5-b25-r01"),
                                 ("listing" if action == "listing-check" else action, "25", IOS105))

    def test_refuses_unguarded_routes_and_old_builds(self):
        for name in ("asc-kakomon-ios106-submit-v1.0.6-b25-r01",
                     "asc-kakomon-ios106-submit-v1.0.5-b26-r01",
                     "asc-kakomon-ios105-submit-v1.0.6-b26-r01",
                     "asc-kakomon-ios104-submit-v1.0.5-b25-r01",
                     "asc-kakomon-ios105-submit-v1.0.4-b25-r01",
                     "asc-kakomon-ios105-submit-v1.0.5-b24-r01",
                     "asc-kakomon-ios105-sim-v1.0.5-r01",
                     "asc-kakomon-ios105-discover-v1.0.5-r20261206-t1796520000-t1796520000"):
            with self.subTest(name=name), self.assertRaises(SetupError):
                self.tag(name)
        with self.assertRaises(SetupError):
            self.tag("asc-kakomon-ios106-submit-v1.0.6-b26-r01", source="manual")
        with self.assertRaises(SetupError):
            self.tag("asc-kakomon-ios105-submit-v1.0.5-b25-r01", source="manual")

    def test_discovery_selects_the_unique_upload_for_the_ci_window(self):
        mode, number, release = self.tag("asc-kakomon-ios105-discover-v1.0.5-r20261206-t1796520000-t1796521800")
        self.assertEqual(mode, "discover")
        start, end = release.upload_window
        client = Mock()
        upload = {"attributes": {"createdDate": start.isoformat(), "cfBundleVersion": "25"},
                  "relationships": {"build": {"data": {"id": "build-id"}}}}
        old = {"attributes": {"uploadedDate": "2026-01-01T00:00:00+00:00"}}
        client.request.return_value = {"data": [old, upload]}
        client.one.return_value = {"attributes": {"version": "25", "uploadedDate": end.isoformat()}}
        self.assertEqual(read_build(client, number, release), client.one.return_value)
        self.assertEqual(client.request.call_args.kwargs["query"]["filter[cfBundleShortVersionString]"], "1.0.5")
        client.request.return_value = {"data": [upload, upload]}
        with self.assertRaises(DraftStateError):
            read_build(client, number, release)

    def test_later_tags_read_the_same_marketing_version_and_build(self):
        client = Mock()
        client.all.return_value = [{"id": "build-id"}]
        self.assertEqual(read_build(client, "25", IOS105), {"id": "build-id"})
        self.assertEqual(client.all.call_args.args[1]["filter[preReleaseVersion.version]"], "1.0.5")
        self.assertEqual(client.all.call_args.args[1]["filter[version]"], "25")
        client.request.assert_not_called()

    def test_listing_upload_uses_the_previous_release_for_review_metadata(self):
        client = Mock()
        build = {
            "id": "build-id",
            "attributes": {"uploadedDate": "2026-12-06T07:00:00Z", "processingState": "VALID", "expired": False},
        }
        version = {"id": "version-id", "attributes": {"releaseType": "AFTER_APPROVAL"}}
        client.all.return_value = [version]
        client.one.side_effect = [{"id": build["id"]}, {"id": "EDUCATION"}]
        with patch.multiple(
            "asc_ios104_review", identity=DEFAULT, read_build=DEFAULT,
            verify_copyright=DEFAULT, verify_notes=DEFAULT, verify_advertising=DEFAULT,
            verify_localized_metadata=DEFAULT,
            verify_screenshots=DEFAULT, report=DEFAULT, restore_review_metadata=DEFAULT, verify_contact=DEFAULT,
        ) as calls:
            calls["read_build"].return_value = build
            run(client, "listing-upload", "26", release=IOS106)
            calls["restore_review_metadata"].assert_called_once_with(client, version, IOS106)
            self.assertEqual(calls["report"].call_args.args[0]["releaseType"], "AFTER_APPROVAL")

    def test_contact_restore_preserves_existing_fields_and_never_requests_password(self):
        client = Mock()
        version = {"id": "new", "attributes": {"appVersionState": "PREPARE_FOR_SUBMISSION"}}
        client.all.return_value = [{"id": "previous"}]
        client.one.side_effect = [
            {"id": "detail", "attributes": {"contactEmail": "current@example.invalid", "demoAccountRequired": True}},
            {"attributes": {"contactEmail": "old@example.invalid", "contactFirstName": "reviewer",
                            "demoAccountName": "demo", "demoAccountRequired": True}},
        ]
        restore_review_metadata(client, version, IOS106)
        self.assertEqual(client.all.call_args.args[1]["filter[versionString]"], "1.0.5")
        self.assertNotIn("demoAccountPassword", str(client.one.call_args_list))
        self.assertEqual([call.args[2] for call in client.patch.call_args_list],
                         [{"contactFirstName": "reviewer"}, {"demoAccountName": "demo"}])

    def test_current_review_code_must_be_present_and_valid_before_staging(self):
        version = {"id": "app"}
        detail = dict.fromkeys(REVIEW_CONTACT, "contact")
        detail.update(demoAccountRequired=True, demoAccountName="App Review")
        client = Mock()
        client.one.return_value = {"attributes": detail}
        for code in (None, "", "a" * 42, "b" * 129, "c" * 43 + "\n", "d" * 42 + "!", 123):
            if code is not None:
                detail["demoAccountPassword"] = code
            with self.assertRaises(DraftStateError) as error:
                submit_update(client, version)
            self.assertEqual(error.exception.code, 77)
            self.assertEqual(str(error.exception), "The ASC App Review login code is missing or invalid")
        client.all.assert_not_called()
        client.create.assert_not_called()
        client.patch.assert_not_called()
        for length in (43, 128):
            detail["demoAccountPassword"] = "A_-" + "9" * (length - 3)
            verify_contact(client, version)
        # ASC stores the 1.0.5 demo label without the space; other labels still stop the listing.
        detail["demoAccountName"] = "AppReview"
        verify_contact(client, version)
        for name in ("demo", "", None):
            detail["demoAccountName"] = name
            with self.assertRaises(DraftStateError) as error:
                verify_contact(client, version)
            self.assertEqual(error.exception.code, 75)
        self.assertIn("demoAccountPassword", client.one.call_args.args[1]["fields[appStoreReviewDetails]"].split(","))

    def test_submit_tag_rechecks_store_content_before_staging(self):
        metadata = ROOT / "fastlane/metadata"

        def localization(fields):
            values = {key: (metadata / "ja" / f"{name}.txt").read_text().strip() for key, name in fields.items()}
            return {"id": "ja", "attributes": dict(values, locale="ja")}

        config = json.loads((ROOT / "asc/capture.json").read_text())
        groups = [{"id": device["slug"]} for device in config["devices"]]

        def shots(group):
            files = [ROOT / "fastlane/screenshots/ja" / f"{screen}-{group['id']}.jpg" for screen in config["screens"]]
            return [{"attributes": {"assetDeliveryState": {"state": "COMPLETE"},
                                    "sourceFileChecksum": hashlib.md5(path.read_bytes(), usedforsecurity=False).hexdigest()}}
                    for path in files]

        build = {"id": "build", "attributes": {"uploadedDate": "2026-12-14T00:00:00Z",
                                               "processingState": "VALID", "expired": False}}
        version = {"id": "app", "attributes": {"appVersionState": "PREPARE_FOR_SUBMISSION",
                                               "releaseType": "AFTER_APPROVAL", "copyright": "example"}}
        for mismatch, code in (("whatsNew", 61), ("subtitle", 62), ("category", 63),
                               ("order", 64), ("pending", 64), ("legacy", 64), ("extra", 64), (None, None)):
            with self.subTest(mismatch=mismatch), patch.multiple(
                "asc_ios104_review", identity=DEFAULT, verify_contact=DEFAULT, verify_notes=DEFAULT,
                verify_advertising=DEFAULT, report=DEFAULT,
            ) as calls, patch("asc_ios104_review.time.sleep"):
                client = Mock()
                listing, info = localization(VERSION_METADATA), localization(APP_METADATA)
                category = (metadata / "primary_category.txt").read_text().strip()
                first, second = map(shots, groups)
                if mismatch == "whatsNew":
                    listing["attributes"]["whatsNew"] = "old"
                elif mismatch == "subtitle":
                    info["attributes"]["subtitle"] = "old"
                elif mismatch == "category":
                    category = "other"
                elif mismatch == "order":
                    first.reverse()
                elif mismatch == "pending":
                    second[0]["attributes"]["assetDeliveryState"]["state"] = "PENDING"
                elif mismatch == "legacy":
                    first, second = first[:5], second[:5]
                sets = [groups, first, second]
                if mismatch == "extra":
                    sets = [groups + [{"id": "unexpected"}], first, second, first]
                client.all.side_effect = [[build], [version], [listing], [info]] + sets * 12
                client.one.side_effect = [build, {"id": category}]
                if mismatch:
                    with self.assertRaises(DraftStateError) as error:
                        run(client, "submit", "26", release=IOS106)
                    self.assertEqual(error.exception.code, code)
                else:
                    run(client, "listing", "26", release=IOS106)
                    self.assertEqual(calls["report"].call_args.args[0]["japaneseScreenshots"], 14)
                client.create.assert_not_called()
                client.patch.assert_not_called()

    def test_stage_only_the_app_even_when_a_subscription_is_approved(self):
        client = Mock()
        version = {"id": "app", "attributes": {"appVersionState": "PREPARE_FOR_SUBMISSION"}}
        item = {"relationships": {"appStoreVersion": {"data": {"id": "app"}}}}
        client.all.side_effect = [[], [item]]
        client.create.return_value = {"id": "draft"}
        self.assertEqual(stage_update(client, version), "draft")
        self.assertEqual([call.args[0] for call in client.create.call_args_list],
                         ["reviewSubmissions", "reviewSubmissionItems"])
        self.assertEqual(set(client.create.call_args.kwargs["relationships"]), {"reviewSubmission", "appStoreVersion"})
        self.assertNotIn("subscription", str(client.mock_calls).lower())

    def test_never_submit_a_mixed_draft(self):
        client = Mock()
        version = {"id": "app", "attributes": {"appVersionState": "READY_FOR_REVIEW"}}
        item = {"relationships": {"appStoreVersion": {"data": {"id": "app"}}}}
        client.all.side_effect = [[{"id": "draft"}], [item, {"id": "other"}]]
        with patch.multiple("asc_ios104_review", verify_contact=DEFAULT, verify_listing=DEFAULT), self.assertRaises(DraftStateError):
            submit_update(client, version)
        client.patch.assert_not_called()
        client.create.assert_not_called()

    def test_submit_rechecks_items_after_staging_and_confirms_waiting_state(self):
        ready = {"id": "app", "attributes": {"appVersionState": "READY_FOR_REVIEW", "releaseType": "AFTER_APPROVAL"}}
        waiting = {"id": "app", "attributes": {"appVersionState": "WAITING_FOR_REVIEW"}}
        draft = {"id": "draft", "relationships": {"appStoreVersionForReview": {"data": {"id": "app"}}}}
        submitted = dict(draft, attributes={"state": "WAITING_FOR_REVIEW", "submittedDate": "2026-12-14T01:00:00Z"})
        item = {"relationships": {"appStoreVersion": {"data": {"id": "app"}}}}
        build = {"id": "build", "attributes": {"uploadedDate": "2026-12-14T00:00:00Z",
                                               "processingState": "VALID", "expired": False}}
        for changed in (False, True):
            with self.subTest(changed=changed), patch.multiple(
                "asc_ios104_review", identity=DEFAULT, verify_contact=DEFAULT, verify_listing=DEFAULT, report=DEFAULT,
            ) as calls:
                client = Mock()
                final_items = [item, {"id": "other"}] if changed else [item]
                client.all.side_effect = [[build], [ready], [draft], [item], final_items, [submitted]]
                client.one.side_effect = [build, ready, waiting]
                client.patch.return_value = submitted
                if changed:
                    with self.assertRaises(DraftStateError):
                        run(client, "submit", "26", release=IOS106)
                    client.patch.assert_not_called()
                else:
                    run(client, "submit", "26", release=IOS106)
                    client.patch.assert_called_once_with("reviewSubmissions", "draft", {"submitted": True})
                    result = calls["report"].call_args.args[0]
                    self.assertEqual(result["reviewState"], "WAITING_FOR_REVIEW")
                    self.assertEqual(result["submittedDate"], submitted["attributes"]["submittedDate"])
                client.create.assert_not_called()
                calls["verify_listing"].assert_called_once_with(client, ready)

    def test_status_reports_progress_without_submitting_or_requiring_a_date(self):
        for state, submission in (("IN_REVIEW", "IN_REVIEW"), ("READY_FOR_DISTRIBUTION", "COMPLETE"),
                                  ("READY_FOR_SALE", "COMPLETE"), ("REJECTED", None), ("READY_FOR_REVIEW", None)):
            with self.subTest(state=state), patch("asc_ios104_review.identity"), patch("asc_ios104_review.report") as report:
                client = Mock()
                build = {"id": "build", "attributes": {"uploadedDate": "2026-12-14T00:00:00Z",
                                                       "processingState": "VALID", "expired": False}}
                version = {"id": "app", "attributes": {"appVersionState": state, "releaseType": "AFTER_APPROVAL"}}
                row = {"attributes": {"state": submission},
                       "relationships": {"appStoreVersionForReview": {"data": {"id": "app"}}}}
                client.all.side_effect = [[build], [version], [row] if submission else []]
                client.one.return_value = build
                run(client, "status", "26", release=IOS106)
                result = report.call_args.args[0]
                self.assertEqual(result["reviewState"], state)
                self.assertIsNone(result["submittedDate"])
                if submission:
                    client.all.side_effect = [[build], [version], [row]]
                    with self.assertRaisesRegex(SetupError, "submission date"):
                        run(client, "submit", "26", release=IOS106)
                    row["attributes"]["submittedDate"] = "2026-12-14T01:00:00Z"
                    client.all.side_effect = [[build], [version], [row]]
                    run(client, "submit", "26", release=IOS106)
                client.create.assert_not_called()
                client.patch.assert_not_called()

    def test_wrong_release_method_or_build_stops_submission(self):
        for selected, method in (("wrong", "AFTER_APPROVAL"), ("build", "MANUAL")):
            with self.subTest(selected=selected, method=method):
                client = Mock()
                client.all.return_value = [{"id": "app", "attributes": {"releaseType": method}}]
                client.one.return_value = {"id": selected}
                build = {"id": "build", "attributes": {"uploadedDate": "2026-12-14T00:00:00Z",
                                                       "processingState": "VALID", "expired": False}}
                with patch("asc_ios104_review.identity"), patch("asc_ios104_review.read_build", return_value=build), \
                        self.assertRaises(DraftStateError):
                    run(client, "submit", "26", release=IOS106)
                client.create.assert_not_called()
                client.patch.assert_not_called()
