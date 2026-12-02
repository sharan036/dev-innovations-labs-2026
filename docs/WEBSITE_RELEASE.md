# Website release and acceptance

The older static Vite app remains on the existing Hosting release until the controlled Next.js cutover is completed. This checklist does not authorize new paid resources, a live domain change or production certificate issuance.

## 1. Owner checks

- Confirm synthetic contact and hiring rows exactly once in the established spreadsheet; contact subject in E, hiring ten columns. Do not replay ambiguous writes.
- Confirm private Sheets permissions, retention/deletion, consent evidence, processor/log practices, rights contact, abuse protection and final privacy notice before enabling public submissions.
- Confirm current hosting site/domain in the Firebase console and preserve the prior Hosting release for rollback.

## 2. Secure owner login (local first)

Enable Google provider and add only the appropriate authorized domains in Firebase Authentication. Managed TOTP requires Identity Platform and the owner must review any billing change. Follow [Firebase TOTP setup](https://firebase.google.com/docs/auth/web/totp-mfa). Obtain the existing Firebase web app configuration, not a service-account key. Put the public configuration in `apps/web/.env.local` (see `.env.example`) and enable the secure operations/public verification flags for authorized testing only. Keep submissions disabled and indexing off.

Start `npm run dev` in apps/web and visit `http://localhost:3000/admin-login`. Confirm the Firebase Auth user UID, configure the private backend allowlist, and confirm its runtime account has the required read-only Auth permission. Sign in as the approved owner and enroll through the local QR setup, then sign out and sign in with TOTP. Do not share the QR secret, OTP or bearer token. A non-approved user and an unenrolled session must not access private certificates.

## 3. Certificate acceptance

Read list/count first. Check an existing approved QR ID against the verification page and ensure the public result contains no recipient name. Check invalid ID and service failure states. If the owner approves a clearly marked synthetic live record, issue exactly once, verify the list and row, generate its QR and check the public result; do not overwrite or delete real records. Generated QR uses the canonical production domain, so check its path on the preview host before launch. Sign out and verify private routes cannot be accessed.

## 4. Proposed hosting preview, after owner approval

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
