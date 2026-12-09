# Homepage hero motion candidate

Proposed 2026-12-09. The existing main homepage is unchanged except for an opt-in visual replacement in its right-side hero column. No change to existing headline, logo, typography, background, themes, CTAs, navigation, sections, forms, SEO, admin or backend. No Firebase changes. The existing original 3D scene is the default when the flag is absent.

## Local review

Use Node 22 and the existing lockfile. From apps/web:

```sh
npm ci
NEXT_PUBLIC_DIL_HERO_VIDEO=true npm run dev
```

Open http://localhost:3000/ (not /landing-preview). Stop any earlier preview server first. The supplied hero MP4 is displayed with object-fit contain and soft edges in the existing responsive visual column. Motion is muted, looping and attempted on hydration for users without reduced-motion preference. Pausing preserves a loaded frame, playback pauses offscreen/in hidden tabs, and the existing first-party illustration remains visible until playback starts or when media fails. Reduced-motion users do not request video until opt-in. The replacement is video, not a user-rotatable 3D model.

## Checks

Default flag-off: run npm run lint, npm run typecheck, npm test, npm run build and npm run test:e2e using the existing disposable runner. Existing original-scene tests apply to the default path.

For the opt-in path, stop the dev server, then run:

```sh
NEXT_PUBLIC_DIL_HERO_VIDEO=true npm run build
NEXT_PUBLIC_DIL_HERO_VIDEO=true npm run test:e2e -- hero-motion.spec.ts
```

The targeted tests block external media and check the original homepage, right-column/stacked geometry, both themes, reduced motion and error fallback. They do not prove video decoding or actual motion. Full visual/playback and performance checks on desktop and mobile are still required. No automated browser/build pass has been recorded by the author.

The user-supplied CDN asset is for design review only until rights, privacy, availability and transfer size are verified. Prefer an authorized self-hosted optimized video and poster for production. Do not deploy this opt-in configuration or remove the fallback until review is complete. No production services or data changed.
