# Production monitoring — Dev Innovations Labs

Status (2026-12-04 IST): **dashboard, public uptime check and six policies provisioned and owner-confirmed operational; actual memory warning delivered; seven-day numerical baseline pending.** See [current project audit](PROJECT_AUDIT.md). Existing project `beermuggame-e46d3`, region `us-central1`, website service `dil-website` and backend service `app`. No application, hosting, IAM, DNS, storage, or data changes. Existing cloud access is required; never copy access tokens, environment values, full request logs, or personal data into this repository or chat.

## 1. Establish inventory (read-only)

From the owner's authenticated Mac:

```sh
PROJECT=beermuggame-e46d3
REGION=us-central1
gcloud run services list --project="$PROJECT" --region="$REGION" \
  --format='table(metadata.name,status.latestReadyRevisionName)'
gcloud monitoring dashboards list --project="$PROJECT" \
  --format='table(displayName,name)'
gcloud monitoring uptime list-configs --project="$PROJECT" \
  --format='table(displayName,monitoredResource.labels.host,httpCheck.path,period)'
gcloud monitoring policies list --project="$PROJECT" \
  --format='table(displayName,enabled)'
```

Review existing policies, dashboards and uptime targets before creating any new resources. If a relevant object already exists, inspect and reuse it; do not duplicate or overwrite it. Check the existing Cloud Billing budget and notification channel in console. Do not share email addresses, billing IDs, private logs or token values. If permissions are missing, request the minimum relevant Monitoring/Billing role through the owner, not broad project administration.

## 2. Operational dashboard

The checked-in [Cloud Run dashboard](../ops/monitoring/cloud-run-dashboard.json) uses only native service metrics, scoped to the existing project, region and two services. It shows requests/sec, 4xx and 5xx responses/sec, p95 container request latency, CPU/memory utilization p95, mean instance counts. Distribution metrics are aggregated across the matching revision/response series; counts are rates, not unique visitors. Cloud Run request counts include automated traffic, can exclude requests that never reach containers, and do not count cached Firebase Hosting asset traffic. Container latency excludes startup and is not browser LCP or full network latency. An empty graph is missing/not-yet-visible telemetry, not zero traffic or proof of availability.

Validate the dashboard against the actual Cloud Monitoring API before provisioning it. The API validate-only request does not persist a dashboard even though the CLI may print a Created message. Only create it once after inventory confirms no equivalent dashboard, with owner approval:

```sh
gcloud monitoring dashboards create --project="$PROJECT" \
  --config-from-file=ops/monitoring/cloud-run-dashboard.json --validate-only

# Only if validation passes and no equivalent exists:
gcloud monitoring dashboards create --project="$PROJECT" \
  --config-from-file=ops/monitoring/cloud-run-dashboard.json
```

Open Monitoring → Dashboards → DIL Production — Cloud Run. Select a recent 7-day window; confirm both services' labels, data freshness, query behavior and units. Compare against the same interval in each built-in Cloud Run Metrics tab. Record the created dashboard ID and actual observations; do not invent data or treat missing series as failure.

## 3. Public uptime check (one canonical target)

Use the existing uncached `GET https://devinnovations.co.in/api/health`, expected HTTP 200 and JSON status `ok`. This is liveness through the public hosting route, not readiness, certificate, Google Sheets or end-to-end submission validation. No test writes.

After reviewing usage and costs, and only if no equivalent check exists:

```sh
gcloud monitoring uptime create "DIL website public health" \
  --project="$PROJECT" \
  --resource-type=uptime-url \
  --resource-labels="host=devinnovations.co.in,project_id=$PROJECT" \
  --protocol=https --port=443 --validate-ssl=true \
  --path=/api/health --request-method=get --status-codes=200 \
  --matcher-type=matches-json-path --json-path='$.status' \
  --matcher-content='"ok"' --json-path-matcher-type=exact-match \
  --period=5 --timeout=10 --regions=asia-pacific,europe,usa-iowa
```

