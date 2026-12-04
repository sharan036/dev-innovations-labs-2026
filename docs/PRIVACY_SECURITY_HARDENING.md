# Production privacy and security hardening — 2026-12-03 (IST)

Scope: the live DIL website and its existing authorized integrations. This is an engineering acceptance plan, not a legal compliance certification. Preserve the single homepage, private administrator boundary, existing Sheets/QR contracts and production revision until the owner approves a release. No new tracking service, budget, database, identity, permission, live test write or data deletion is authorized by this document.

**Current audit (2026-12-04 IST):** [Project audit](PROJECT_AUDIT.md) supersedes historical open/candidate states below. P01–P04 accepted and deployed. Scoped credential and IAM mitigation and core certificate workflows were already accepted; only S01 cross-instance/durable duplicate protection and specific outstanding evidence under S02–S04 remain. Detailed private IAM/key evidence stays outside the public repository. Do not repeat approved prior checks.

## 1. Current baseline and first candidate

- Contact and hiring are owner-enabled in production. Earlier authorized synthetic backend writes and hiring readback, administrator authentication/TOTP, certificate upload/display and monitoring console checks are completed evidence; do not repeat them merely for a new checklist. The exact latest contact subject/one-row readback, final notice and retention approval are separate open items.
- The backend source contract confirms a single-row literal Sheets write before the route-specific HTTP 200 receipt, with email best effort. The candidate website verifies that exact, short acknowledgement using a bounded streamed comparison; it treats other responses as unconfirmed and never retries a mutation. No payload keys or backend destinations change. Source review is not proof of a fresh production write.
- Both form adapters now allow only their declared text fields, rejecting unknown fields and all file parts without forwarding or reflecting their contents. The existing consent/honeypot, field validation, byte caps, no-store responses and safe logging remain. This provides stricter local input minimization, not a new consent database or a distributed abuse system.
- The website notice describes the current collection and acknowledges that retention and consent evidence are unresolved. No final retention period, legal approval or additional data collection has been invented. The notice stays noindex until approval.
- The existing privacy review describes pre-activation release gates. Production was activated by the owner afterward; this is not evidence that the remaining privacy/security gates were closed. See [submission review](SUBMISSION_PRIVACY_REVIEW.md), [release evidence](WEBSITE_RELEASE.md) and [optimization](PRODUCTION_OPTIMIZATION.md).

## 2. Initial proposal (superseded by the 2026-12-04 operating design)

See [privacy rights and retention](PRIVACY_RIGHTS_AND_RETENTION.md) for the owner-approved review triggers and revised legal retention gate. The original proposal below is historical, not a deletion authorization.

| Data category | Proposed operating rule, subject to owner and applicable legal review |
| --- | --- |
| Project inquiries | 180 days after closure, unless a documented ongoing business or legal need applies |
| Unsuccessful applications | 90 days after decision, unless a longer talent-pool period has been explicitly agreed |
| Successful applications | Transfer only necessary records to the approved HR policy |
| Certificate records and artwork | Keep only while needed for legitimate verification; review annually. Public artwork needs recipient permission and a workable withdrawal/hide process |
| Operational logs | 30-day target, subject to necessary security/legal retention and actual configured log buckets |
| Consent and rights-request records | Minimum necessary evidence of purpose, notice version, verified acknowledgement/time, and any withdrawal; define retention and storage before implementation |

Before the final notice is approved, confirm controller/contact identity, actual processors/hosting, access and minimization rules (including whether phone and LinkedIn must remain mandatory), applicable legal obligations, retention across Sheet/mail/export/backup/log copies, recipient artwork permissions, and a practical access/correction/deletion/withdrawal/grievance process. Verify request identity proportionately, restrict access to authorized operators, record completion without unnecessary personal data, and test only isolated synthetic records. No automated deletion or real-data migration without a separate approved plan. Keep the separate BeerMug product policy and terms intact.

## 3. Production acceptance gates

| Check | Evidence required |
| --- | --- |
| Website candidate | Local regression + CI; release only after matching backend acknowledgement contract confirmed by owner |
| IAM and credentials | Read-only inventory of actual runtime identities, direct and inherited roles, resource-level access, and user-managed key status; retain least privilege and review historical credentials privately |
| Sheet and notification handling | Existing destination/header/subject/one-row evidence, restricted editors/viewers and actual notification and log behavior; no repeated production submission |
| Consent evidence | Backend-compatible version/time/purpose record and verifiable withdrawal handling; separate backend/schema approval, not an analytics event |
| Abuse and idempotency | Authoritative cross-instance limits and a durable duplicate/uncertain-write strategy across all ingress paths; stage with mocks/approved isolated test destination; no fake traffic to production |
| Certificate privacy | Record only missing negative access, duplicate archive and hide/re-show evidence, effective bucket permissions and approved recipient policy |
| Operational privacy | Review log access/retention and service configuration; no raw form bodies or credentials in evidence |
| Release recovery | Exact previous Hosting version, current ready revision, rollback plan and owner acceptance before release |

