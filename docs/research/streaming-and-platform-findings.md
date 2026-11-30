# Streaming + platform verb families — measured 2026-11-29 (S7 · R6/R7 half-face)

**Method (CPU-only, no vault touched, no model config touched):** bench
`scripts/stream-accum-bench.mjs` against Ollama `127.0.0.1:11434`; typings greps against the
saved `raw/` copies (dated prior passes). Foreign-process law honored: nothing signaled,
rerouted, or reloaded — the per-request `options:{num_gpu:0}` parameter forces THIS request
CPU-side without touching the server or other users' GPU state.

## 1. `stream: true` partial accumulation — MEASURED

- Ollama `/api/chat` `stream:true` (model `qwen3.5:4b`, CPU-forced via `options.num_gpu:0`):
  **167 NDJSON deltas**, each a complete JSON line with `message.content` (often 1-token);
  first content delta at 20.7 s (CPU warmup dominates), total 21.4 s, arrival monotonic.
  **Finding: partials ARE usable incremental text** — accumulate `message.content` across
  deltas; the final delta carries `done:true`. A `thinking` field rides alongside (split on it
  if the anatomy shows content only — the loop's existing non-stream reader already reads
  `message.content`).
- **GPU-class timings: measured AS A FAILURE FACE, not run.** Default (GPU) request for the
  same model answers `cudaMalloc failed: out of memory` (exit status 1) — the box's GPU is held
  by other processes (trust rule: routed around, never touched). The honest R7 row: GPU-class
  timings stay UNMEASURED, blocked by box contention; the CPU-forced curve above is the measured
  one. Per-request `num_gpu:0` is the research-safe route.

## 2. Platform verb-family face — what CAN be measured here (R6 remainder)

Measured at the saved typings (silence IS the finding, `obsidian-verb-surface.md` method):

- Official `raw/obsidian.d.ts`: `fileStats` — ABSENT; official `Vault`/`MetadataCache`/plugin
  registration surface — present. The desktop-measured assumption stands: mobile ships the
  official surface; community-typings verbs (`app.fileStats`, `app.getLinkInfo`,
  `internalPlugins`-reached core plugin fields) are the desktop-only territory.
- Consequence for the verb families: every `vault__*`/`web__*` verb that rides ONLY the official
  surface (`Vault.get*`, `MetadataCache.getFileCache`, `requestUrl`) is platform-plausible;
  verbs reaching untyped/core-plugin internals (`search.query` per R5/H-f47, `fileStats`) are
  desktop-faces until mobile runtime says otherwise. **No mobile runtime is measurable from this
  box** — the honest close of R6's first half is that split plus the typed/official measurements;
  a mobile smoke face rides whoever runs the app there (not this apparatus).
  - **Amended 2026-11-30 (docket R5's dated closure):** the `search.query` half of that split is
    retired — the seam is measured DEAD and `vault__searchVault` re-anchors to official
    `Vault.getFolderByPath` + `Vault.cachedRead` only, so the lexical family moves to the
    platform-PLAUSIBLE half. `fileStats` stays where it was.

## 3. Docket dispositions (proposals, Dan's word owed)

- **R7 (`stream:true` partial accumulation):** CLOSED by measurement for the accumulation face
  (usable incremental NDJSON); its GPU-timing half stays an UNMEASURED research gap with the
  failure-face receipt above (box contention), not a design blocker.
- **R6 (mobile/desktop verb measurement):** half-closed by the typed/official split above; the
  mobile-runtime face is not measurable from this box — honest remainder recorded, no design
  depends on it (manifest + validator + gate bounds ride wherever the verbs ride).
