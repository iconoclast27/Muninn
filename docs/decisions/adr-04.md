# ADR 04 — Freshness flag on `listNotes` rows (the sixth door carries `Hit.stale`-twin)

**Status: Accepted 2026-11-29.** Ruling act (Dan, verbatim, over the priced set {A leave
unflagged (status quo), B flag, C door-only hybrid, D close-with-no-code}): "Face 1, flag it." —
option B, the full flag. This act closes the OPEN face left by adr-03 §4 ("the `listNotes` lanes'
`NotesRow` are NOT flagged by this act — that face stays OPEN"). Conformations below are the
executor's choices, disclosed at acceptance; a conforming revision is a new ADR or a dated addendum
here, never an edit.

## 1. Law

1. **`NotesRow` gains `stale: boolean | null`** (`src/api.ts:93` territory) — the same three verdicts
   as `Hit.stale` (adr-03 §3 rides: absent live half ⇒ `null`, not a guess; no live stats for a
   watermarked path ⇒ `true` over-flag; equal size+mtime ⇒ `false`).
2. **One compare, not forked:** a `withRowStale` twin of `withStale` (`api.ts:161-170`) — the compare
   is character-identical; twin choice disclosed (widening `withStale`'s parameter would entangle
   the `Hit` return type).
3. **Stamp at the return surfaces, after slice** (both the set-lanes tail and the semantic-lane
   return): stats read per SHOWN row, not per whole set — disclosed choice, cheaper, same verdicts
   for every shown row. The semantic lane's header/title override rides; the flag does not disturb it.
4. **adr-01 contract territory:** the sixth door's answer shape is a contract — the Huginn mirror
   (`src/muninn-api.ts` `ListNotesRow`) gains the field at its own conform; binding order door commit
   before mirror commit (standing law). No render marker is ruled here — model-facing `[STALE]` for
   LIST answers stays a separate face if ever wanted (the door flag is the law; the render is not).

## 2. Fixtures and receipts

- **RED-first trio, earned:** M-f30 F4–F6 (drift true / unwired null / verified-equal false on the
  proven scan lane, harness reused from F1–F3) — red at the committed door because the `stale` KEY
  is absent on `NotesRow` at HEAD; green with the stamp.
- **Conform rows:** M-f24 mock row literal gains `stale: null` (required-field break, dated conform)
  and the P11 mock check re-anchors to name `/stale` in its row title (dated re-anchor).
- Legs land on carriers: door `Muninn/docs/AGENTS/Inkling Tasks 2026-11-29T1027Z.md` P-N1; mirror
  `Huginn/docs/AGENTS/Inkling Tasks 2026-11-29T0918Z.md` P-S6.
