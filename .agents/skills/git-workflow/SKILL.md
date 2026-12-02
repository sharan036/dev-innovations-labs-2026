---
name: git-workflow
description: Use a reviewable Git workflow for DIL website development and releases.
---

# Git Workflow — DIL project adaptation

Adapted from [ECC / git-workflow](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/git-workflow) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Inspect status and the active branch first; preserve main and feature/services-page history. Make focused changes on development or a topic branch.
- Use concise Conventional Commits; stage only intended files and never secrets/build outputs.
- Verify diff, tests and exact branch head before a non-force push; never rewrite shared history or auto-deploy.
- Record commit and relevant checks in project docs.