## 4. Read-only owner inventory

Use the authorized Mac gcloud session in the existing project. Limit output to resource/role metadata; do not print runtime environment variables, keys, tokens, applicant records, private links or entire policies. Inspect inherited folder/organization roles and resource-specific access in IAM separately: direct project bindings alone are not an effective-access audit.

```sh
(
  set -e
  PROJECT=beermuggame-e46d3
  REGION=us-central1
  for SERVICE in dil-website app; do
    printf '\n=== %s ===\n' "$SERVICE"
    SA="$(gcloud run services describe "$SERVICE" \
      --project="$PROJECT" --billing-project="$PROJECT" --region="$REGION" \
      --format='value(spec.template.spec.serviceAccountName)')"
    test -n "$SA"
    printf 'Direct project roles (not inherited or resource-level access):\n'
    gcloud projects get-iam-policy "$PROJECT" \
      --project="$PROJECT" --billing-project="$PROJECT" \
      --flatten='bindings[].members' \
      --filter="bindings.members=serviceAccount:$SA" \
      --format='table(bindings.role,bindings.condition.title)'
    printf 'User-managed key metadata (no key material or identifiers):\n'
    gcloud iam service-accounts keys list --iam-account="$SA" \
      --project="$PROJECT" --billing-project="$PROJECT" --managed-by=user \
      --format='table(validAfterTime,validBeforeTime,disabled)'
  done
)
```

If a command requires additional access or API activation, stop rather than grant permissions or enable APIs automatically. The owner should review historical service account key retirement through the private authorized backend records. Do not revoke a live runtime identity or change IAM blindly; promptly retire confirmed exposed keys with a verified replacement and incident review. No key export or secret retrieval is needed.

Official guidance: [Service account key management](https://docs.cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys), [list key metadata](https://docs.cloud.google.com/iam/docs/keys-list-get), [least privilege for service accounts](https://docs.cloud.google.com/iam/docs/best-practices-service-accounts), [project IAM policy read](https://docs.cloud.google.com/sdk/gcloud/reference/projects/get-iam-policy).

## 5. Release boundary

The candidate uses the existing contracts and no new dependencies. Test isolated locally/CI with fake data and a fake backend; do not send real requests to Sheets or modify a certificate. The owner must review the candidate and confirm the matching deployed backend contract before a website release. Backend implementation, persistent data schema, actual IAM changes and final legal notice approval require a separate approved step. Production search indexing, monitoring and approved live services must otherwise stay unchanged.

## 6. Candidate verification

Node 24.22.3: clean dependency install (`npm ci --ignore-scripts --engine-strict`), lint, strict typecheck, **47/47 unit tests**, default preview and explicit indexing-enabled builds passed. Five new unit regression cases cover exact route-specific acknowledgements, wrong/empty/oversized/partial/split responses, extra/file fields and no forwarding on rejected input; three initial reproduction tests failed as expected before implementation. Instrumented submission adapter: 100% line coverage, 97.37% branch coverage; all measured modules: 96.27% line coverage. Production dependency audit reported zero vulnerabilities at test time.

The full local Chromium suite produced nine successful HTTP-level cases; the remaining 43 browser-dependent cases could not launch because the system Chromium target is absent. The Playwright browser download was denied. Four targeted HTTP-level checks also passed in the indexing-enabled build. Web rebuild checks run [47118545230](https://github.com/sharan036/dev-innovations-labs-2026/actions/runs/47118545230) completed successfully for PR #21, closing the local browser-run limitation at CI level. The candidate was merged at `684590c` but not deployed; previous production/browser acceptance is not evidence for this new candidate. Tests use mock submissions only.

## 7. Owner-approved production access-hardening update (2026-12-03 IST)

The owner performed separately approved access-hardening maintenance and confirmed the expected configuration readback. The owner reported existing administrator/certificate workflows passed before the final maintenance action. After the action, the public liveness and submission-availability endpoints returned the expected successful responses. These checks do not prove fresh writes, notification delivery, effective permissions across all resource scopes, or every authenticated operation after the final action.

A credential observation window is open. Verify normal authorized backend activity and review the private acceptance evidence before closing this gate or performing irreversible credential cleanup. Detailed IAM and credential findings are intentionally not published. No new test record, website deployment, DNS change, budget or application-data mutation was performed during this maintenance. Keep the merged website candidate separate from this observation and release it only with explicit owner approval. The retention proposals and remaining consent, abuse, duplicate-submission, certificate privacy and operational privacy gates are unchanged.
