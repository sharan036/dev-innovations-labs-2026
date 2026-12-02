# ADR 0004 — Exact ThreeUI Kage comparison route

**Status:** Accepted (development only)
**Date:** 2026-12-02 IST

## Context

The owner supplied the official ThreeUI integration prompt for KageLandingPage, requesting exact registered source, the original temple scene and its Onest/vermilion controls. The existing DIL website is a business landing page with company-specific content, cyan brand and two appearance modes. An unmodified third-party temple document is not a substitute for that company content.

## Decision

- Retain DIL's original homepage at `/`; integrate the exact authored template as a full-viewport, non-indexed comparison route at `/kage`.
- Use the official public MIT-licensed Community package `@designcodeio/threeui@1.2.0` with the provided component props and stylesheet import. No Pro source or external preview/documentation embed.
- Retrieve the official JSON registration. Validate all eight registered source hashes (five inline files, three separately packaged runtime files) and all 14 image SHA-256 hashes. The public live HTML and font CSS endpoints served differing bytes; the pinned npm release has every requested local file byte-for-byte, including canonical HTML SHA-256 `c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49`.
- Use the published compiled component, whose Kage-specific recipe and document path match the registered source. Do not copy the newer shared catalog module and its unrelated imports into Next.js. The registered source hashes are recorded for provenance; only the 17 local runtime files are copied to public at install/dev/build and checked against their exact sizes and hashes; upstream notices are retained.
- The component renders its own local, same-origin iframe. Only the exact canonical HTML path permits SAMEORIGIN framing; other routes keep DENY. The document's scoped CSP limits scripts/styles and assets to the authored local payload, prohibits forms and foreign framing. The page is not in the sitemap. No hosting, production or legacy-app changes.

## Consequences

The exact preview retains the dark Kage aesthetic, original navigation, scroll scenes and assets. It is not recolored to DIL cyan or rewritten with DIL copy because that would violate the specified source and controls. The company page remains separately accessible and has its normal appearance switch. Package lock and automated integrity verification guard against accidental upgrades; the package has additional pinned Three.js dependencies used by its other Community components. The bundled runtime is a third-party authored asset, not DIL source and not covered by DIL's lint rules. Review the third-party code and performance before any production exposure.
