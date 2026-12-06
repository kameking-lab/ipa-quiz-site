"""Test the release-specific tag and build selection without contacting ASC."""

import unittest
from unittest.mock import DEFAULT, Mock, patch

from asc_ios104_review import DraftStateError, IOS104, IOS105, read_build, release_request, run
from asc_setup import SetupError


class IosUpdateReleaseTest(unittest.TestCase):
    def tag(self, name, source="webhook"):
        return release_request({"CM_TAG": name, "CM_TRIGGER_SOURCE": source})

    def test_legacy_and_update_routes_stay_separate(self):
        self.assertEqual(self.tag("asc-kakomon-ios104-status-v1.0.4-b24-r01"), ("status", "24", IOS104))
        self.assertEqual(self.tag("asc-kakomon-v1.0.5-b25-r01"), ("listing-upload", "25", IOS105))
        for action in ("build", "listing-check", "listing-repair", "submit", "status"):
            with self.subTest(action=action):
                self.assertEqual(self.tag(f"asc-kakomon-ios105-{action}-v1.0.5-b25-r01"),
                                 ("listing" if action == "listing-check" else action, "25", IOS105))

    def test_refuses_unguarded_routes_and_old_builds(self):
        for name in ("asc-kakomon-ios104-submit-v1.0.5-b25-r01",
                     "asc-kakomon-ios105-submit-v1.0.4-b25-r01",
                     "asc-kakomon-ios105-submit-v1.0.5-b24-r01",
                     "asc-kakomon-ios105-sim-v1.0.5-r01",
                     "asc-kakomon-ios105-discover-v1.0.5-r20261206-t1796520000-t1796520000"):
            with self.subTest(name=name), self.assertRaises(SetupError):
                self.tag(name)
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
            verify_localized_metadata=DEFAULT, editable_app_info_path=DEFAULT,
            verify_screenshots=DEFAULT, report=DEFAULT, restore_review_metadata=DEFAULT, verify_contact=DEFAULT,
        ) as calls:
            calls["read_build"].return_value = build
            run(client, "listing-upload", "25", release=IOS105)
            calls["restore_review_metadata"].assert_called_once_with(client, version, IOS105)
            self.assertEqual(calls["report"].call_args.args[0]["releaseType"], "AFTER_APPROVAL")
