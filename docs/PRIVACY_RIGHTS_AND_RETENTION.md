# Website privacy operations — P02–P04 (2026-12-04 IST)

**Status: operating policy adopted by the owner on 2026-12-04 (IST); scoped production implementation accepted on 2026-12-04 (IST).** Dev Innovations Labs is the responsible organization, and the owner monitors the existing privacy contact. The owner approved the review triggers, monthly review, seven-day internal acknowledgement target, restricted case register and legal holds. The owner also confirmed adult-only hiring (18+), overseas Google processing and optional hiring phone/LinkedIn. The owner separately approved the exact new header change and coordinated release; no production test writes, automatic deletion, new IAM permissions or legal certification are authorized.

## Retention and deletion

| Record type | Review trigger / operating rule |
| --- | --- |
| Closed inquiry | 180 days after closure |
| Unsuccessful application | 90 days after decision |
| Successful application | Transfer only necessary records to an approved HR retention policy |
| Certificates and associated artwork | Annual necessity review; public publication only with recipient permission |
| Technical/security/processing logs | Inventory and retain for the applicable statutory period; do not shorten existing retention before review |
| Consent and rights-request evidence | Minimum necessary, linked to a documented purpose and legal retention schedule |

The review triggers **do not authorize automatic deletion**. At review, determine purpose still needed, applicable law, security investigations, and documented retention holds. Stop unnecessary use, restrict access to retained records, and remove data when the applicable retention requirement expires and no other legitimate/legal need applies. Apply the decision to Sheets, email, exports, Drive/Storage copies, backups, and logs as appropriate. Do not change historical records or retention settings silently.

The previous 30-day log target is superseded as a design assumption. Review the Indian Digital Personal Data Protection Act 2023 commencement notification and notified 2025 Rules (including subsequent corrigenda). Core notice, consent and rights provisions and rules 3, 5–16 phase in after 18 months from the November 2025 Gazette publication. Rules 6 and 8 include one-year retention requirements for specified security/processing purposes; do not apply a blanket one-year rule to every personal-data category. CERT-In's 2022 Directions require covered entities to retain ICT system logs for 180 days, with location requirements in the Directions and associated FAQs. Confirm applicability and storage/location requirements with qualified Indian legal advice; do not assume that the website is fully compliant or that every class of data has the same statutory period.

