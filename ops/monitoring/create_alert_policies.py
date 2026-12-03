"""Preview or explicitly create the four remaining DIL production alert policies."""

import argparse
import json
import re
import subprocess
import tempfile
from pathlib import Path

PROJECT = "beermuggame-e46d3"
SCOPE = (
    'monitored_resource="cloud_run_revision",'
    f'project_id="{PROJECT}",location="us-central1",'
    'service_name=~"dil-website|app"'
)


def percentile_query(metric, threshold):
    return (
        f'histogram_quantile(0.95, sum by (service_name, le) '
        f'(rate({metric}_bucket{{{SCOPE}}}[5m]))) > {threshold}'
    )


def build_policies(channel, check_id):
    if not re.fullmatch(rf"projects/{PROJECT}/notificationChannels/[0-9]+", channel):
        raise ValueError("Use a notification channel in the DIL production project.")
    if not re.fullmatch(r"[A-Za-z0-9_-]+", check_id):
        raise ValueError("Provide the final component of the uptime check resource name.")

    def policy(name, severity, condition, guidance):
        return {
            "displayName": name,
            "combiner": "OR",
            "enabled": True,
            "severity": severity,
            "conditions": [{"displayName": name, **condition}],
            "notificationChannels": [channel],
            "documentation": {"content": guidance, "mimeType": "text/markdown"},
        }

    def promql(name, query, guidance):
        return policy(name, "WARNING", {
            "conditionPrometheusQueryLanguage": {
                "query": query, "duration": "900s", "evaluationInterval": "60s"
            }
        }, guidance)

    # Cloud Run latency is measured in milliseconds; utilization is a fraction.
    latency = percentile_query("run_googleapis_com:request_latencies", 2000)
    traffic = f'sum by (service_name) (increase(run_googleapis_com:request_count{{{SCOPE}}}[5m])) >= 20'

    return [
        promql("DIL Cloud Run - High p95 Latency",
               f"({latency}) and on (service_name) ({traffic})",
               "Container request p95 exceeds 2 seconds with meaningful traffic. Review request logs, dependencies and recent revisions; this does not measure browser or startup latency."),
        promql("DIL Cloud Run - High CPU",
               percentile_query("run_googleapis_com:container_cpu_utilizations", 0.8),
               "Container CPU p95 exceeds 80%. Inspect load, concurrency and scaling; do not automatically resize."),
        promql("DIL Cloud Run - High Memory",
               percentile_query("run_googleapis_com:container_memory_utilizations", 0.85),
               "Container memory p95 exceeds 85%. Inspect memory usage, leaks and instance restarts; do not automatically resize."),
        policy("DIL Website - SSL Expiry", "WARNING", {
            "conditionThreshold": {
                "filter": (
                    'metric.type="monitoring.googleapis.com/uptime_check/time_until_ssl_cert_expires" '
                    f'AND metric.label.check_id="{check_id}" AND resource.type="uptime_url"'
                ),
                "aggregations": [{
                    "alignmentPeriod": "1200s",
                    "perSeriesAligner": "ALIGN_NEXT_OLDER",
                    "crossSeriesReducer": "REDUCE_MIN",
                    "groupByFields": ["resource.label.*"],
                }],
                "comparison": "COMPARISON_LT",
                "thresholdValue": 15,
                "duration": "600s",
                "trigger": {"count": 1},
            }
        }, "Public HTTPS certificate has fewer than 15 days remaining. Inspect Firebase Hosting managed certificate status and domain verification; do not change DNS automatically."),
    ]


def run_gcloud(*args, read=False):
    command = ["gcloud", *args, f"--project={PROJECT}"]
    result = subprocess.run(command, check=True, text=True, stdout=subprocess.PIPE if read else None)
    return json.loads(result.stdout) if read else None


def apply_policies(policies, channel, check_id):
    channels = run_gcloud("beta", "monitoring", "channels", "list",
                          "--format=json(name,type,enabled,verificationStatus)", read=True)
    if not any(c.get("name") == channel and c.get("type") == "email"
               and c.get("enabled") is True
               and c.get("verificationStatus") in (None, "", "VERIFIED", "VERIFICATION_STATUS_UNSPECIFIED")
               for c in channels):
        raise ValueError("Expected an enabled email channel that does not require further verification.")

    checks = run_gcloud("monitoring", "uptime", "list-configs",
                        "--format=json(name,monitoredResource,httpCheck)", read=True)
    if not any(c.get("name") == f"projects/{PROJECT}/uptimeCheckConfigs/{check_id}"
               and c.get("monitoredResource", {}).get("type") == "uptime_url"
               and c.get("monitoredResource", {}).get("labels", {}).get("host") == "devinnovations.co.in"
               and c.get("httpCheck", {}).get("path") == "/api/health"
               and c.get("httpCheck", {}).get("useSsl") is True
               and c.get("httpCheck", {}).get("validateSsl") is True
               for c in checks):
        raise ValueError("Expected the existing canonical HTTPS /api/health uptime check with SSL validation.")

    existing = run_gcloud("monitoring", "policies", "list", "--format=json(displayName,name,enabled)", read=True)
    matches = {p["displayName"]: [e for e in existing if e.get("displayName") == p["displayName"]] for p in policies}
    for name, entries in matches.items():
        if len(entries) > 1 or (entries and entries[0].get("enabled") is not True):
            raise ValueError(f"Duplicate or disabled policy {name!r}; review it manually before proceeding.")

    with tempfile.TemporaryDirectory(prefix="dil-alerts-") as directory:
        for i, policy in enumerate(policies):
            name = policy["displayName"]
            if matches[name]:
                print(f"Already exists (review condition and channel manually): {name}")
                continue
            path = Path(directory) / f"policy-{i}.json"
            path.write_text(json.dumps(policy, indent=2), encoding="utf-8")
            run_gcloud("monitoring", "policies", "create", f"--policy-from-file={path}")
            print(f"Created: {name}")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--notification-channel", required=True)
    parser.add_argument("--uptime-check-id", required=True)
    parser.add_argument("--apply", action="store_true", help="Create missing policies; otherwise preview JSON only.")
    args = parser.parse_args(argv)
    try:
        policies = build_policies(args.notification_channel, args.uptime_check_id)
        if args.apply:
            apply_policies(policies, args.notification_channel, args.uptime_check_id)
        else:
            print(json.dumps(policies, indent=2))
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        parser.exit(1, f"Monitoring setup stopped: {exc}\n")


if __name__ == "__main__":
    main()
