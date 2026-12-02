# ADR 0011 — Private certificate Cloud Storage archive

- Status: Accepted, implementation gated pending owner cloud verification
- Date: 2026-12-03

## Context

The owner requested an archive using the existing HeartFelt certificate bucket rather than requiring Drive OAuth. The two Cloud Functions deployment buckets are not application storage. Existing certificate objects and Sheets records must not be migrated or modified.

## Decision

Use the existing authenticated certificate workspace to upload only the locally composed PNG, with an 8 MiB limit, through a fixed server route requiring the existing allowlist and managed TOTP. The backend validates structural PNG bytes, checks the registered certificate ID, and creates `certificates/dil-v2/<certId>.png` in `heartfelt-6a946.firebasestorage.app` using managed ADC and `ifGenerationMatch=0`. Keep both server flags disabled until authorized configuration is verified. Return an exact confirmed storage path, not a download or public URL. Keep local PNG/PDF and optional Drive exports.

## Consequences

No new identity secrets, public permissions, public URLs, bucket CORS changes, duplicate registry writes, or replacement of existing objects. A prefix-restricted object creator grant requires existing uniform bucket-level access; owner must separately review effective IAM, public access, overlapping Firebase rules and retention. If these cannot be verified, leave archive disabled. Existing verification-count failure is independent. Local tests use mocked storage, not live recipient data.

**Destination superseded (2026-12-03):** the owner created `dil-certificates-775877524546` in `beermuggame-e46d3` with uniform bucket-level access and public access prevention. See ADR 0013. The original HeartFelt and Cloud Functions deployment buckets are no longer eligible destinations.
