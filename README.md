# Home Control Wiki

User and installer documentation for Home Control, built with
[Docusaurus](https://docusaurus.io/) and prepared for GitHub Pages.

The wiki explains the product in plain language: philosophy, first steps,
dashboard, plugins and integrations, Android app, installer guidance,
security, privacy, licensing and troubleshooting. It contains documentation
only. It does not distribute the Home Control software, application packages,
installers or downloads, and it must never contain credentials, private
addresses, internal implementation details or personal device identifiers.

## Languages

Italian is the primary language. The site is configured for Italian, English,
French, Spanish and German, with the same navigation structure in every
language.

## Local development

Requirements: Node.js 20 or later.

```bash
npm ci
npm start
```

Production build (all locales):

```bash
npm run build
```

## Publication

Expected GitHub Pages address:

`https://alessandrosester.github.io/home-control-docs/`

The deployment workflow is manual (`workflow_dispatch`) until publication is
explicitly authorized and GitHub Pages is enabled for the repository with
GitHub Actions as the source. After authorization, enable the push trigger in
`.github/workflows/deploy.yml` so documentation updates deploy automatically.

## Licensing

Copyright © 2026 Alessandro Sester. All rights reserved for the original
documentation and site content, except where a third-party license applies.
Home Control software is described in the wiki licensing page; this
documentation does not grant additional rights to the software. Third-party
components keep their original licenses: see `THIRD-PARTY-NOTICES.md`.
