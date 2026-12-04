# P02–P04 privacy operational acceptance

Date: 2026-12-04 IST. Owner policy decisions adopted; production acceptance **not recorded**. This is an operating and evidence checklist, not a legal certification. The owner is accountable for the review and delegates access only to named, authorized operators. Do not put actual records, private spreadsheet IDs, private user identifiers, access tokens, mailing content or credentials in this repository or support chats.

## P02 — retention and privacy rights operation

The [adopted policy](PRIVACY_RIGHTS_AND_RETENTION.md) defines the review triggers. On the first business day each month (IST), the owner reviews the following inventory, open privacy requests, exceptions, legal holds, and due record categories. Urgent rights requests, security incidents and holds are handled on receipt. Review is not deletion authorization.

| Inventory area | Verify privately and record non-personal evidence |
| --- | --- |
| ContactUs and HiringData Sheets | Owner/share roles, restricted access, closure/decision date source, review due dates, backups/version history, spreadsheets/trash/export copies |
| Submission mailbox + team notices | Approved account/operators, notification content, retention and deletion/backup capabilities, privacy contact access |
| Certificate registry and private archive | Access roles, annual need, publication permission and hide workflow, retention/soft-delete/versioning/lifecycle; no public bucket grants |
| Optional Drive exports, local copies and backups | Approved account, sharing, retention, restore/deletion procedure; if not used, privately confirm not applicable |
| Cloud Logging and log exports | Actual bucket location, retention and locks, enabled sinks and destination retention; legal/security minimum and any required location |
| Employee/HR records and rights evidence | Approved separate HR schedule, minimum necessary evidence, access restrictions, hold and review periods |

For each area record review date, accountable operator role, status, storage location/category, retention trigger, applicable legal minimum (or pending legal review), controls and next review date in the restricted register. Do not record record bodies or private identifiers in Git. Check whether the notified DPDP requirements apply at their phased commencement and whether CERT-In requirements apply; only change retention after documented assessment, approval and safe rollback. No automatic deletion. For open inquiries/applications, determine closure/decision from actual correspondence, not simply the receipt timestamp. Where uncertain, retain restricted and investigate. Record only counts and conclusions externally.

Create or designate an owner-only case register within the already approved private account, not a public or applicant-facing Sheet. Use a case reference, request category, received/acknowledged/verified/action timestamps, limited scope, decision/hold reason, next review and outcome. Keep necessary identifiers only in the restricted register or original record, not in public docs or duplicated emails. Check existing sender/record match, acknowledge within seven days internally, and confirm processing cessation/withdrawal or lawfully retained portions. For verified consent withdrawal, locate the exact original row, leave the original consent fields unchanged, enter a server/owner-generated UTC timestamp in the withdrawal field, restrict subsequent processing and verify readback. Never mass-update legacy or ambiguous rows. For certificate publishing withdrawal, use the authenticated hide action. A denied or uncertain identity stays restricted and receives no disclosure. Review case evidence for necessity under the approved policy.

Run a synthetic rights case in memory or a separately authorized isolated private test context: request, verify, record, apply withdrawal, restrict further work, read back, close, remove only exact test fixtures, and record aggregate pass/fail. Do not use production submissions or real applicant data as fixtures. The owner confirms the mailbox, register/access controls and actual review operation before signing P02 complete.

## P03 — notice acceptance

Review `apps/web/src/app/legal/privacy/page.tsx` and the corresponding consent wording in `apps/web/src/components/sections/submission-form.tsx`. The owner approved the organization, email, 18+ recruitment, optional phone and LinkedIn and possible overseas data processing. V2 describes these and the adopted retention procedure; the 18+ assertion is not age verification. Confirm actual processors and applicable obligations, including child-data handling/language/grievance requirements where applicable. Do not claim formal legal compliance. Approve exact notice text in the release commit. The notice is publicly accessible through both forms and legal navigation; it remains intentionally noindex, separate from product policies. Confirm the live HTML contains the approved version, both forms carry the same identifier, rights email is correct, optional inputs work and there is no resume upload.

## P04 — consent persistence

