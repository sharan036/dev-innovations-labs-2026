# Dev Innovations Labs — landing design

## Design contract

- Audience: founders and organizations looking for web, mobile, AI, product and emerging technology engineering.
- Job: understand DIL's offer, see actual work and owned-product experience, choose email or WhatsApp to begin a project.
- Primary action: Start a project → Contact. Secondary: Explore our work. Existing public product/project URLs are real links; no fake forms.
- Visual direction: immersive dark editorial landing page inspired by the publicly visible [Saltmere](https://threeui.com/landing-pages/saltmere) presentation: full-bleed atmospheric environment, particle sculpture, translucent controls, refined typography and dark divided sections. Saltmere is a paid Pro template; no gated package, code, source, models, imagery or copy was accessed or reused. DIL's scene, content, layouts and assets are original.
- Brand: supplied transparent logo stays byte-for-byte unchanged, on a light plate for legibility; cyan #03B1E3 and pale cyan accents, near-black, navy and off-white text. Space Grotesk headings and Inter body. CSS and design-tokens.json define semantic colors.
- Hero: original procedural silicon-canyon vector and glowing 3D knot visual; the knot is an abstract metaphor for connected engineering, not a real product or metric. Three.js is loaded client-side only where motion is enabled. Static SVG art remains for no-WebGL and reduced-motion; rotate, play and pause buttons have labels and keyboard focus. Scene disposes resources, caps pixel ratio and frame draw rate, stops rendering offscreen/hidden, and handles context loss without blocking content. Source artwork is reproducible with `python3 scripts/generate-scene-assets.py`.
- Target viewports: 390x844, 768x1024, 1440x900. Responsive flow, visible focus, meaningful headings, reduced motion and no live backend requests.
- Purrcels puzzle motif is an original illustration, not an in-game screenshot. HeartFelt and TheROAC screenshots are actual public homepage captures (2026-12-02 IST), saved as local JPEGs. The portfolio refresh script can recapture them on demand with Playwright; no runtime screenshot service is required. Agent, LeadOps, ChatBridge and MODRAN use original, clearly labeled vector concept illustrations, not screenshots. The work grid uses three columns on desktop, two on tablet and one on mobile. Project links distinguish websites, the Chrome Web Store and GitHub.

## Design-system reuse

Use the shared .shell, .section, .eyebrow, .button, glass surfaces, typography and color tokens. Keep static content as Server Components and use the isolated client component for motion. Preserve existing business data, navigation and URLs. Review actual desktop/mobile rather than relying on source alone.

## Light appearance

The original dark landing remains the initial appearance. The header's sun/moon toggle offers an explicit light palette, remembered locally; it does not follow OS theme changes. Light mode overrides colors, contrast, surfaces and the decorative scene palette without changing the original layout, typography, content, geometry, motion, logo or portfolio captures. Both modes retain the reduced-motion and no-WebGL fallback. The theme control is keyboard operable and exposes its pressed state to assistive technology.
