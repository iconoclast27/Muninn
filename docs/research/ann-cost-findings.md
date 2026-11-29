# ANN cost beyond ~10k chunks — measured 2026-11-29 (S6 · R3)

**Method (CPU-only, no vault touched):** bench `scripts/ann-cost-bench.ts` (kept in `scripts/`)
against the COMMITTED rank face — `searchSemantic` → `rankSemanticCandidates` (`src/api.ts:637`) on
a `:memory:` store seeded through the public `insertChunks`/`insertEmbeddings` at the REAL vector
dimension (768, `nomic-embed-text:v1.5`, `settings.ts:29` measured). Synthetic deterministic
vectors (scan cost is value-independent). The 20 000-row case exercises the
`SEMANTIC_SEARCH_HARD_CAP` (10 000) face honestly: the SELECT's `LIMIT ?` caps the JOIN BEFORE
scoring (adr-37 `ORDER BY path, ord` keeps the selection deterministic).

## 1. Measured cost curve (node v26.13.1, tsx, CPU)

| rows | seed (setup, not the query face) | `searchSemantic` avg (5 queries) | rss |
|---|---|---|---|
| 1 000 | 216 ms | 17.3 ms | 223 MB |
| 5 000 | 3.36 s | 71.3 ms | 279 MB |
| 10 000 | 13.0 s | 138.3 ms | 348 MB |
| 20 000 | 51.3 s | **137.6 ms** | 433 MB |

Run 2 (same script): 10 000 → 141.2 ms; 20 000 → 137.3 ms (repeat-plateau confirmed).

## 2. Findings

1. **Query cost is PLATEAUED BY CONSTRUCTION.** At 20 000 rows the per-query cost equals the
   10 000-row cost — the hard cap bounds the scan: ~140 ms/query at and above the cap. The D-15
   stance ("never blocks") holds WITH a bounded worst case, not an unbounded one: the door
   answers at cap-size in ~0.14 s + embed.
2. **The faces that DO grow are not the query:** seeding (reindex pass, ~51 s at 20 000 —
   the lane's, with real embeds it is the embedder's throughput, a GPU-class face routed around)
   and **store memory** (~433 MB node rss at 20 000 rows of 768-dim float32 ≈ 61 MB vector bytes;
   wasm sqlite + FTS overhead dominates). Large-vault cost is a SETUP and MEMORY face, not a
   per-answer face.
3. **The CAP-BITE face is a DISCLOSURE face.** Past 10 000 chunks the cap selects rows by
   `(path, ord)` BEFORE scoring — a 30 000-chunk vault answers from a deterministic but
   ARBITRARY 10 000-chunk window: the honest-label duty has an unmarked bite (the tie disclosure
   covers ties, not cap-selection). R3's real remainder, narrower than the old row's wording:
   (a) cap-bite disclosure at the door, (b) memory at ~10⁵ chunks (extrapolation NOT measured —
   the 433 MB point is the measured one), (c) reindex-pass throughput (GPU-class, routed around).
4. **No ANN library is owed at this curve:** 140 ms per query at the cap is comfortably inside a
   tool round. The cost row's honest disposition: measured, plateau, disclosure remainder.

## 3. Companion timings (same bench, same process, CPU)

- `nomic-embed-text:v1.5` query embed via `/api/embed` (input array): cold 4.9 s (load), warm
  **15 ms**, dim 768. (The `:v1.5` tag resolves on the box to `nomic-embed-text:latest`.)
- Ollama `/api/embed` response shape measured: `{"model":…,"embeddings":[[…768…]]}` — key
  `embeddings` (array-of-vectors), NOT `embedding` (the bench's first pass read the wrong key,
  corrected in place with a dated note here instead).