Official sources: [MeitY DPDP Rules, timeline and corrigendum](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025), [Gazette commencement](https://egazette.gov.in/WriteReadData/2025/267647.pdf), [notified rules](https://egazette.gov.in/WriteReadData/2025/267650.pdf), [CERT-In Directions and FAQ](https://cert-in.org.in/Directions70B.jsp).

## Rights request operating procedure (adopted)
1. Receive access, correction, erasure, consent withdrawal, or grievance requests at **hr@devinnovations.co.in**, subject "Privacy request". The owner manages this existing mailbox. Do not request passwords or identity-document images as a default.
2. Verify proportionately: start from the existing submitted email/authorized correspondence; corroborate the relevant inquiry, application, or certificate without disclosing other records. If verification is uncertain, do not disclose, edit or erase. A verified identity is not established merely by submitting a checkbox.
3. Restricted operators locate the relevant records, verify the exact match, record purpose and requested action, and assess applicable retention holds. Treat similarly named or duplicate records as a manual-review case, not an automatic bulk action.
4. Offer access to the requester's own information, correct verified errors, stop consent-based processing after withdrawal when no other legal basis applies, and handle erasure where permitted. For public certificate images, hide the approved image on withdrawal and confirm using the existing authorized workflow; downloaded third-party copies cannot be recalled.
5. Record a minimal case reference, request type, received/verified/action timestamps, scope, outcome or reason for a hold in a restricted approved log. Do not duplicate form bodies or private IDs in email or logs. Keep the existing acknowledgment evidence after withdrawal for the approved retention period, with a separate UTC withdrawal time; do not infer consent for old rows.
6. Respond via the verified channel, explaining completed actions, any retained records and the escalation/contact path. Internal acknowledgment target is seven calendar days from receipt; no public SLA and no delay of any shorter applicable legal deadline.
7. The owner reviews retention and rights requests monthly (first business day, India time); urgent requests and legal/security holds are handled when received. Use isolated synthetic records for acceptance. No public rights-request endpoint, automatic deletion task, new mailbox, or new data store has been created.

## Production acceptance gates
- Owner confirmed Dev Innovations Labs, monitored HR email, 18+ hiring, optional phone/LinkedIn, and possible overseas processing (hosting in US Central). The new `dil-website-v2` notice reflects these facts. Exact notice text and corresponding releases must be approved before publication; no claim of legal compliance. Confirm applicable statutory obligations and legal periods, required languages, escalation requirements, and child-data handling with qualified review.
- Complete the [operating checklist and confidential evidence procedure](PRIVACY_ACCEPTANCE.md) covering actual operators and retention of Sheets, mail, Drive/Storage, exports, backups and log buckets. Create the restricted case register using the existing approved private account; test a synthetic case without retaining fixtures. Confirm the withdrawal workflow and record evidence without personal data in Git.
- Publish the exact approved versioned notice with its matching frontend/backend. It remains noindex and distinct from the untouched BeerMug policies.
- P01 was independently released and owner-verified on 2026-12-04 at pinned commit `bcc240386aef` (see [release evidence](WEBSITE_RELEASE.md#2026-12-04-ist--p01-privacy-adapter-live-acceptance)); the P04 v2 release is now live on matching approved revisions. Preserve rollback references and require all gates for future substantive changes.
- For P04, verify availability of the appended columns, approve the actual schema and test on isolated synthetic data. Deploy the matching versioned backend with its gate off first; enable it only following separate approved staging and schema checks, then release the matching website. Existing endpoints and historic records are not marked as consent-evidenced. See [ADR 0014](adr/0014-versioned-submission-consent.md).
- Verify the exact notice version and data/consent atomic write, unconfirmed write behavior, privacy workflow and withdrawal using approved isolated data before marking P02–P04 complete. No real deletion or synthetic production write has been authorized here.

## Previous candidate verification (v1; superseded by the v2 candidate)
- Tests-first versioned contract regressions, then 49/49 website unit checks, strict lint/typecheck, clean dependency install and indexing-enabled production build passed on Node 24.22.3. Submission adapter 100% measured line coverage; 97.44% measured branch coverage. Production audit reported zero dependency vulnerabilities at test time.
- Matching backend candidate passed 38/38 Node 22 tests with injected/loopback integrations. No live Sheets or email calls.
- Browser installation is unavailable in the local workspace; full GitHub browser CI is a required separate gate. Preview remains disabled by default; no live records used in tests.
- Default noindex preview build also passed; eight targeted HTTP Playwright checks passed (notice/form version, legal compatibility, disabled write gate, sitemap, liveness and site-name). Index-enabled build retained the explicitly approved indexing of the legacy product legal pages; the preview-only noindex expectation was rerun with the default preview build.

## Test cleanup

The owner requires disposable synthetic data and no retained test dumps. Use in-memory mocks and managed temporary runners; remove output/fixtures after success, failure or normal interruption, verify removal, retain aggregate results only. A live synthetic record needs separate authorization, unique marker, exact reference and agreed cleanup/verification; production records, legally required logs and release evidence are not test artifacts.

## Operational acceptance

Owner attested to inventory review, monitored privacy mailbox, restricted register, monthly review, documented holds and verified withdrawal workflow. Isolated in-memory rights rehearsal passed. The owner approved and initialized the consent headers, enabled the matching backend and released the approved notice/form version. See the [acceptance evidence](PRIVACY_ACCEPTANCE.md#production-acceptance-evidence--2026-12-04-ist). Scoped internal P02–P04 acceptance is complete; ongoing legal/retention applicability, log storage and live receipt monitoring remain obligations. No blanket legal compliance or observed live submission is claimed.
