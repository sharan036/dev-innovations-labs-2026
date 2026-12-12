# Dev Innovations Labs — landing design

## Design contract

- Marketing architecture: single homepage with existing section anchors. No duplicate service, work, product, about, process, hiring or contact pages. Keep the established landing layout intact.

- Audience: founders and organizations looking for web, mobile, AI, product and emerging technology engineering.
- Job: understand DIL's offer, see actual work and owned-product experience, choose email or WhatsApp to begin a project.
- Primary action: Start a project → Contact. Secondary: Explore our work. Existing public product/project URLs are real links; no fake forms.
- Visual direction: immersive dark editorial landing page inspired by the publicly visible [Saltmere](https://threeui.com/landing-pages/saltmere) presentation: full-bleed atmospheric environment, particle sculpture, translucent controls, refined typography and dark divided sections. Saltmere is a paid Pro template; no gated package, code, source, models, imagery or copy was accessed or reused. DIL's scene, content, layouts and assets are original.
- Brand: supplied transparent logo stays byte-for-byte unchanged, on a light plate for legibility; cyan #03B1E3 and pale cyan accents, near-black, navy and off-white text. Space Grotesk headings and Inter body. CSS and design-tokens.json define semantic colors.
- Hero: original procedural silicon-canyon vector and glowing 3D knot visual; the knot is an abstract metaphor for connected engineering, not a real product or metric. Three.js is loaded client-side only where motion is enabled. Static SVG art remains for no-WebGL and reduced-motion; rotate, play and pause buttons have labels and keyboard focus. Scene disposes resources, caps pixel ratio and frame draw rate, stops rendering offscreen/hidden, and handles context loss without blocking content. Source artwork is reproducible with `python3 scripts/generate-scene-assets.py`.
- Target viewports: 390x844, 768x1024, 1440x900. Responsive flow, visible focus, meaningful headings, reduced motion and no live backend requests.
- Purrcels puzzle motif is an original illustration, not an in-game screenshot. HeartFelt and TheROAC screenshots are actual public homepage captures (2026-12-02 IST), saved as local JPEGs. The portfolio refresh script can recapture them on demand with Playwright; no runtime screenshot service is required. Agent, LeadOps, ChatBridge and MODRAN use original, clearly labeled vector concept illustrations, not screenshots. The work grid uses three columns on desktop, two on tablet and one on mobile. Project cards distinguish website and Chrome Web Store destinations; the renderer also supports GitHub destinations. MODRAN links to the owner-provided SoulBound Flare website.

## Design-system reuse

Use the shared .shell, .section, .eyebrow, .button, glass surfaces, typography and color tokens. Keep static content as Server Components and use the isolated client component for motion. Preserve existing business data, navigation and URLs. Review actual desktop/mobile rather than relying on source alone.

## Light appearance

The original dark landing remains the initial appearance. The header's sun/moon toggle offers an explicit light palette, remembered locally; it does not follow OS theme changes. Light mode overrides colors, contrast, surfaces and the decorative scene palette without changing the original layout, typography, content, geometry, motion, logo or portfolio captures. Both modes retain the reduced-motion and no-WebGL fallback. The theme control is keyboard operable and exposes its pressed state to assistive technology.

## Header motion

The owner requested the motion behavior from ThreeUI's [Kage header](https://threeui.com/kage-landing-page). The original registered HTML from our earlier comparison verified SHA-256 `c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49`. Adapt the interaction principles, not the temple visual identity or source code: keep DIL's original logo, labels, typography, button shapes, layout, color palette and responsive menu. Roll the same accessible English label into a cyan version, apply a fixed translucent surface beyond 40px and hide the bar on deliberate downward scrolling beyond 120px (rather than the earlier 80%-of-viewport threshold) and reveal it on upward scrolling, with an 8px scroll-direction threshold. The active link tracks the actual section anchors. The mobile dropdown has a right-to-left clipped reveal and morphing icon; collapsed links are inert, Escape returns focus, and desktop resize closes the menu. Reduced-motion users retain an always-available, stationary bar. Anchor scroll padding accounts for the header height. No ThreeUI template, assets or runtime are included.

## Homepage conversion sections

Hiring precedes the existing contact anchor. Its original editorial split layout pairs a compact career-area list with a form; the contact section keeps its headline and direct contact alternatives alongside a project inquiry form. Both reuse existing surfaces, heading/body fonts, cyan, semantic text and border tokens. Required labels, help text, keyboard focus, loading/disabled state and inline server errors are shown in both themes. The narrower desktop nav gap accommodates the Hiring link without changing the 120px behavior. Forms stack on tablets/mobile; no new marketing route or dependency. Roles are legacy interests, not unverified vacancy/benefit promises.

## Legal document layout

Use a simple top bar with logo, theme choice and Return home action, a readable single-column document with scope callout and related links, and the existing typography and tokens in both themes. Two preserved app policies and the website preview data-use notice have their own canonical URLs rather than being marketed as duplicate sections. Explicitly distinguish app policies from website form data; keep the homepage unchanged apart from the related footer/form links and legacy work anchor.

## Credential administration and public verification

The functional routes use the same original logo plate, Space Grotesk / Inter fonts, semantic dark/light tokens, cyan pill actions, geometric particle motif and divided surfaces as the landing page. A simple sticky utility bar (rather than the marketing hide-on-scroll navigation) keeps theme and return-to-site controls available while entering credentials or working with records. The existing homepage gets a single public verification link in its footer; no extra marketing pages.

- Sign-in, managed authenticator setup and challenge use a shared editorial split layout, real step indicator, accessible pending states and explicit disabled-preview message. The QR setup key is collapsed by default and remains local; the dashboard appears only after the existing secure token/MFA flow.
- The private workspace separates live registry totals, issuance, QR/image export and searchable loaded records. Unavailable or uninitialized counts use an em dash rather than pretend zero/success. The registry keeps a semantic independently scrollable table on small screens. Template composition remains browser-local.
- Public lookup explicitly distinguishes idle, loading, valid, not found, invalid input and service-unavailable states. Valid results expose only the existing permitted fields. Legacy ID paths and private redirects remain intact.
- Mobile stacks panels, removes nonessential decorative art and keeps controls usable without horizontal page overflow; desktop uses the existing split editorial alignment. Motion is limited and honors reduced-motion preferences. All visuals reuse local assets and existing icon dependencies. Preview fixtures render the actual presentation components in the test browser only; there is no new production fixture route or sign-in bypass.

## Editorial motion refresh — proposed 2026-12-12

The public [MotionSites Lending AI Agents listing](https://motionsites.ai/design/lending-ai-agents) describes monochrome halftone reaching-hands artwork, refined typography and feature cards. Full animation/code was not accessible. Adapt the editorial hierarchy and dotted visual language with original DIL converging-signal SVG artwork and the existing innovation core; no source, hands artwork, paid prompt or remote media copied. Preserve DIL cyan, dark/light palettes, Space Grotesk/Inter, all homepage content and conversion routes. The original 3D illustration remains opt-in and its controls and fallback are unchanged.

Homepage-scoped CSS improves title rhythm, card separation, icon alignment, form spacing and focus styling. Initial text entrances use a 640ms easing curve with 60ms stagger; a one-shot IntersectionObserver triggers section/card entrances with 65/130ms group offsets. Content is never initially hidden, interactive forms remain stationary, decoration is noninteractive and finite, and reduced-motion disables the added animations. No new npm dependency or external media request. Existing assets, public ads metadata and app-ads.txt are unchanged.

Review candidate only. Run the normal lint/typecheck/unit/build and managed browser suite, plus the editorial-motion cases at 390/768/1440px in both themes, keyboard and reduced-motion states. GitHub source review is not browser acceptance; actual visual fidelity, performance and full regression results remain unverified. Do not deploy until approved.

### Editorial interactions extension — 2026-12-12

Owner requested functional sliders, more section motion and a mouse cursor effect on the existing editorial branch. Services and portfolio now use native horizontal scroll-snap tracks with measured page stops, previous/next, page indicators, visible-card range, track keyboard arrows/Home/End and native touch/trackpad scrolling. All six original cards in each section are server-rendered; 3/2/1 visible at desktop/tablet/mobile. No automatic cycling or cloned content. Before hydration the static scroll hint and native scrollbar remain available; control space is reserved to avoid layout jumps. Service inquiry links lead to the existing contact section, not invented routes.

One-shot viewport entrances now cover remaining about/hiring/contact/form headings and footer; process nodes and lines, the Purrcels illustration/cat symbols and form focus get finite effects. The cursor is a 30px decorative cyan ring with eased follow, hover expansion and click compression; it never replaces the OS cursor, captures input or moves controls. It hides over text fields, for keyboard input, on pointer exit, tab blur, reduced motion and coarse-pointer/touch devices; requestAnimationFrame settles when the cursor stops. No global autoplay, new library or external resource. Existing Three.js play/pause and theme/navigation behavior retained.

Verification evidence: slider-model.ts and its tests copied into an isolated temp directory, both Git blob hashes matched, 4/4 Node unit tests passed and strict TypeScript 5.8.3 check passed. An isolated Chromium fixture using the new grid/scroll-snap CSS verified 3/2/1 cards, nonzero next-page scroll and no document overflow at 1440/768/390px. These are helper/fixture checks, not full Next.js/browser acceptance. Added editorial-interactions.spec.ts and adjusted theme geometry checks. Repository clone fails DNS in this environment; full build/lint/unit suite and Playwright runtime remain pending. No deployment.

### Process-only slide correction — 2026-12-12

Owner clarified that only the four-step How we work section should be a slider. Services and Selected Work restored from the pre-carousel editorial candidate, including the original card content and responsive 3/2/1-column grids. Removed their slider component, helper, controls, styling and obsolete unit tests. Retain cursor halo and all other finite section animations. The four original process labels and numbered nodes are selectable links with an active cyan state; one native scroll-snap detail slide shows the corresponding existing description. Previous/next, swipe, keyboard arrows/Home/End and direct anchors work through the same track. Progress follows actual scroll position; no automatic cycling. Reduced-motion navigation is instant; server-rendered descriptions and anchor navigation remain accessible without JS. Tests updated for restored grids, step selection, boundaries, native scroll and no-JS fallback. Full build/browser tests pending (git ls-remote failed DNS); no deployment.
