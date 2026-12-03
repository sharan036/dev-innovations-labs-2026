import io
import json
import subprocess
import unittest
from contextlib import redirect_stdout
from unittest.mock import patch

import create_alert_policies as alerts

CHANNEL = f"projects/{alerts.PROJECT}/notificationChannels/123"
CHECK = "test-check-123"


class AlertPoliciesTest(unittest.TestCase):
    def setUp(self):
        self.policies = alerts.build_policies(CHANNEL, CHECK)

    def test_scope_units_and_durations(self):
        self.assertEqual(len(self.policies), 4)
        self.assertEqual(len({p["displayName"] for p in self.policies}), 4)
        for policy in self.policies:
            self.assertTrue(policy["enabled"])
            self.assertEqual(policy["notificationChannels"], [CHANNEL])
        for policy, threshold in zip(self.policies[:3], ("2000", "0.8", "0.85")):
            condition = policy["conditions"][0]["conditionPrometheusQueryLanguage"]
            self.assertIn('service_name=~"dil-website|app"', condition["query"])
            self.assertIn(f'project_id="{alerts.PROJECT}"', condition["query"])
            self.assertIn('location="us-central1"', condition["query"])
            self.assertIn("sum by (service_name, le)", condition["query"])
            self.assertIn(f"> {threshold}", condition["query"])
            self.assertEqual(condition["duration"], "900s")
        self.assertIn(">= 20", self.policies[0]["conditions"][0]["conditionPrometheusQueryLanguage"]["query"])
        ssl = self.policies[3]["conditions"][0]["conditionThreshold"]
        self.assertIn(f'check_id="{CHECK}"', ssl["filter"])
        self.assertEqual(ssl["thresholdValue"], 15)
        self.assertEqual(ssl["comparison"], "COMPARISON_LT")
        self.assertEqual(ssl["duration"], "600s")

    def test_reject_wrong_project_or_invalid_check(self):
        for channel, check in [("projects/other/notificationChannels/123", CHECK), (CHANNEL, '"unsafe')]:
            with self.assertRaises(ValueError):
                alerts.build_policies(channel, check)

    def test_preview_makes_no_cloud_calls(self):
        with patch.object(alerts, "run_gcloud") as cloud, redirect_stdout(io.StringIO()) as output:
            alerts.main(["--notification-channel", CHANNEL, "--uptime-check-id", CHECK])
        cloud.assert_not_called()
        self.assertEqual(json.loads(output.getvalue()), self.policies)

    def test_preflight_disabled_channel_stops(self):
        channel = {"name": CHANNEL, "type": "email", "enabled": False}
        with patch.object(alerts, "run_gcloud", return_value=[channel]) as cloud:
            with self.assertRaises(ValueError):
                alerts.apply_policies(self.policies, CHANNEL, CHECK)
        self.assertEqual(cloud.call_count, 1)

    def test_preflight_unverified_channel_stops(self):
        channel = {"name": CHANNEL, "type": "email", "enabled": True, "verificationStatus": "UNVERIFIED"}
        with patch.object(alerts, "run_gcloud", return_value=[channel]) as cloud:
            with self.assertRaises(ValueError):
                alerts.apply_policies(self.policies, CHANNEL, CHECK)
        self.assertEqual(cloud.call_count, 1)

    def test_wrong_uptime_host_stops(self):
        channel = {"name": CHANNEL, "type": "email", "enabled": True}
        check = {"name": f"projects/{alerts.PROJECT}/uptimeCheckConfigs/{CHECK}",
                 "monitoredResource": {"type": "uptime_url", "labels": {"host": "example.com"}},
                 "httpCheck": {"path": "/api/health", "useSsl": True, "validateSsl": True}}
        with patch.object(alerts, "run_gcloud", side_effect=[[channel], [check]]) as cloud:
            with self.assertRaises(ValueError):
                alerts.apply_policies(self.policies, CHANNEL, CHECK)
        self.assertEqual(cloud.call_count, 2)

    def test_creation_failure_stops_remaining_writes(self):
        channel = {"name": CHANNEL, "type": "email", "enabled": True}
        check = {"name": f"projects/{alerts.PROJECT}/uptimeCheckConfigs/{CHECK}",
                 "monitoredResource": {"type": "uptime_url", "labels": {"host": "devinnovations.co.in"}},
                 "httpCheck": {"path": "/api/health", "useSsl": True, "validateSsl": True}}
        with patch.object(alerts, "run_gcloud", side_effect=[[channel], [check], [], subprocess.CalledProcessError(1, "gcloud")]) as cloud:
            with self.assertRaises(subprocess.CalledProcessError):
                alerts.apply_policies(self.policies, CHANNEL, CHECK)
        self.assertEqual(cloud.call_count, 4)

    def test_reuses_existing_policy_without_update(self):
        channel = {"name": CHANNEL, "type": "email", "enabled": True}
        check = {"name": f"projects/{alerts.PROJECT}/uptimeCheckConfigs/{CHECK}",
                 "monitoredResource": {"type": "uptime_url", "labels": {"host": "devinnovations.co.in"}},
                 "httpCheck": {"path": "/api/health", "useSsl": True, "validateSsl": True}}
        existing = {"displayName": self.policies[0]["displayName"], "name": "existing", "enabled": True}
        with patch.object(alerts, "run_gcloud", side_effect=[[channel], [check], [existing], None, None, None]) as cloud:
            with redirect_stdout(io.StringIO()):
                alerts.apply_policies(self.policies, CHANNEL, CHECK)
        self.assertEqual(cloud.call_count, 6)
        for call in cloud.call_args_list[3:]:
            self.assertEqual(call.args[:3], ("monitoring", "policies", "create"))

    def test_duplicate_existing_names_stop_before_creation(self):
        channel = {"name": CHANNEL, "type": "email", "enabled": True}
        check = {"name": f"projects/{alerts.PROJECT}/uptimeCheckConfigs/{CHECK}",
                 "monitoredResource": {"type": "uptime_url", "labels": {"host": "devinnovations.co.in"}},
                 "httpCheck": {"path": "/api/health", "useSsl": True, "validateSsl": True}}
        existing = {"displayName": self.policies[0]["displayName"], "name": "existing", "enabled": True}
        with patch.object(alerts, "run_gcloud", side_effect=[[channel], [check], [existing, existing]]) as cloud:
            with self.assertRaises(ValueError):
                alerts.apply_policies(self.policies, CHANNEL, CHECK)
        self.assertEqual(cloud.call_count, 3)


if __name__ == "__main__":
    unittest.main()
