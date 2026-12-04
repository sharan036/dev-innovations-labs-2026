# Contact and hiring — integration and privacy release review

**Review date:** 2026-12-02 (IST)
**Scope:** Next.js website (`apps/web`), contact/hiring legacy API adapters, website data-use notice.
**Release decision:** **NO-GO for live personal-data collection until the backend and privacy approval gates below are closed.** The current preview must keep `DIL_SUBMISSIONS_ENABLED=false`. This is an engineering readiness review, not a legal compliance certification.

**Current status (2026-12-04 IST):** historical NO-GO/candidate decisions below preceded the owner-approved live release. P01–P04 are now accepted at operational/release scope, including notice and versioned consent. Existing ContactUs/HiringData acceptance and isolated unit/CI evidence need not be repeated. F01 retains only ordinary production subject/one-row/consent and notification confirmation; S01 retains distributed abuse/idempotency. See [project audit](PROJECT_AUDIT.md) and [privacy acceptance](PRIVACY_ACCEPTANCE.md). No new production dummy records.

## 1. Confirmed data flow and inventory

Browser → same-origin Next.js form API → existing Cloud Run backend (`https://app-3rconxdx6q-uc.a.run.app`) → backend-controlled storage (existing Google Sheets tabs, with owner-confirmed synthetic readbacks; precise private settings and all release gates not independently confirmed).

| Data / processing | Purpose | Confirmed behavior / limitation |
| --- | --- | --- |
| Contact name, email, subject, message | Respond to project inquiries | JSON POST `/contactus`; approved legacy shape |
| Hiring name, email, phone, LinkedIn, cover letter, role ID | Recruitment follow-up | Multipart POST `/hiring`; title/location resolved against the legacy role registry |
| Résumé | Not collected | Website and deployed backend reject file uploads; future storage, scanning and deletion need separate approval |
| Consent and honeypot | Consent gate and spam mitigation | Checked by website, not forwarded or persisted; evidence/version recording must be addressed |
| Theme preference | Light/dark appearance | Browser local storage; no purpose of tracking identified in site code |
| Hosting/backend logs, email/WhatsApp and linked sites | Operations and direct communication | Third-party storage, processors, log retention and permissions need confirmation; no promises about unverified practices |

No new sheet, tab, database or directly connected Sheets client was created. The owner's requirement is to reuse the existing hiring tab; the actual destination for each legacy route, including whether both write to that tab, must be established from authorized backend configuration rather than guessed. Do not copy applicant records, sheet IDs or credentials into code, screenshots, notes or public tickets.

## 2. Engineering controls reviewed

- Preview forms start disabled in server-rendered HTML and require a successful no-store `GET /api/submission-status` returning exactly `enabled: true`. Runtime failure, invalid response, lack of JS, or disabled flag leaves data entry and submission off. Direct contact and notice links remain available. The status endpoint reports the forwarding gate only; it is not a health or Sheets-connectivity check.
- Both POST routes independently enforce the same server-only flag, same-origin guard, bounded multipart input, validation, affirmative consent, honeypot, per-instance rate cap, fixed HTTPS target, timeout and sanitized errors. No automatic retries of mutations. The UI does not confirm receipt on upstream failure.
- The application uses no direct Sheets credentials, application records are not intentionally persisted in the website, and the adapters do not log submission bodies. The edge/runtime and legacy backend are outside this assurance. The flag cannot disable any public legacy endpoint reached independently.
- A 2xx API acknowledgement is not proof that a row was durably written. An upstream timeout after a successful write may cause a duplicate if the user retries. Verify durable acknowledgement and deduplication/idempotency at the backend.
- Website data-use notice at `/legal/privacy` describes fields, purposes, forwarding, preview state, known gaps, browser preference and external links; supplies an existing contact for privacy requests. It is separate from the unchanged BeerMug product policy/terms and remains noindex.
- The frontend does not verify whether role interests are active vacancies. Do not represent them as confirmed openings without owner review.

## 3. Backend integration acceptance — outstanding gates (updated by section 10)

The local integration harness exercises real browser form submission and the production validation/forwarding code against an in-memory fake legacy endpoint. The fake captures requests, not spreadsheet rows. It verifies field keys, exact destinations, role mapping, no upload, literal formula-like text, phone number preservation, upstream failure handling and explicit retry in the UI. The real Google Sheets API/service-account permission and storage are not covered by this harness.

