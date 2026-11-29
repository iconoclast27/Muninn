# ADR 05 — T58 epoch machinery canonized (kept green; contract text graduates)

**Status: Accepted 2026-11-29.** Ruling act (Dan, verbatim): "Face 2 Keep + canonize." — over the
priced option set for the M-f32/M-f33 epoch-leg disposition {A keep as-is, B replace with freshness
doctrine, C demolish, D keep+canonize, E combinations}. D chosen: the legs KEEP their green chain
standing, and the law behind them graduates from the untracked T58 draft
(`docs/T58 Implementation Design (draft - not canon).md`, law-named "leave untracked") to tracked
canon. The drafts stay on disk untracked, law-named; the chain's contract of record no longer rests
on them.

## 1. What is canonized (the clause set, per the M-f32/M-f33 contract headers)

1. **Chunker-CP epoch event:** a chunker-law change rides `CHUNKER_CP` bump (2 → 3) as ONE epoch
   event; double-fence decline (B1): a closed frontmatter block followed by a further bare `---`
   line is DECLINED — the second fence never becomes the body's first paragraph; the carve of the
   double-fence note EQUALS the carve without the extra fence; lane side (B1b): the seeded note
   carries EXACTLY ONE chunk row, body paragraph alone — fence pollution (absorbed or bare alike)
   is what the bump heals.
2. **Degenerate decline (B3), floor = Dan's ruling 4:** a paragraph with ≤4 non-whitespace UTF-8
   bytes keeps its chunk ROW but gets NO embeddings row (the 32-byte draft proposal was NOT chosen).
3. **Whole-note anchor, shape (b):** the anchor IS THE WHOLE NOTE — seeds = every embedded chunk of
   the anchor; a candidate scores at its MAX over seeds; neighbours COLLAPSE PER NOTE (one ChunkRef
   per path, best chunk); self-exclusion is NOTE-WIDE; the guard refuses a note with NO embedded
   chunk (reason `'anchor chunk not embedded'`), never an empty neighbour set.
4. **Embedder epoch (B4):** the store's `embedder_model_tag` stamp is CONSUMED — the epoch pass fires
   on either staleness fact (chunker-cp disagreement OR stored tag ≠ modelTag(settings)); the lane
   RESTAMPS on every pass; orphan embeddings rows (vh under no chunk) evict on the epoch pass ONLY;
   the startup/walk delta face stays delta (unchanged text keeps its chunk).

## 2. Boundary of this act

- This is CANONIZATION, not a new design: no clause here was re-ruled; each rides the measured
  GREEN of M-f32/M-f33 in the 29-chain. If a clause is later changed, that is a new ADR.
- Refused-by-record: option B (freshness doctrine replacing the epoch legs) — the epoch machinery
  does CACHE CORRECTNESS (restamps, re-embeds, orphan eviction: model-swap and rule-bump use-cases);
  the freshness flag does DISCLOSURE (file stats only) and cannot substitute — measured mismatch,
  kept in this ADR's record.
- The broader T58 docket territory (anything beyond the epoch legs' clauses) stays whatever its row
  says — closure of THAT remains Dan's word.
- Implementation state: M-f32/M-f33 untouched, GREEN, chain string unchanged — "keep" means no pin.
