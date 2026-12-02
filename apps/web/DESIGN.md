# Dev Innovations Labs — landing design

## Design contract

- Audience: founders and organizations looking for web, mobile, AI, product and emerging technology engineering.
- Job: understand DIL's offer, see actual work and owned-product experience, choose email or WhatsApp to begin a project.
- Primary action: Start a project → Contact. Secondary: Explore our work. Existing public product/project URLs are real links; no fake forms.
- Visual tone: technical editorial, high contrast, white/near-white surfaces, cyan accents, deep navy panels, precise grid and layered engineering illustration. Use the original supplied transparent logo on white.
- Source: uploaded brand artwork (sampled cyan #03B1E3); legacy Space Grotesk typography and approved existing project assets; competitor research for hierarchy, not copying.
- Target viewports: 390x844, 768x1024, 1440x900. Accessible controls, responsive flow, meaningful headings; reduced motion.
- Content states: marketing content statically rendered; dynamic loading/empty/partial/error/permission/success are not applicable to static cards; external links lead to real services, no simulated submission. Mobile menu open/closed, Escape/focus and links are testable.
- Design tokens: see design-tokens.json and src/app/globals.css. Dark panel cyan is vivid; on white use darker teal for readable text.
- Purrcels puzzle motif is an original illustration, not an in-game screenshot. Existing client project images are inherited from the legacy repository; confirm permissions before cutover.

## Design-system reuse

Use the shared .shell, .section, .eyebrow, .button, layout and type tokens; do not hardcode random brand colors. Keep client JavaScript minimal. Review actual desktop/mobile rather than relying on source alone.
