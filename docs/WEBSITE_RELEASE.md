# Website release and acceptance

Website v2 is live on the existing Firebase Hosting site and custom domain as of 2026-12-03 IST. The checklist below records earlier gates and the current post-launch acceptance status at the end. It does not authorize future deployment, paid resources, domain changes or production certificate issuance.

## 1. Owner checks

- Confirm synthetic contact and hiring rows exactly once in the established spreadsheet; contact subject in E, hiring ten columns. Do not replay ambiguous writes.
- Confirm private Sheets permissions, retention/deletion, consent evidence, processor/log practices, rights contact, abuse protection and final privacy notice before enabling public submissions.
- Confirm current hosting site/domain in the Firebase console and preserve the prior Hosting release for rollback.

## 2. Secure owner login (local first)

Enable Google provider and add only the appropriate authorized domains in Firebase Authentication. Managed TOTP requires Identity Platform and the owner must review any billing change. Follow [Firebase TOTP setup](https://firebase.google.com/docs/auth/web/totp-mfa). Obtain the existing Firebase web app configuration, not a service-account key. Put the public configuration in `apps/web/.env.local` (see `.env.example`) and enable the secure operations/public verification flags for authorized testing only. Keep submissions disabled and indexing off.

Start `npm run dev` in apps/web and visit `http://localhost:3000/admin-login`. Confirm the Firebase Auth user UID, configure the private backend allowlist, and confirm its runtime account has the required read-only Auth permission. Sign in as the approved owner and enroll through the local QR setup, then sign out and sign in with TOTP. Do not share the QR secret, OTP or bearer token. A non-approved user and an unenrolled session must not access private certificates.

## 3. Certificate acceptance

Read list/count first. Check an existing approved QR ID against the verification page and ensure the public result contains no recipient name. Check invalid ID and service failure states. If the owner approves a clearly marked synthetic live record, issue exactly once, verify the list and row, generate its QR and check the public result; do not overwrite or delete real records. Generated QR uses the canonical production domain, so check its path on the preview host before launch. Sign out and verify private routes cannot be accessed.

## 4. Historical proposed hosting preview (superseded by the owner-authorized direct live cutover)

From the repository root, review Cloud Run source deployment costs/roles, default project and active hosting site. Confirm the service name is not occupied by unrelated applications. The optional Dockerfile builds noindex output, runs as non-root, and excludes local environment files; server flags must be configured explicitly. Deploy the **website service only**, not the backend:

```sh
gcloud run deploy dil-website --source apps/web \
  --project beermuggame-e46d3 --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars DIL_SUBMISSIONS_ENABLED=false,DIL_SECURE_OPERATIONS_ENABLED=false,DIL_CERTIFICATE_VERIFICATION_ENABLED=false
firebase hosting:channel:deploy dil-release-preview \
  --config firebase.next-preview.json --project beermuggame-e46d3
```

This creates a public temporary preview, with sensitive functions off. Confirm the expected target and authorize only its exact domain for Firebase Auth before enabling owner testing. Supply the public Firebase web config and approved feature flags as Cloud Run runtime environment variables, redeploy the preview channel to pin the new revision and test successful owner authentication and all legacy links. Never place private keys, admin UID allowlists or Sheet IDs in the website configuration.

The final production promotion must use the exact approved revision (including intended indexing build setting), verify runtime flags, test the target and preserve a known rollback release. In the existing Firebase Hosting site, promote the approved preview version or deploy the reviewed separate rewrite config; verify domain, no-store private responses, legacy URLs, QR paths, auth and form availability immediately. Restore the prior Hosting release if necessary. Do not run the legacy static deployment command for the new app. No production switch is performed by these instructions.

References: [Cloud Run with Firebase Hosting](https://firebase.google.com/docs/hosting/cloud-run), [Hosting preview and deployment](https://firebase.google.com/docs/hosting/test-preview-deploy), [Next.js standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output).

### Certificate Cloud Storage gate

Before enabling either archive flag, verify the dedicated `dil-certificates-775877524546` bucket privacy, public access prevention and uniform access, prefix-restricted create-only runtime IAM, retention, and matching deployed backend. Confirm a synthetic registered PNG upload in Cloud Console; test duplicate and unauthorized rejection. Do not modify old certificate objects or use the Cloud Functions source/upload buckets. Keep the archive disabled until those checks pass. See ADR 0011 and backend configuration instructions.

### Public certificate image gate

Before activating public image previews, verify the archive gate plus prefix-restricted `storage.objects.get` and `storage.objects.update`, recipient permission process and privacy notice. Verify an approved synthetic PNG remains hidden immediately after archive, appears only after TOTP administrator publication, and disappears after hiding. Verify original QR link, invalid ID, missing image, and no direct/public bucket URL. Test edge limits; avoid publishing any previous archive or Drive image by default. See ADR 0012.

## 2026-12-03 IST — owner certificate acceptance and frontend release candidate

- Dedicated bucket `dil-certificates-775877524546`: user verified US-CENTRAL1, uniform access enabled, public access prevention enforced, conditional custom role with create/get/update granted on the archive prefix. Existing inherited project roles and legacy bucket convenience grants remain subject to separate review.
- Backend PR #7 merged, main `21ef6b362b3407ad7a63ae031bd2ea23a839bc2c`; owner ran 31/31 tests (98.45% overall line coverage; archive 100% line coverage), deployed Gen 2 app, and disclosed only the safe runtime configuration showing exact bucket, both flags true and dedicated service account. Website PR #5 merged, main `ab72ad07e47657618171ac049409bbca52c80ee0`. Owner explicitly reported both live certificate upload and live certificate image display passed. Do not infer live hiding, duplicate/unauthorized test success, or final privacy approval.
- Fresh release check: Node 22 clean install, lint/typecheck, 41/41 unit tests, full 44/44 Playwright Chromium regression, standalone build and zero production audit vulnerabilities. Actual standalone server smoke with Dockerfile's ignore-scripts install, ALLOW_INDEXING=true build, copied static/public assets and runtime gates disabled returned 200 for homepage, admin, verification, legal, robots and sitemap; canonical sitemap produced. No cloud service created by local tests.
- Owner authorized frontend deployment. The execution environment has no authenticated Google Cloud/Firebase CLI; owner deploys from Mac. Check actual Hosting site and service name before any live operation, and keep old Hosting version for rollback. Cloud Run service should use a dedicated unprivileged website runtime identity, not the backend's Sheets/Storage account. Start with noindex preview, runtime flags for authenticated admin, verification/archive/image, public Firebase client config and submissions off until retention/consent/abuse review is approved. Do not upload .env.local; use a temporary allowlisted runtime env file. After preview acceptance build production image using Docker ARG `ALLOW_INDEXING=true` (source deploy of Dockerfile defaults false; runtime env alone does not change built robots/sitemap). Pin verified Cloud Run revision in the approved Hosting release. Preserve QR routes, legal pages and current contact links. Record live domain verification and rollback reference after deployment.

## 2026-12-03 IST — live website and post-launch acceptance

The owner prepared the allowlisted public Firebase configuration, created a dedicated website runtime identity, deployed Cloud Run `dil-website` revision `dil-website-00001-pm6` (deployment output: 100% traffic), and confirmed the existing Firebase Hosting website was live. No new Hosting site/channel was requested. The backend `app` and existing certificate bucket are unchanged. The committed frontend release at the time of deployment was main `276f6ae20a72e8ad0492a779af0b77a05c307db7`; the two uncommitted local portfolio screenshots were not included in the clean git archive. The exact Hosting release ID/rollback reference has not been supplied.

### Verified on the public website

- The new homepage rendered on `https://devinnovations.co.in/`, `https://beermuggame-e46d3.web.app/` and `https://beermuggame-e46d3.firebaseapp.com/`. Canonical homepage URL is the custom domain. Dark/light toggle switched the actual rendered theme.
- `/admin-login` displays the restricted Google account and authenticator sign-in UI. No authenticated session, token, real records or production administrator mutation was accessed during this check. Owner completed authentication/TOTP locally earlier.
- `/verify` renders and a clearly non-existent synthetic certificate lookup returned “Certificate not found,” not a service error. Prior owner-reported live archive/upload and public PNG display passed; this check did not repeat a valid recipient lookup, publication/hiding, archive mutation or duplicate test.
- `/legal/privacy`, `/privacy-policy` and `/terms` load, preserving the distinction between the website data-use notice and legacy BeerMug app documents.
- Both forms are disabled after hydration, with email alternatives; homepage meta robots is `noindex, nofollow`. The notice still describes the preview state. Do not activate public collection without the privacy/security gates below.

### Owner clarification (reported 2026-12-03 IST)

The owner reports that live-domain administrator login, TOTP, certificate count and secure certificate administration were already tested yesterday. Close the core M4 acceptance item on that owner-provided evidence and do not repeat those tests merely because they were not independently exercised in the public smoke check. Earlier owner-reported live PNG upload and public display acceptance still applies. No specific count value, test log, individual result for hide/re-show, duplicate or unauthorized requests, or final effective-IAM/recipient-permission review was supplied; those are separate documented security follow-ups rather than a claim that the administrator workflow remains untested. The agent did not sign in or inspect private records.

### Outstanding work (ordered)

1. **Conversion and privacy (M3):** confirm latest contact row subject and one-row uniqueness, actual tab headers and restricted access; confirm retention, rights/withdrawal workflow, consent evidence, processors/log practices, and distributed abuse/idempotency protection. Approve final website notice and perform a controlled end-to-end production form acceptance before enabling public forwarding. Do not send duplicate test writes or accept résumés.
2. **Certificate security follow-up (core M4 owner-tested):** retain the owner’s live-domain authentication/TOTP/count and secure-administration acceptance plus earlier upload/display evidence. Record any existing evidence for explicit hide/re-show, duplicate archive rejection, unauthenticated/non-approved private access rejection, least-privilege effective roles and recipient permission/retention; only test genuinely undocumented items if needed. Do not repeat successful core acceptance or mutate historical records.
3. **Discoverability and quality (M5):** after review, build with `ALLOW_INDEXING=true` (not merely a runtime variable), validate canonical host, robots, sitemap and indexing scope; verify public search setup, mobile performance, Core Web Vitals, accessibility, links and image loading. Admin/API/private verification and draft notice stay non-indexable according to their intentional policy.
4. **Operations/release (M6):** record exact Firebase Hosting release/version and rollback reference, deployed revision/commit, monitoring, errors/uptime, cost alerts, artifact cleanup, and owner acceptance. Update public-facing “preview” language once the associated gates are approved.

No public submissions, authentication, permissions, DNS, deployment, or storage changes were performed during the read-only live check. Earlier automated frontend and backend evidence remains valid for its tested scope; no new full regression or legal compliance certification is claimed.

## 2026-12-03 IST — live forms and optimization candidate

Owner updated the website runtime flag to true, Cloud Run revision `dil-website-00002-7q2`, and republished the existing Hosting site. Owner confirmed /api/submission-status returned enabled:true; live homepage refresh verified both submit controls enabled. No duplicate submissions were made. Earlier live admin/TOTP/count and secured certificate administration were owner-confirmed. Privacy approval and the unresolved specific evidence are tracked separately, not implied by feature flag activation.

See [production optimization](PRODUCTION_OPTIMIZATION.md) for actual Lighthouse baseline, candidate changes, privacy/retention proposal, benchmarks and Cloud Monitoring plan.

### Approved production build / hosting promotion (not executed)

Run only from an approved clean checkout of the merged frontend change, after preview regression and privacy approval. Source deploy's Dockerfile ARG defaults false; a runtime env var alone will not make the site indexable. Explicitly build the approved image in the existing Artifact Registry repository using the scoped web Cloud Build configuration:

```sh
PROJECT=beermuggame-e46d3
REGION=us-central1
TAG="$(git rev-parse --short=12 HEAD)"
IMAGE="$REGION-docker.pkg.dev/$PROJECT/cloud-run-source-deploy/dil-website:$TAG"
gcloud builds submit apps/web --config=apps/web/cloudbuild.yaml \
  --project="$PROJECT" --region="$REGION" \
  --substitutions="_IMAGE=$IMAGE,_ALLOW_INDEXING=true"
gcloud run deploy dil-website --image="$IMAGE" \
  --project="$PROJECT" --region="$REGION"
# Preserve all existing runtime environment, resource and service identity settings.
# Check the service revision/robots/sitemap and confirm existing live flags before repinning.
firebase deploy --only hosting --config firebase.next-preview.json --project "$PROJECT"
curl -fsS https://devinnovations.co.in/api/health
curl -fsS https://devinnovations.co.in/api/submission-status
curl -fsS https://devinnovations.co.in/robots.txt
curl -fsS https://devinnovations.co.in/sitemap.xml
```

Record prior revision and prior Hosting release before deployment. Roll back the pinned Hosting release in Firebase Console if acceptance fails; restore previous Cloud Run traffic as needed. Do not redeploy backend, change DNS, reset auth env or modify certificate storage. No live rollout in the candidate work.


## 2026-12-03 IST — approved public indexing and live optimization acceptance

The owner provided successful Cloud Build and deployment logs: commit `766a9ccea3ffdd9369fd5716c7573f5603948476`, Build `8a8cab91-72e3-4df8-a687-92b91c8a5f43`, image `dil-website:766a9ccea3ff` digest `sha256:3f4936898ccc7e7ac0b729b189eb0c4d6016570c226882486ca0f74e767ffa98`, Cloud Run revision `dil-website-00005-j5m` serving 100% traffic, existing Firebase Hosting deployment complete and rewrite pinned to latest revision. Build used `_ALLOW_INDEXING=true`, Node 22, clean npm install (433 packages; zero reported vulnerabilities), successful Next.js production build, strict TypeScript and static generation. The agent independently ran 41/41 unit tests against the committed source (95.84% line coverage of tested modules; not whole-application coverage). A fresh local dependency install/full browser regression was not available in the agent workspace; do not claim one. The owner's authenticated Mac performed deployment; exact Hosting version/rollback reference remains unreported.

Independent read-only live verification: HTTP 200 for home, robots, sitemap, both BeerMug legal routes, admin login, verify landing, website privacy notice, health and submission status. Home, robots and sitemap are indexable/canonical as designed; protected pages and the inspected APIs retain non-indexable directives, APIs no-store, health ok, submissions enabled. Dynamic certificate-ID metadata remains noindex in source; no real ID lookup performed. No backend, auth, data, DNS, feature flags or certificate storage changed by the agent.

Fresh Lighthouse report verified SEO 100 on both mobile and desktop, performance 97/100 respectively, accessibility and best practices 100/100 on both devices. See [production optimization results](PRODUCTION_OPTIMIZATION.md#verified-production-result--3-december-2026-ist) for exact metrics and report links. Measured SEO blocker closed; Search Console actual indexing, manual structured-data verification, real-user field evidence, repeated lab runs, privacy/security and monitoring/rollback follow-ups remain separate.


## 2026-12-03 IST — Search Console owner acceptance

Owner reported Google Search Console for the existing Domain property: sitemap last read 2026-12-03, 3 discovered pages, 0 discovered videos; homepage URL Inspection shows “URL is on Google”, “Page is indexed” and HTTPS passed. Homepage indexing and sitemap discovery are therefore owner-confirmed, not independently authenticated by the agent. The latest crawl timestamp, selected canonical, separate legal-page index status and re-index request are not yet supplied. Do not infer search ranking or indexing of all three URLs. The existing sitemap has already been read; no duplicate submission or ownership/DNS changes are required. Latest-version recrawl and manual structured-data validation remain separate checks; no additional deployment is required.

## 2026-12-03 IST — preferred site-name release

- PR #19 merged at `c699cbbc14cc209f5e28ded0097c68dec3702f57`. GitHub Actions [Web rebuild checks run 20](https://github.com/sharan036/dev-innovations-labs-2026/actions/runs/47112072945) passed clean install, lint, typecheck, unit tests, build, Chromium install and full Playwright suite; this closes the earlier local Chromium availability blocker. Local tests had 42/42 unit passes and both build modes.
- Owner's pre-deploy canonical HTML check found no WebSite node. Owner built pinned merged source with `_ALLOW_INDEXING=true` using Cloud Build `37f4775b-fb1b-4234-b0c8-d9d62fc7a385` (SUCCESS, 1m42s; Node 22, 433 packages installed, zero reported vulnerabilities). Image `dil-website:c699cbbc14cc`, digest `sha256:56057ec29412655f5249b5c76deb4f1d2d49a45c5af07654a7899e37212f6f6c`. Cloud Run revision `dil-website-00006-nqh` serving 100% traffic; Firebase Hosting release succeeded and its rewrite pinned to the latest revision. Prior ready revision was `dil-website-00005-j5m`; exact previous Hosting version ID not supplied.
- Agent independently fetched canonical homepage: exactly one WebSite JSON-LD node with full brand name, canonical URL and lowercase domain alternateName, retained Organization node, correct canonical and index/follow. All 10 read-only live routes returned 200: home, robots, sitemap, two legacy legal pages, website notice, admin-login, verify landing, health, submission-status. Robots allow public crawling; sitemap remains exactly three approved canonical public URLs. Draft notice/admin/verify remain noindex; health status ok and submissions enabled. No real submissions, certificate-ID lookup or state-changing tests.
- No agent deployment, DNS, app backend, auth, storage, monitoring or budget changes. Google site-name selection/recrawl, updated Lighthouse measurement and post-release search outcomes are not yet verified. Existing historic SEO 100 is not a new measurement for this revision.

### Search Console live-test follow-up (2026-12-03 IST)

- Owner reported “URL is available to Google” and subsequently confirmed tested HTML contains `{"@context":"https://schema.org","@type":"WebSite","name":"Dev Innovations Labs","url":"https://devinnovations.co.in/","alternateName":"devinnovations.co.in"}`, and confirmed Request Indexing. This is owner-supplied evidence, not agent-authenticated Search Console access.
- Earlier supplied HTML showed the old Vite title, asset paths and Organization-only JSON-LD; the exact origin of that copy was not established. Independent readback returned HTTP 200, new Next.js title/assets and both schemas for browser, Googlebot and Google-InspectionTool user-agent strings; these are simulated user agents, not actual Google crawls. Owner's subsequent live-test schema confirmation closes the tested-HTML discrepancy.
- No duplicate indexing request or sitemap submission is needed. Await Google recrawl and confirmation of the updated indexed version; no claim of indexing completion, ranking change, or selected site name. No production configuration or application changes are required.

## 2026-12-04 IST — P01 privacy adapter live acceptance

Owner executed the separately approved pinned release of `bcc240386aef6c20c92d2aa4f4ed0a384f6cc76b` (not the later consent candidate on main). Earlier wrong-repository and Zsh object-name attempts stopped before build/upload; the corrected command used braced variable expansion.

- Cloud Build `8c9c3f39-1fde-46a6-971e-3f084c88aa88`: SUCCESS (1m26s), `_ALLOW_INDEXING=true`, Next.js production build/TypeScript passed, zero reported dependency vulnerabilities.
- Image tag `bcc240386aef`, digest `sha256:6d35ba98b4ecf1ddf67fbfe3a9dc988229a5772e17467620d5bea7275b675da9`.
- Cloud Run `dil-website-00007-qzp` serving 100% traffic; Firebase Hosting release succeeded, pinned to current revision. Prior ready revision `dil-website-00006-nqh`, previous live release ID `1796304014099000`, previous version `f3ff794661eb9486` captured. Preserve rollback references and images/release history.
- Owner public readback: health `{"status":"ok"}`, submission status `{"enabled":true}`, robots allows public crawling and advertises canonical sitemap. These checks do not establish a fresh live Sheet write, notification delivery or updated Lighthouse measurement. No live test records created in this release.
- Consent PR #23 and backend PR #11 are merged but not authorized for production activation. Keep P01 pinned until column availability, approved schema, matching staged backend and final notice/rights workflow are verified. Full browser CI for the consent candidate passed (run 47278248188).

For future temporary release archives, create an exact run-owned directory with `mktemp -d` and install `trap 'rm -rf -- "$DEPLOY_DIR"' EXIT` immediately in the release subshell. Remove that directory after testing/release even on failure; do not remove release history, source provenance, logs or live records. Keep no raw test outputs or dumps in the repo or cloud storage. See AGENTS.md.

## 2026-12-04 IST — approved privacy v2 coordinated production release

- Owner merged website PR #25 (`d442b1ef4f6a6e9b82daae428792e4535d80158a`) and backend PR #13 (`430f15dd08691fe966af64566ce350377feb6add`). CI confirmed 56/56 website units, 53/53 Playwright and 40/40 backend tests. Owner completed the privacy inventory, restricted register/rights process and separately approved the new empty consent headers/activation. Manual schema acceptance after scoped preflight HTTP 403; no new grants.
- Backend Firebase deployment staged at `app-00026-wab` with consent disabled; early local PATH and preflight mismatches stopped before deployment. Next approved deployment enabled consent on `app-00027-wez` (100%, owner post-configuration PASS). Existing runtime identity/config preserved.
- Website Cloud Build `02572b1d-4186-4bdb-88b1-67788beacaab` SUCCESS (2m13s), indexing enabled, no reported vulnerabilities. Image tag `d442b1ef4f6a` and digest `sha256:6c3a956296aab443cce75994afe448fd27d9e224cb2bd0ce047e392d289de9a2`; Cloud Run `dil-website-00008-lwh` at 100%. Direct Cloud Run notice v2 PASS; Firebase Hosting pin to latest revision and live release complete.
- Owner canonical readback: health ok, submissions enabled, privacy notice v2 PASS and both consent form version markers PASS; robots allows and advertises canonical sitemap. Local temporary deploy directory cleanup PASS. No production test submission or rights write; isolated tests verify correct atomic persistence and failure behavior, observe authorized normal receipt outcomes and monitoring.
- Rollback references: previous frontend revision `dil-website-00007-qzp`, Hosting tag `fh-6f25e4125181002b`; previous live channel confirmed via Firebase CLI. Gcloud-token REST release lookup returned 403; use existing Hosting release history. Restore prior pinned website before disabling versioned backend, retain actual consent records. Prior backend staged revision `app-00026-wab`. Preserve release/build provenance; no new credentials/permissions.
- Scoped internal P02–P04 accepted (77.5/100 audit, prior 70), not legal-compliance certification or new SEO measurement. See [privacy evidence](PRIVACY_ACCEPTANCE.md#production-acceptance-evidence--2026-12-04-ist).

## 2026-12-04 IST — Current audit reconciliation

See [PROJECT_AUDIT.md](PROJECT_AUDIT.md) for the 77.5/100 recorded score, accepted P01–P04 and remaining S01–S04, F01, O01–O03, SEO01 evidence. No repeat rollout, duplicate test records or rollback exercise is needed merely to refresh documentation. O02 already has prior website/Hosting pin and backend rollback references; only the exact previous Hosting release ID for the latest coordinated deployment was not retrieved. Use authorized release history; do not expand IAM. O01/O03 and SEO01 are observations after earlier successful implementation, not a rebuild mandate.