For JSONPath exact matching, the matcher content must itself be valid JSON; the shell single quotes preserve the inner JSON double quotes around ok. Re-list and open Monitoring → Uptime checks. Verify actual results from the three configured regions over multiple intervals. Do not simulate a production outage. One five-minute check across three regions schedules roughly 25,920 executions in a 30-day month; billing depends on the project's aggregate usage, and requests can consume Cloud Run resources. Check [observability pricing](https://cloud.google.com/products/observability/pricing), including alert pricing, before provisioning. No new paid synthetic monitor or scheduler is required.

## 4. Alerts (review before enabling)

Use an existing verified owner-operated email notification channel if available, or create/verify the channel in the console with the owner's chosen address. Do not enable a policy without a confirmed recipient. Initial settings (calibrate to baseline; see activation evidence below):

| Signal | Starting condition | Response |
| --- | --- | --- |
| Public liveness | Failures in at least two check locations for 10 minutes | Check Hosting pin, website health and recent Cloud Run errors |
| Container 5xx | Above 5% and at least 5 failures per 5 minutes, sustained 10 minutes, by service | Review aggregate error trend and deploy history |
| Request p95 latency | Over 2 seconds for 15 minutes, by service, with at least 20 requests per 5 minutes | Investigate startup/routing/backend; don't use as browser performance |
| CPU / memory p95 | Over 80% / 85% respectively for 15 minutes, by service | Review load, saturation and scaling; no automated resize |
| SSL expiry | Fewer than 15 days remaining in any reporting check location for 10 minutes | Review managed certificate and domain status; no DNS changes |

These are preliminary triage thresholds, not an SLA. Handle idle/absent metrics as missing data; the separate uptime monitor checks public liveness. Review each policy's metric, notification channel and cost before enablement, verify it appears enabled and review its condition preview. Record actual policy IDs and alert recipient confirmation. No service changes, forced outage, automated remediation or spend caps.

### Remaining policies: preview and explicit owner activation

Use the standard-library Python helper from the repository root. It generates the three scoped PromQL percentile policies and one SSL expiry policy. It needs an existing enabled email channel and the exact check ID. Preview does not call Google Cloud.

```sh
python3 ops/monitoring/create_alert_policies.py \
  --notification-channel "$ALERT_CHANNEL" \
  --uptime-check-id "$UPTIME_CHECK_ID"
```

