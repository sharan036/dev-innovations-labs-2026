# Project audit — Dev Innovations Labs

**Last reconciled: 2026-12-04 (IST)**  
Scope: [company website](https://devinnovations.co.in/) and its existing [backend](https://github.com/sharan036/Dev-backend), excluding independent products and unrelated projects.

## Current recorded score

| Measure | Score |
| --- | ---: |
| Initial internal audit | 62.5/100 |
| After P01 production acceptance and privacy candidate progress | 70/100 |
| Latest accepted P02–P04 release | **77.5/100** |
| Remaining points to target | 22.5 |

The original rubric uses 20 checkpoints, five points each: complete 5, partial 2.5, open 0. The latest accepted score is recorded in [privacy acceptance](PRIVACY_ACCEPTANCE.md#production-acceptance-evidence--2026-12-04-ist): P02–P04 each advanced from 2.5 to 5, adding 7.5. Earlier row labels/counts are not consistently preserved against the aggregate; do not reconstruct or invent individual non-privacy point allocations. This reconciliation retains 77.5/100 without double-crediting previously accepted work. It distinguishes completed implementation from outstanding evidence. It is an internal score, not a legal, security certification or Lighthouse score.

## Latest production evidence

| Component | Last owner-confirmed release / evidence |
| --- | --- |
| Website | `dil-website-00008-lwh`, 100% traffic, Firebase Hosting release complete, canonical health/status/notice/form/indexing checks passed |
| Backend | `app-00027-wez`, 100% traffic, consent gate enabled, post-deployment configuration passed |
| Website CI | 56/56 unit + 53/53 browser tests for privacy v2 |
| Backend CI and owner Mac | 40/40 tests, 98.77% line / 95.24% branch / 91.58% function coverage; no dependency vulnerabilities reported at that verification |
| Lighthouse (2026-12-03, previous release) | SEO, accessibility and best practices 100 desktop/mobile; performance 100 desktop/97 mobile |
| Monitoring | Dashboard, 5-minute canonical HTTPS health check, 6 enabled policies; owner-confirmed console operation and actual high-memory warning email |

[Release provenance and rollback](WEBSITE_RELEASE.md#2026-12-04-ist--approved-privacy-v2-coordinated-production-release) · [Privacy acceptance](PRIVACY_ACCEPTANCE.md) · [Optimization evidence](PRODUCTION_OPTIMIZATION.md) · [Monitoring](PRODUCTION_MONITORING.md)

## Completed work — do not repeat previously accepted checks

- Website rebuild, responsive design and appearance toggle, single-page marketing, retained product legal URLs and cutover to the existing Hosting/Cloud Run service.
- Managed administrator authentication/TOTP, certificate count/admin, upload and public display accepted by owner. Backend security regressions passed in isolated tests. The specific residual S04 evidence is tracked separately.
- Technical SEO, indexable production build, sitemap discovery (3 URLs), homepage indexed and HTTPS confirmed. Organization and WebSite markup live, exact markup confirmed in Google's live URL test, indexing request already submitted.
- Dashboard, uptime configuration and six alert policies created and owner-confirmed operational; a real memory alert was delivered. Backend startup-memory optimization deployed and initial readback improved substantially.
- Reproducible CI, scoped dependency audit, disposable test outputs and release provenance; no new production dummy records for privacy v2 acceptance.

### P01–P04 (20/20 within the scoped checkpoint rubric)

| ID | Accepted scope | Status | Points |
| --- | --- | --- | ---: |
| P01 | Submission privacy hardening (strict fields, no files, exact receipt, no blind retry) | Complete; deployed | 5/5 |
| P02 | Owner-approved retention review, restricted rights register and verified withdrawal procedure, isolated tabletop | Complete at operational scope | 5/5 |
| P03 | Owner-approved website notice v2 and matching live form wording | Complete; deployed | 5/5 |
| P04 | Versioned consent recorded atomically with submissions; schema owner-approved, isolated tests and matched release | Complete at release scope | 5/5 |

Actual normal receipt/withdrawal outcomes, statutory applicability and legal retention/location obligations remain follow-up considerations; no historical consent backfill, production test write, real-data deletion or formal legal-compliance claim.

## Remaining audit evidence — scoped, not a fresh rebuild

| ID | Work completed / accepted | Specific remaining gap | Type |
| --- | --- | --- | --- |
| S01 | Website per-instance limits, body/field validation, honeypot, consent, no blind retry and backend single-row acknowledgment | Authoritative cross-instance rate limits covering all ingress paths and durable idempotency across uncertain writes/retries; test concurrency and failure cases in isolation | Development |
| S02 | Historical user-managed credential disabled, owner verified state; public health/status passed | Observe normal authorized dependencies; private retirement review before any irreversible cleanup. Do not re-enable or delete casually | Observation |
| S03 | Scoped direct-project access reduction, dedicated runtime identities and restricted certificate-storage access accepted | Review effective inherited and resource-specific permissions privately; no broad grants | Verification |
| S04 | Owner accepted administrator authentication/TOTP/count/admin and live artwork upload/display; isolated negative-auth, create-only, opted-in publication and hiding/withdrawal coverage | Reuse existing evidence; only confirm undocumented live hide/re-show, duplicate/unauthorized access and recipient publication/withdrawal controls if not already privately accepted | Verification |
| F01 | Earlier contact/hiring writes acknowledged; owner confirmed contact storage and matching hiring row; corrected subject mapping and v2 single-row consent tests passed | Observe normal authorized receipt, exact contact subject/one-row confirmation, v2 consent fields and actual notification outcome. No artificial production submission | Verification |
| O01 | Memory issue addressed and optimized backend deployed; 131 old vs 8 new finite p95 evaluations, median 95.95% to 43.95%, 126/131 vs 0/8 above 85% | Representative workload cycle (initial 24-hour review) including later active revision, resource limits, errors/restarts, normal authenticated behavior; no resize or redeploy solely for the short sample | Observation |
| O02 | Previous frontend revision, Hosting pin and staged backend rollback ref captured; previous earlier release ID/version also recorded | Exact previous Hosting release ID for latest v2 deployment not retrieved (REST HTTP 403); use authorized existing release history, no extra IAM grants or actual rollback | Documentation |
| O03 | Dashboard, uptime check and all six alert policies operational (owner attestation); real memory-warning delivery demonstrated | Collect seven-day numerical uptime/request/error/latency/CPU/memory/instance series and bounded aggregate acknowledged/unconfirmed submission outcomes; distinguish no data from zero | Observation |
| SEO01 | Technical SEO 100/100, indexed homepage, sitemap and site-name schema/live test/index request complete; three-month Search Console baseline recorded | Confirm refreshed Google index/site-name selection, comparable 28-day query/page metrics, real-user Core Web Vitals when available. Do not repeat sitemap or indexing request | Observation |

The first substantial remaining application-development item is S01. Security implementation already completed under S02–S04 is not to be redone merely to close an evidence checkpoint. F01/O01–O03/SEO01 are operational confirmation, documentation and observation tasks, not a mandate to rebuild or redeploy. Source for current boundaries: [submission adapter](../apps/web/src/server/submissions.ts), [privacy/security review](PRIVACY_SECURITY_HARDENING.md), [submission acceptance](SUBMISSION_PRIVACY_REVIEW.md), [backend memory evidence](https://github.com/sharan036/Dev-backend/blob/main/README.md#initial-production-memory-readback-2026-12-04-ist).

### Historical search and memory observations

- Search Console (3-month Web report, owner screenshot 2026-12-03): 20 clicks, 787 impressions, 2.5% CTR, average position 18.6. This predates much of the new release and is not the requested 28-day comparison or evidence of ranking uplift.
- Initial memory comparison (owner CLI 2026-12-04): `app-00024-diz` versus `app-00025-voq`. Median histogram-derived p95 utilization fell 52 percentage points. Not a new measurement of `app-00027-wez`, not comparable to Node RSS, and not sustained incident closure.
- Latest v2 rollback: previous website `dil-website-00007-qzp` / Hosting pin `fh-6f25e4125181002b`; prior staged gate-off backend `app-00026-wab`. Earlier P01 rollback: `dil-website-00006-nqh`, Hosting release `1796304014099000`, version `f3ff794661eb9486`. Restore website first if an authorized rollback is needed; preserve actual consent evidence.

## Guardrails and next review

- Owner declined budget creation; do not revisit or provision budgets.
- Use the relevant existing [12 project skill playbooks](REQUIRED_SKILLS.md) (security, verification, git and task-specific guidance). No new global install.
- Prefer existing evidence and read-only aggregate observations. Do not introduce fake traffic, production form records, certificate mutations, exports of private records, retained temporary test data or broad permission changes. Keep private IAM/credential details out of public docs. If an independently authorized isolated test is necessary, verify exact cleanup; preserve operational logs and release/rollback evidence.
- Keep remaining checkpoint status separate from the last recorded aggregate. Advance only for newly evidenced closure using the agreed score rubric, and record any score reconciliation explicitly.
- Documentation reconciliation only; no code, dependency, API, IAM, storage, DNS, monitoring, Hosting or production data changes. No fresh runtime checks or new test execution implied.

## Additional owner-requested feature — résumé uploads

The [optional private PDF upload candidate](RESUME_UPLOADS.md) expands the previously accepted no-file hiring scope. Both upload flags remain off by default. New v3 notice approval, private scanner/bucket access, retention/reconciliation, authoritative S01 abuse protection and isolated acceptance are prerequisites to production activation. Existing privacy v2 acceptance and recorded **77.5/100** are unchanged; no new points awarded for this feature candidate.
