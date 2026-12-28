# SYNC.md

Weekly documentation synchronization record. Internal metadata only: do not
copy internal product details into the wiki.

## Review 2026-12-28

- Review date: 2026-12-28
- Web source reviewed at commit: `e05d6dac13e0d423cb5542c93511bb0db20b12cc`
  (Web 1.7.35; previously documented `ef246d2571a2640ad8627d116efceb5bb181f5e8`, Web 1.7.20)
- Android source reviewed at commit: `841acb506ef6d09b77722dd995406aa079bd00ba`
  (Android 1.3.14, internal testing; previously documented `143e7241ae3cd9a46ea2bbe5a91702d493b1f368`, Android 1.3.06)
- Scope: user-visible changes only — preferred OpenAI model choice and
  free-model status wording; single-use code invitations (7-day validity,
  resend, accepted/expired states, revocation and re-invite, Google
  confirmation without the owner's PIN where active, legacy family PIN route
  retained, multi-user still in gradual verification); Android first-launch
  owner/guest actions and portable installation ID (internal test versions);
  portable installation ID in Admin; removal of the map background sharing
  toggle (configured background shown to authorised users, neutral diagram
  advised otherwise); external official documentation link replacing the
  internal panel; compact history filters and phone/tablet dialog behaviour;
  local detector day/night thresholds (default 70% each, independent from
  cloud); real motion start/end distinct from the notification interval.
  Internal recoveries, routing, timeouts, benchmarks and fixes with no new
  user-visible effect were not documented as features.
- Wiki chapters affected (12 pages): settings AI, users and sharing, areas
  and map, advanced and support; first steps access and roles; FAQ; Android
  first launch and cameras/motion; installer administration; user guide map
  and cameras/events; weather and cross-cutting services.
- Translations: Italian primary; English, French, Spanish and German updated
  equivalently on the same 12 pages (60 files). Uncertain UI labels in
  French, Spanish and German are described generically instead of quoted.
- Validation: production build succeeded for all five locales on 2026-12-28
  with no broken-link errors reported; confidentiality review of the build
  output found no secrets, personal email addresses, private paths, internal
  file names or software packages (only generic mentions of passwords in
  existing guidance). Physical verification of code invitations and Android
  onboarding is still pending, so the wiki keeps "where active / internal
  test versions" wording.

## Previous review

- Review date: 2026-12-27
- Web source reviewed at commit: `ef246d2571a2640ad8627d116efceb5bb181f5e8`
- Android source reviewed at commit: `143e7241ae3cd9a46ea2bbe5a91702d493b1f368`
- Scope: complete initial inventory of user-visible Web and Android
  sections, plugins, integrations and controls.
- Wiki chapters affected: all (initial edition).
- Translations: Italian primary; English, French, Spanish and German complete (46 pages each).
- Validation: production build succeeded for all five locales on
  2026-12-27; confidentiality review found no secrets, private data,
  internal implementation details or software packages.

## Weekly procedure

Every Monday at 07:00 Europe/Rome, compare the two application repositories
with the commits above. If user-visible behaviour changed, update the
affected wiki pages in all five languages, build, review confidentiality,
commit, and append a new entry here with the reviewed commits, chapters
affected, translations completed and validation result. If nothing
user-visible changed, update only this record.