Review the JSON and [Google Cloud Observability pricing](https://cloud.google.com/products/observability/pricing). Then repeat with `--apply` to create the missing policies on the owner-authenticated CLI. The helper checks the project-specific channel and canonical HTTPS check before any writes. It skips an enabled policy with the same name (inspect its actual condition/channel manually), stops for duplicate or disabled matches and never updates/deletes policies. It stops on a failed command; use a fresh inventory before retrying. Run a single instance at a time; concurrent creation is not supported. No application deploy, new check or real email address in the repository.

```sh
gcloud monitoring policies list --project="$PROJECT" \
  --format='table(displayName,enabled,severity,name)'
```

Use the returned channel resource name and the final component of the existing uptime resource name as the two input values. In Metrics Explorer or each condition preview, verify data and units before treating alerts as operational. Distribution bucket counts are aggregated by service and bucket boundary before p95 calculation; latency is in milliseconds and utilization uses fractions. Empty/low-volume signals are not proof of availability. The separate check covers public liveness. Regional TLS minimum uses the existing SSL-expiry metric in days.

Local mock-only checks: `(cd ops/monitoring && python3 -m unittest -v test_alert_policies.py)`. Live API creation, data and notification delivery must be verified separately. No deliberate production failure.

## 5. Aggregate lead outcomes and Search Console

Existing server logs include event `submission_outcome`, `kind`, `outcome`, and `durationMs` only for 200/502 handling. Use a scoped, bounded read-only query; no raw requests, email, messages, certificate IDs or other user data:

```sh
(
  set -o pipefail
  PROJECT=beermuggame-e46d3
  gcloud logging read \
    'resource.type="cloud_run_revision" AND resource.labels.service_name="dil-website" AND resource.labels.location="us-central1" AND jsonPayload.event="submission_outcome"' \
    --project="$PROJECT" --billing-project="$PROJECT" --quiet \
    --freshness=7d --limit=200 \
    --format='value(jsonPayload.kind,jsonPayload.outcome)' \
    | sort | uniq -c
)
```

Share only aggregate counts by form kind and outcome, not individual event timestamps, request details or lead records. If the command fails, do not interpret empty output as success. If the grouped counts sum to 200, label the sample capped. With no returned rows, record no observed matching events rather than no leads.

This is a capped inspection, not an exhaustive conversion metric. If the limit is reached, report truncation; no events is not proof of zero leads. An acknowledgment is an upstream acknowledgment, not unique users or verified Sheet rows. Unconfirmed means upstream outcome not proven; don't replay requests. No new log-based metrics, shipping logs or third-party analytics. Before a visitor/conversion tracking integration, approve privacy/consent, retention, access, legitimate event definitions and provider settings.

Owner supplied a three-month Web baseline (20 clicks, 787 impressions, 2.5% CTR, average position 18.6); see [production optimization](PRODUCTION_OPTIMIZATION.md#organic-search-baseline--owner-screenshot-2026-12-03-ist). In existing Search Console, review Performance → Search results over a 28-day window (clicks, impressions, CTR, average position) and mobile/desktop Core Web Vitals once Google provides field data; keep lab Lighthouse and field data separate. Don't re-submit the confirmed sitemap. No ranking promises.

## 6. Cloud Billing

**Owner decision (2026-12-03 IST): skip budget creation.** No budget or spending cap was created. Do not provision a budget, Pub/Sub topic, billing disablement, automatic remediation or billing notification until explicitly requested again. If re-opened later, review project-scoped costs, approved amount, currency and recipients first. Use explicit `--project` and `--billing-project` for account-scoped gcloud commands to avoid the unrelated CLI default project; do not enable APIs or change other projects as a side effect.

## 7. Acceptance and support

- [x] Owner read-only inventory returned both services and no existing dashboards, uptime checks or policies.
- [x] Dashboard passed API validation and owner confirmed creation/readback.
- [x] Canonical HTTPS uptime check created and listed.
- [x] Enabled owner-selected email channel and all six policies created/read back; helper preview and live CLI creation succeeded.
- [x] Owner confirmed the uptime, dashboards and alerting console checks were working (qualitative owner acceptance, not independent metric readback).
- [ ] Record numerical regional check results and dashboard series baseline; distinguish no data from zero.
- [x] Actual high-memory warning email delivered (owner evidence, 2026-12-03 IST). This verifies that policy/channel delivery, not all other policies. Do not simulate production failure.
- [ ] Seven-day request/error/latency/resource baseline recorded; no unverified visitor metrics.
- [x] Owner-provided three-month Search Console historical baseline recorded.
- [ ] Aggregate submission outcome evidence, 28-day Search Console metrics and query/page breakdown recorded.
- **Not in scope:** monthly budget alerts (owner explicitly declined creation).
- [x] Retention/rights and versioned consent accepted at scoped operational/release level (P02–P04; see [privacy acceptance](PRIVACY_ACCEPTANCE.md)). Ongoing legal/log access and retention review remains tracked; no external analytics added.

Official references: [Cloud Run monitoring](https://docs.cloud.google.com/run/docs/monitoring), [Cloud Run metric descriptors](https://docs.cloud.google.com/monitoring/api/metrics_gcp_p_z), [dashboards API](https://docs.cloud.google.com/monitoring/dashboards/api-dashboard), [dashboard CLI validation](https://docs.cloud.google.com/sdk/gcloud/reference/monitoring/dashboards/create), [uptime CLI](https://docs.cloud.google.com/sdk/gcloud/reference/monitoring/uptime/create), [Cloud Monitoring alert policies](https://docs.cloud.google.com/monitoring/alerts/using-alerting-ui), [pricing](https://cloud.google.com/products/observability/pricing), [budget alerts](https://docs.cloud.google.com/billing/docs/how-to/budgets).


## Owner activation evidence — 2026-12-03 IST

Owner validated the dashboard configuration using --validate-only and successfully created dashboard `7c436136-c2df-4cde-ba65-3562a276ac15`. The CLI printed a preview ID during validation; only the subsequent actual create persists the resource. Confirm via dashboard list and inspect charts before claiming data acceptance. The initial uptime check failed with INVALID_ARGUMENT because the exact JSONPath matcher expected a JSON string literal; corrected the command to pass double quotes inside shell single quotes. The corrected create succeeded; owner listed one uptime check `dil-website-public-health-_mPGVHv0ZaM` at /api/health every 300 seconds and one dashboard. Healthy regional measurements and populated chart data are still pending acceptance.

- Owner installed gcloud beta commands, created and listed the enabled email channel DIL Production Alerts; the listing omitted verification status (not necessarily required for email). No private recipient address is stored here.
- Owner created and listed enabled alert policies DIL Website - Downtime (CRITICAL, ID `15294918796125935377`) and DIL Cloud Run - High 5xx Error Rate (ERROR, ID `5360525030566144206`). Downtime uses at least two failing check locations sustained ten minutes; 5xx uses the ratio plus count noise guard above. Actual condition data/notification delivery still need verification.
- Owner merged PR #15 at `d3436e0`, previewed the four definitions, and ran the explicit apply command. All four creates succeeded. Final CLI readback confirmed six enabled policies:

| Policy | Severity | Policy ID |
| --- | --- | --- |
| DIL Website - Downtime | CRITICAL | `15294918796125935377` |
| DIL Cloud Run - High 5xx Error Rate | ERROR | `5360525030566144206` |
| DIL Cloud Run - High p95 Latency | WARNING | `17262410804273795073` |
| DIL Cloud Run - High CPU | WARNING | `17262410804273798540` |
| DIL Cloud Run - High Memory | WARNING | `16462257054651390520` |
| DIL Website - SSL Expiry | WARNING | `17422232211084821425` |

- Budget inventory printed no rows. The account-scoped CLI command prompted for API enablement in an unrelated default project and the owner allowed it; no budget was created. Do not alter or disable that unrelated project's services as part of DIL monitoring. Owner explicitly declined budget creation.
- Resource provisioning is complete for the requested scope. Actual dashboard metrics, check outcomes, policy evaluation and alert delivery must not be inferred from successful creation. No website/backend redeployment or live failure injection.

- After reviewing the requested Monitoring console checks, the owner reported all working. Record owner-confirmed operational views; no individual time-series values, uptime percentage, incident history or delivered notification evidence were supplied. Proceed with bounded read-only outcome counts and Search Console/Cloud Run baseline.

## Reconciled operational acceptance — 2026-12-04 IST

The owner previously supplied an actual high-memory warning for the backend `app`. The optimized revision `app-00025-voq` initially showed median p95 memory utilization 43.95% (8 finite samples, none above 85%) versus 95.95% (131 finite samples, 126 above 85%) on `app-00024-diz`. See [backend memory readback](https://github.com/sharan036/Dev-backend/blob/main/README.md#initial-production-memory-readback-2026-12-04-ist). This is initial before/after evidence, not a new measurement of active `app-00027-wez`. Dashboard, uptime and all six policy provisions need not be recreated. O01 representative 24-hour workload observation and O03 seven-day numerical series and aggregate receipt counts remain; no false incident, live load test, new collector, threshold change or budget.
