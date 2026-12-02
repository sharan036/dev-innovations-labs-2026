# ADR 0013 — Dedicated certificate archive bucket

- Status: Accepted; live configuration and acceptance pending
- Date: 2026-12-03

The previously considered HeartFelt bucket belongs to another project and uses fine-grained access. Deployment buckets are reserved for Cloud Functions. The owner created and approved `gs://dil-certificates-775877524546` in existing project `beermuggame-e46d3`, region `us-central1`, using uniform access and public access prevention.

Update both server and website acknowledgement validation to accept only this dedicated bucket and the existing `certificates/dil-v2/<certId>.png` prefix. Reject the old and deployment buckets; preserve registered certificate IDs, read-only public verification results, explicit publish/hide, create-only archive, and existing objects. No migration or automatic publication. No changes to Firebase project/auth, Sheets, QR links, or existing buckets.

The same managed runtime service account needs object create, get and update within the designated prefix. Conditional bucket bindings do not remove inherited project permissions; the previously reported project Editor role requires separate least-privilege review. No public IAM grants or browser storage credentials; PAP does not block the explicitly authorized application-layer PNG response. User must confirm actual bucket properties and IAM, then deploy matching backend and website configuration and perform synthetic upload/publish/hide/readback.