Use an approved isolated staging backend with an authorized test copy or test range (not a new production tab). Before any test, confirm test destination and disable unrelated notifications, recruitment workflows and automations. Do not use genuine personal data or send test writes to the production sheet by default.

| Gate | Required evidence | Status |
| --- | --- | --- |
| Existing destination | Restricted Sheet link, approved tab name(s) and header/column mapping for both routes; confirmation of same hiring tab requirement | Blocked — backend config/Sheet access unavailable |
| Backend | Source or redacted configuration, write identity, access controls, staging endpoint and response contract | Blocked |
| Row readback | Approved synthetic marker per route, exactly one expected row, correct cell mapping, timestamp/role and successful acknowledgement only after durable write | Partial — owner confirmed one contact row from the legacy live smoke test (section 8); subject mapping, duplicate check, hiring and rebuilt-site staging remain open |
| Safe cell handling | Use Sheets `valueInputOption=RAW` or equivalent safe literal storage; read back harmless `=1+2` as literal text and `+91…` as a string; protect exported CSVs if used | Not run |
| File lifecycle | Reject uploaded files; no live file storage | Verified locally and enforced by the deployed API; future uploads out of scope |
| Errors and deduplication | Simulate failed write, timeout after commit and retry; no duplicate or misleading success | Not run against real backend |
| Cleanup | Owner-approved removal of identified synthetic rows/files only; verify no genuine data changed | Not run |

## 4. Privacy and security release checklist

- [ ] Owner/authorized backend operator verifies existing Sheet route mapping, allowed editors/viewers, private sharing, minimum necessary permissions for service identity and access review. Use server credentials only; never share private keys in chat or commit them.
- [ ] Document exact purposes, contact/controller identity, relevant processors and hosting locations, any transfers, access control, monitoring and incident escalation. Confirm logs do not retain raw personal data unnecessarily.
- [ ] Confirm necessity of mandatory phone and LinkedIn fields; review optional résumé handling, approved applicant age policy and treatment of any children's data before opening submissions.
- [ ] Agree documented retention and deletion periods for inquiries, unsuccessful/successful applications, attachments, backups, logs and consent records. Assign an owner and test actual deletion/access/correction/grievance/withdrawal workflow using synthetic records.
- [ ] Record evidence of consent (time, purpose, notice version and withdrawal handling) in authorized backend while preserving legacy compatibility. Do not claim consent is stored by the current website.
- [ ] Harden distributed abuse prevention, validate backend authentication/authorization and execution permissions, scan malicious uploads, prevent formula execution and protect private storage. Review idempotency and operational failure paths.
- [ ] Approve final website privacy notice with verified facts, working contact/rights mechanism and applicable legal review. Remove the preview caveats and change indexing only following approval. Preserve the separate app-specific legal documents.
- [ ] Complete real staging test above and record pass/fail, reviewer, cleanup and sign-off; then authorize production activation separately.

## 5. Reference standards

The Indian Digital Personal Data Protection Act, 2023 and final DPDP Rules, 2025 are useful readiness baselines for clear purpose/notice and consent, reasonable safeguards, retention and rights/grievance handling. Under G.S.R. 843(E) of 13 November 2025, the main substantive provisions listed in clause (c) commence 18 months after publication (13 May 2027); the final rules also have phased commencement. As of this review, do not claim every provision is already effective or that this checklist establishes legal compliance. Obtain advice on currently applicable and upcoming obligations.