Existing columns must not move. Verify existing header meaning and downstream spreadsheet formulas, filters, protections, named ranges, external reports/integrations and append range assumptions privately before approving the proposed schema. The read-only checker below reports grid capacity, proposed columns and whether cells or formulas already occupy them. It cannot establish downstream dependencies or operator permissions for future writes.

| Sheet | Existing fields | Proposed headers in order |
| --- | --- | --- |
| ContactUs | A:E (name, email, message, receipt UTC, subject) | F: Consent Notice Version; G: Consent Purpose; H: Consent Acknowledgment; I: Consent Withdrawn At (UTC) |
| HiringData | A:J (name, email, phone, LinkedIn, cover letter, No Resume, role ID, title, location, receipt UTC) | K: Consent Notice Version; L: Consent Purpose; M: Consent Acknowledgment; N: Consent Withdrawn At (UTC) |

With existing authorized Mac tooling, run `python3 ops/privacy/check_consent_schema.py` from the website repository. Requires existing permission to mint a short-lived, Sheets-read-only access token for the backend identity. If permission/API is unavailable, do not grant it or enable an API just for this check; inspect the same ranges in the existing Google Sheets UI as the authorized owner. It reads only metadata and the prospective consent ranges, does not mutate any data, creates no files and prints only counts/status. Manually confirm legacy headers and downstream dependencies. If anything is occupied, stop; do not overwrite. If the grid is too narrow, a separate reviewed schema change is required.

After read-only review and separate schema-write approval, add only the exact header labels in the agreed ranges, preserve row order and existing data, and re-check. No historical consent backfill. The backend stores the notice version, route-derived purpose, affirmative caller assertion and blank withdrawal field with the original server UTC timestamp in a **single confirmed RAW append**. Protocol URLs remain `/contactus/consent-v1` and `/hiring/consent-v1`, but require `dil-website-v2`. Keep older routes unchanged and do not assert consent for old records.

Acceptance uses a separate, authorized isolated Sheet/test adapters with notifications disabled and synthetic fixtures only: valid contact, valid hiring with empty optional columns, missing/old notice rejection, negative acknowledgement, confirmed one-row write, unconfirmed write/no retry, withdrawal restricted workflow, exact cleanup and zero remaining fixtures. Verify actual data/consent cell order and one-row confirmation. Never test by writing arbitrary records to production. No new storage, service accounts, permissions, test dumps or secrets to Git.

After successful isolated acceptance, deploy matching backend with versioned gate off. Verify old routes and configuration without new writes. Enable gate only with owner authorization after schema and notice/rights gates; deploy the exact approved website commit and Firebase Hosting pin. Check health, status, robots, notice version, form markup and backend revision read-only, and observe monitoring/receipt outcomes. Roll back pinned website first (avoid loss of submissions) then disable backend gate if needed; do not delete consent records. Keep known release refs. Record evidence of successful rollout and unchanged historical rows before marking complete.

## Evidence record (aggregate, no personal data)

| Gate | Evidence required | State |
| --- | --- | --- |
| P02 policy | Owner adoption of rules and process | Adopted 2026-12-04 IST |
| P02 operational | Inventory, restricted register, documented review/hold and synthetic rights workflow | Pending |
| P03 approval | Owner-confirmed facts, exact notice text/commit approved | Facts confirmed; exact release pending |
| P03 live | Notice and form markup verified on public URL with matching revision | Pending |
| P04 schema | Read-only results, manual dependency checks, separately approved header change | Pending |
| P04 isolated | Atomic row/readback negative cases, withdrawal and cleanup verified | Pending |
| P04 live | Matched backend + website and pinned Hosting release, health and monitoring evidence | Pending |

Do not change audit status merely because this document or a candidate PR is merged.

## V2 candidate verification (local, 2026-12-04 IST)

A tests-first optional-field regression failed on the previous validation as expected. The modified website passed lint, TypeScript, 56/56 unit tests (submission module 100% measured line coverage, 97.58% branch coverage), and an indexing-enabled production build using the already installed matching dependency tree. The read-only schema checker passed 3/3 mock tests. The disposable isolated checkout was removed and verified absent. Fresh install and browser E2E are separate PR CI gates; no production records or credentials were used.
