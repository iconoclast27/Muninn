# Muninn Changelog — new lineage

The pre-restart lineage (`0.2.0-test.*`) was retired by Dan's history-surgery act, 2026-11-26: all its
tags, releases, and assets were removed; the old chain exists now only as the local record until the
merged smoke passes, and its disposition record is `docs/Restart Ledger.md` (Muninn root).

**New version/tag lineage:** 0.1.1 (2026-12-27) — first stable release of the post-restart lineage.

## 0.1.1 — 2026-12-27

- Search sidebar is semantic-only and honestly labeled: the Text/Semantic mode buttons and the
  mode mechanism are gone (docket R11); results carry a `Muninn Semantic Search` label and read
  one whitespace line apart.
- The vendored `main.js`, `manifest.json`, `versions.json`, and `styles.css` in the release are
  rebuilt from this shipped tree — the shipped bundle is the shipped tree.
(single merged manual smoke on the new turn anatomy); assets are `main.js`, `manifest.json`,
`versions.json`, `styles.css`; tags are immutable, never force-pushed; the ritual walkthrough is
`docs/Release Ritual -- Walkthrough.md`.