- [India Code — DPDP Act](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf)
- [MeitY — commencement notification G.S.R. 843(E)](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf)
- [MeitY — final DPDP Rules G.S.R. 846(E)](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [Google Sheets — value input options](https://developers.google.com/workspace/sheets/api/guides/values)

## 6. Local test evidence

Clean `npm ci`, ESLint, strict TypeScript, 22/22 unit tests (submission adapter 99.38% line coverage), production build, and 38/38 Chromium Playwright checks passed using the production build and mock upstream. See the project memory for scope and limitations. No production records created, and no live Google Sheet integration pass is claimed.

## 7. Owner-authorized live legacy smoke test (2026-12-02 IST)

At the owner's explicit request and subsequent confirmation, sent exactly one clearly marked synthetic contact inquiry and one synthetic hiring application through the **currently deployed legacy website**, while the rebuilt site's forwarding gate remained off. Direct Cloud Run connectivity from the isolated development environment timed out before any POST. The live website provided the alternative path. No genuine applicant data, résumé or credentials were used; neither request was retried.

| Route | Test marker | Observed result |
| --- | --- | --- |
| Contact | `DIL-SHEET-20261202-7146-C` | The legacy form cleared after sending; checked its source and confirmed reset occurs after a successful Axios POST. Backend acknowledgement observed indirectly; row not independently confirmed. |
| Hiring | `DIL-SHEET-20261202-7146-H` | Legacy frontend displayed `Internal Server Error` returned by the backend. No confirmation of write; do not retry until owner checks whether a partial write occurred. |

The owner will check the existing Sheet for both names (`DIL QA Contact 7146`, `DIL QA Hiring 7146`) and report the destination tab and row presence. No data cleanup was performed. An acknowledged contact submission does not establish durable Sheet storage, and the hiring error does not prove that no row was written. Root-cause diagnosis requires authorized backend configuration/log inspection; credentials and actual applicant records must not be shared. The full release checklist remains open. This limited owner-authorized live smoke test is not a successful staged end-to-end acceptance of the rebuilt website.


## 8. Owner-confirmed contact readback (2026-12-02 IST)

The owner supplied this synthetic row from the existing Google Sheet after the authorized legacy-site test:

| Field | Readback |
| --- | --- |
| Name | `DIL QA Contact 7146` |
| Email | `dil-contact-7146@example.invalid` |
| Message | Contains exact marker `DIL-SHEET-20261202-7146-C` and synthetic-test instructions; matches submitted message |
| Timestamp | `2026-12-02T16:06:20.211Z` |
| Subject | Not visible in the supplied row; submitted as `[TEST ONLY] DIL-SHEET-20261202-7146-C`; confirm header/column mapping, do not assume it was dropped |
| Hiring row | Not yet confirmed; the earlier application returned Internal Server Error |

Contact storage is confirmed by the owner's readback of the synthetic row. Exact tab, full column mapping, one-row uniqueness, permissions, safe literal handling and rebuilt-site staging are still not independently verified. Do not retry hiring until the owner confirms whether its marker exists. No deployment or flag change was made; the full privacy and integration release gates remain open.

## 9. Backend source review after owner provided access (2026-12-02 IST)

Source review confirms the existing separate contact and hiring tab routing, shared configured spreadsheet and literal RAW writes. The legacy contact write omitted subject; a separate backend review branch proposes adding it after the existing columns, subject to actual header approval. A local Firebase-style pre-read multipart reproduction failed with the old parser; the candidate handles buffered request bytes. The deployed hiring failure still requires logs/row readback to verify. The candidate treats Sheet acknowledgement as authoritative and mail as best effort. Fourteen local mocked tests passed on Node 22, including entrypoint assembly. The backend review branch is not deployed, and no production configuration or Sheet records changed. The private backend review holds deployment/security details; public forwarding remains disabled until the full staging and privacy gates pass.

## 10. Deployed contract and owner readback (2026-12-02 IST)

The hardened backend was deployed by the owner after 19/19 backend tests passed. The owner authorized one synthetic write per route on the deployed contract; the API acknowledged both. The owner supplied the matching ten-column hiring readback (including No Resume, exact role mapping and UTC timestamp). The earlier contact readback in section 8 remains valid, but the latest contact row/subject and one-row uniqueness still need confirmation. No extra live writes or deletion were performed. Existing email notifications remain enabled as directed by the owner; actual delivery was not verified.

Current website candidate removes résumé collection, refuses any submitted résumé field, and reports uncertain upstream failures without encouraging a blind retry. The backend confirms a single-row RAW Sheets write before acknowledging success. The privacy/retention, consent evidence, rights workflow, edge abuse protection and staged website acceptance requirements above remain open. No public live forwarding or legal approval is asserted.


## 11. Production hardening follow-up (2026-12-03 IST)

Owner subsequently activated production website forwarding; see [release evidence](WEBSITE_RELEASE.md). The earlier preview-only decision documents the unresolved release gates, not the current production flag. A focused candidate validates exact route-specific durable-write acknowledgements and rejects undeclared fields and files before forwarding. Consent records, retention, effective IAM, cross-instance abuse/idempotency and final notice approval remain open. See [current hardening plan](PRIVACY_SECURITY_HARDENING.md). No live test write, schema change or production configuration change.
