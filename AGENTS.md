# Dev Innovations Labs — project instructions

Read README.md, PROJECT_MEMORY.md, docs/PROJECT_HIERARCHY.md and docs/REQUIRED_SKILLS.md before significant changes.

## Scope and workflow

- New website lives in `apps/web/` (Next.js App Router, strict TS, Tailwind). The root Vite app is legacy and must stay intact until an authorized cutover.
- Keep marketing content on the single homepage using its section anchors. Do not add duplicate directories or detail pages for services, work, products, about, process, hiring or contact. Separate pages require owner-approved distinct content, functionality or legal requirements.
- Use development as the integration branch, do not force push, deploy, alter DNS/hosting or migrate real data without explicit authorization.
- Use exact known product/company data and owned assets. No invented metrics, client quotes, fake submissions or fake security.
- Keep auth/credentials/server integration boundaries secure. Do not migrate legacy client-side auth or print legacy secret values.
- For web changes run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, relevant Playwright tests in apps/web. Report actual evidence and limitations.
- Update project memory and README to reflect implementation; record material decisions in docs/adr.

## Project-local ECC-derived skill playbooks

The 12 approved foundation skill adaptations are in `.agents/skills/<name>/SKILL.md`. Load the relevant files by task: coding-standards, typescript-patterns, frontend-patterns, frontend-design-direction, design-system, frontend-a11y, seo, architecture-decision-records, git-workflow, tdd-workflow, security-review and verification-loop. They are reviewed instructions-only adaptations, not a global ECC installation or hook/runtime setup. See docs/ECC_LICENSE.md and docs/REQUIRED_SKILLS.md.
