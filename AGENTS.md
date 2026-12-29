# AGENTS.md

Rules for maintaining the Home Control Wiki in this repository.

## Purpose and audience

- This repository contains public-facing documentation only: end users and
  installers, not developers.
- Explain what each screen, button, checkbox, switch, selector and field does
  in plain language, with practical effects, limits and safety warnings.
- Never publish source code, internal file names, private endpoints, database
  details, credentials, tokens, private addresses, personal device
  identifiers, application packages, installers or download links for the
  software.
- Do not promise features that are disabled, experimental or still being
  verified. Mark them clearly as not yet available, without dates.
- Do not change repository visibility or enable publication without the
  owner's explicit authorization.

## Languages

- Repository metadata (this file, README, GOALS, TASKS, CHANGELOG and AI
  instructions) is written in English.
- The wiki is written first in Italian and kept equivalent in English,
  French, Spanish and German: same pages, same navigation, same information.
- Use the product's own interface terminology in each language.

## Synchronization with the product

- The Web and Android application repositories are the authoritative source
  for behaviour. They are read-only for documentation work: never modify them
  from this project.
- Before documenting a control, verify it against the current product.
  Distinguish Web-only, Android-only and shared behaviour; never assume a
  feature exists on both platforms.
- Weekly review: check the application repositories for user-visible changes,
  update every affected wiki page in all five languages, validate links and
  build, and record the review in `SYNC.md` without copying internal details
  into the wiki.
- Internal changes with no user-visible effect do not require wiki edits.

## Build and verification

- `npm ci` then `npm run build` must succeed for all locales before pushing.
- Check broken links, missing translations, search and responsive layout.
- Run a confidentiality review of the generated output before publication:
  no secrets, no private data, no software packages.

## Licensing

- Original documentation and site content: copyright Alessandro Sester, all
  rights reserved unless otherwise stated.
- Third-party components keep their original licenses; keep
  `THIRD-PARTY-NOTICES.md` current when dependencies change.
- The wiki licensing page explains the software license faithfully and must
  not imply additional rights.

## Household access

Document ordinary Gmail membership separately from installer grants and ownership transfers. Check the actual owner controls, account-specific settings and Android behavior in all five languages. Do not reinstate invitation-code instructions for ordinary household members.
