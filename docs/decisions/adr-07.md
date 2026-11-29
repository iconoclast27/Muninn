# ADR 07 — The ranking lane discloses the cap-bite (the tie channel rides it)

**Status: Accepted 2026-11-29.** Ruling act (Dan, verbatim reply "1. B") to the sweep-boundary
owed-words list — item 1 was the S6 cap-bite disclosure choice over the priced set {A status quo
silent cap-bite; **B ranking-lane cap-bite disclosure riding the existing tie channel** (one field,
no shape break); C raise/remove cap — refused at the pricing on the measured plateau; D trace-mode
only} (the set as priced in Ledger §18). Option B is the ruling; the field home and name are the
executor's draft (precedent kept: T58 Stage A field names are the draft's proposal, Dan's to fix
at ruling).

## 1. Law

1. **The ranking lane gains one disclosure field.** `SemanticSearchResult.capBite: boolean` —
   true exactly when the cap select came back FULL (`candidates.length >= SEMANTIC_SEARCH_HARD_CAP`
   at `src/api.ts:641` territory): the answer was drawn from the deterministic `(path, ord)` 10 000
   window (adr-37's ORDER BY law) and rows past it, if any, never scored. The mark is of a
   POSSIBLE bite — a full select does not prove a row was dropped — which is exactly the honest
   labeling this face owed (adr-37 doctrine: a ranking discloses; the counts here are exact, the
   beyond-window existence is not claimed).
2. **It rides the answer, not the trace.** D refused-by-record at the choice: a trace-only
   disclosure leaves the answer face silent — the honest-label duty is on what consumers read.
   The `tie` sibling stays untouched (adr-05/adr-37 territory, no clause re-ruled).
3. **The door stays frozen in the adr-06 sense.** This is NOT an expansion of the answering family:
   no method, no selector, no verb family — six methods intact (G4-style guards hold); the field
   adds honesty to an existing answer (adr-37's "a ranking discloses" doctrine), not capability.
   The interaction with ADR 06 (frozen for now) is recorded here so the two never conflict at read.
4. **Refused by the choice:** A (status quo silent — the measured cap-bite face stays unmarked, the
   old docket wording's exact defect); C (cap raise/removal — refused at the pricing: the cap is
   what makes the ~140 ms plateau honest-cheap, `docs/research/ann-cost-findings.md` §1).

## 2. Procedure (binding order, as always)

- Muninn door leg lands FIRST: `capBite` field on `SemanticSearchResult` (+ `rankSemanticCandidates`
  return + `searchSemantic` propagation + trace conform), new fixture **M-f34** RED-first at the
  new seam (cap-full store answers `capBite: true`; below-cap store answers `false`), chain
  `M-f01–M-f33` → `M-f01–M-f34` (30 entries). Conform: `f22`/`f24` fake `SemanticSearchResult`
  literals carry the field.
- Then the Huginn mirror (`src/muninn-api.ts`) conforms the field; H conform fixtures ride with it.
- Docket R3 flips: disclosure face RULED (this ADR); seed/memory/reindex remainders stay open-by-
  ruling on the measured receipts.

## 3. Boundary

- No release-line act; no tag; fixtures run against `:memory:` stores only (no vault touched).
- The 10 001-row seeding face is a fixture-cost question measured at authoring (dim-small fake
  vectors only — the 51 s seed in the bench was real-dim 768; the fixture keeps CPU-only and
  small-dim); it must stay inside a sane `npm run fixtures` pass or the packet re-shapes.
