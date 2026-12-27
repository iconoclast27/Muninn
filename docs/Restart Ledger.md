# Restart Ledger — demolition and restart (Coder's pass, PROPOSED)

**Status:** Working ledger under Dan's ruling of 2026-11-26 that this will be a demolition, not an
ADR. This ledger is **not the final design document**: it dispositions what exists; the design is a
separate document that must first be grounded by research (the predecessor design never researched
the real Obsidian command surface). Nothing is demolished, built, or moved without Dan's act, row by
row, batch by batch. The law/doctrine apparatus is reborn as new files under the same ways of working
(receipts, red-first, ratification, chain integrity — carried into the new canon, not assumed).

**Anchors, measured 2026-11-26:** Huginn `git ls-tree -r HEAD src` (chain f01–f41, `package.json:11`);
Muninn `git ls-tree -r HEAD src` (chain ends M-f33). All rows below are inspected at these heads.

**Grounding research landed (2026-11-26):** `Demolition/research/` — Obsidian verb surface measured at
the official typings, Ollama native tool anatomy documented, prototype turn run against local models.
The ledger's criterion 3 and the §4 rebuild shape now cite that folder, not assumption.

---

## 1. Dan's acts of 2026-11-26 (the ruling this ledger is written under)

Recorded here as the single record; no other document restates them.

- **D-1 (Authority).** Obsidian is the authoritative provider of paths, folders, tags, links —
  structural facts ride Obsidian's own API and its own index. No shadow structure anywhere.
- **D-2 (Muninn's specialty).** Muninn is a semantic-search plugin and does one thing, done well:
  semantic queries ("notes like X"). It may expand later — separate acts. The door survives as **a**
  door, not **the only** door: one verb family in the manifest, not the whole interface.
- **D-3 (Non-viability).** The ~4-minute measured turnaround on the old loop made the previous
  design non-viable; it is demolished, not amended.
- **D-4 (Gate law).** All vault mutations are gated. Edits are gated **and diffed** at the modal.
  The UI carries approval modes from the beginning: **NEVER / ASK / AUTOAPPROVE-unless-external-
  reading / YOLO**. The AUTOAPPROVE external-reading detector is a later mechanism; the setting
  shape is law now.
- **D-5 (Disclosure).** The `contextUsed` accounting mechanism may be superseded by per-result
  self-description (a semantic result says what it is, with scores); approved, to be tested
  empirically — if it fails, the doctrine returns.
- **D-6 (Ledger ≠ design).** The predecessor ledger is a good start; the design must be rewritten
  with real research into the Obsidian command interface and the other ungrounded points.
- **D-7 (Memory, 2026-11-26).** Saved user memory and saved chat memory are wanted in the restart.
  The third shipped kind — **corrections memory** (the loop's failure taxonomy: schema-error,
  ground-truth, apply-failed) — is **not named by the act**; it is recorded as a loop-coupled
  retirement candidate, not a presumption. Ranking surface (budgets/weights) rides the wanted kinds.
- **D-9 (Palette is API/MCP-facing).** Registered commands are callable objects (`Command` descriptor with
  `callback`, measured at official typings line 2826) — the manifest may expose palette-registered commands
  as a tool family; the predecessor's "UI-facing only" finding is refuted. Measured core surface (Dan's act
  2026-11-26 + community core typings, `raw/typings-1.15.1`): `app.commands.executeCommandById(id): boolean`,
  `executeCommand(Command)`, `findCommand(id)` — any registered command, own or foreign, is a typed call.
- **D-10 (Teach layer is a SKILL layer).** Recipes steer models to appropriate tool calls: the first skill
  is `AGENTS.md` steering to the vocabulary of the tool recipes, and the recipes tell the model successful
  payload design. Chain: AGENTS.md → recipe vocabulary → well-formed payloads; validation remains the choke
  point ("the model still doesn't get through without a well-formed call" survives from the predecessor plan).
- **D-11 (Tier policy, 2026-11-26).** Answering without a tool is NOT automatically a failure: questions like
  "summarise this note" are answerable from context. "When it should have" called a tool is undefined —
  the nudge/loop-guard design stays OPEN, not ratified. OQ-B's prototype tiers are evidence, not policy.
- **D-12 (Corrections memory, 2026-11-26).** Dropped. Its raison was the demolished loop; if self-learning
  from mistakes is wanted later it gets designed fresh against the new turn anatomy.
- **D-13 (AUTOAPPROVE detector, 2026-11-26).** "External reading" = a web-tool-class call made in the
  current turn history; presence downgrades that turn's mutation approvals from AUTOAPPROVE to ASK.
  No NLP, no content tracking.
- **D-14 (Rename diff, 2026-11-26).** Ratified: the modal shows `old path → new path`; body unchanged stated.
  That is the whole diff — a rename's diff is its path change.
- **D-15 (ANN >10k, 2026-11-26).** Left open; measured later against real vault sizes, not pre-optimized.
- **D-16 (Design authorship, 2026-11-26).** Green light: the design document is authorized, written from
  `research/` ground. It lands as `Demolition/Design Report.md`.
- **D-17 (Ratification R-1, 2026-11-26).** Step-3 batch act authorized ("Proceed with step 3"): Huginn
  item rows ratified as proposed, seams as named; fixture arcs ruled per item (receipts: fixture-file
  titles measured 2026-11-26). Detail in §11.
- **D-18 (Ratification R-2, 2026-11-26).** Muninn item rows ratified; the `api.ts` path-answer leg retired
  under D-2+D-16 (the narrowed door is Dan's authored design); the dead `harness/` island retired on the
  criterion-2 argument (sole coupling: the demolished loop — ownerless retirement); door-contract arcs
  remain gated on Muninn's narrowed-contract act (T15 precedent: implementation a separate authorization).
- **D-19 (Ratification R-3, 2026-11-26).** Chain discipline ratified: old chains hold intact to the
  ground-state commit; at the baseline commit each chain is renumbered to survivors, every removed
  fixture carrying its demolition receipt (criterion cited); gaps exist only with that written
  justification; `src/fixtures/fake-app.ts` stays test-only support, out of both chains.

## 2. New authority doctrine (supersedes the old boundary law)

Old law: Huginn consumes the frozen `MuninnApi` door and never touches the vault; the door answers
everything. **Superseded.** The surviving boundary is minimal:

1. **Structure = Obsidian.** Paths, folders, tags, links, properties, lexical search: Obsidian's own
   machinery, called directly. This is not a second source of truth — it *is* the source.
2. **Semantics = Muninn.** The embedding index lives in Muninn, and only in Muninn. The door's
   remaining contract: ranked sets + scores + an honest label of what the scores mean ("this is a
   similarity match, not a lexical hit, not freshness"). ADR-37's surviving principle is the
   *boundary* — ranking decided at the door, never negotiated downstream — not its field ceremony.
3. **Huginn holds no index, no vault opinion, no path arbiter.** Its only vault touch: validate →
   map → execute Obsidian/Muninn calls.

## 3. Gate law (survives as first-class doctrine)

- Every vault mutation pauses at the approval modal: create, write, edit, delete, rename, tag,
  property, attachment. Rename's diff is the path change.
- Edits: compute the diff against current vault content **before** applying; modal shows it.
- Approval modes shipped in settings from the first commit: `NEVER` / `ASK` /
  `AUTOAPPROVE(unless model has been reading external sources)` / `YOLO`. Pending design mechanism:
  the external-reading detector (what in the turn's tool-call history licenses/denies auto-approval)
  — open until ruled; the enum itself is law.
- Surviving gate companion doctrines, re-anchored: **no-retry-on-decline** and **inert declined
  results** survive at the new seam (a decline is a tool error in the model's own turn).
- Dead with the loop: mechanical **read-expiry and read accounting** (reads ungated, no loop
  referent). Retired by decision, so the retirement is ratifiable, not an oversight (criterion-1
  escape clause: invariant has no referent in the new turn anatomy).
- Disclosure (D-5): the R5 *principle* survives — the model never mistakes a retrieved-with-meaning
  result for an exact match — its mechanism becomes per-result self-description, not turn accounting.

## 4. The new turn anatomy (what the code must become)

Huginn is a translator layer, not an intelligence: **Teach** (recipes teach well-formed payloads for
real commands; small-model thrash is a teach duty, not a validation duty), **Validate** (curated
manifest = model-facing surface; per-call validation — known command, typed params, vault-rooted
paths — is the choke point; malformed calls return machine-readable tool errors the model
self-corrects in its own turn), **Gate** (§3). The model's native tool-calling harness owns the loop:
one conversation, tool calls resolved in its turn machinery, each call executed in-process (no wire).
Latency floor: one model turn + N × milliseconds. Two retrieval verbs sit side by side —
`searchObsidian`-class (lexical, direct, cheap) and `notesLike`-class (semantic, door, ranked) — and
the recipe layer teaches when each is right.

## 5. Disposition classes (unchanged) and criteria (re-anchored)

Classes: **KEEP** / **SALVAGE** (invariant survives, anchor moves, red re-earned at new seam) /
**DEMOLISH** (removed, removal receipted) / **REBUILD** (concept survives, new instance).

Criteria, re-anchored to §1–§4 as the surviving doctrine (gate law D-4; honest-disclosure principle;
no-index-in-Huginn; embedding-index-only-in-Muninn; vault-rooting; manifest curation; teach layer):

1. **Doctrine first.** Anything uniquely enforcing a §1–§4 act is minimum SALVAGE; DEMOLISH needs a
   row arguing the invariant's new home or its ownerless retirement.
2. **Loop-coupling.** Sole callers being the dispatcher loop, op parser, or R8 sub-run ⇒
   presumptive DEMOLISH/REBUILD.
3. **Second-source.** Anything duplicating Obsidian's own machinery (structure, indexing, search,
   dispatch) is presumptive DEMOLISH — except the embedding index, which has no Obsidian substitute
   (criterion 3 cannot evict Muninn's one specialty).
4. **Muninn boundary (reworded per D-2).** The Muninn index/embeddings survive; the door survives as
   a semantic door. Path-answer door legs are now DEMOLISH candidates **on the Muninn side**, and
   that retirement is Dan's act to write, not Coder's presumption.

## 6. The ledger — Huginn (measured at HEAD; **RATIFIED 2026-11-26 per D-17 (R-1)** — exceptions and
seam confirmations in §11; rows below keep their proposal text as the record)

| Item (measured) | Proposal | Seam / constraint |
|---|---|---|
| `src/chat/chat.ts` | REBUILD | Native tool-calling client: one conversation, tool loop, mode switch |
| `src/chat/dispatch.ts` | DEMOLISH | Op-dialect dispatch; the model's tool protocol replaces it |
| `src/llm/client.ts` | REBUILD | Tool-call protocol leg (Ollama tools support: owed research) |
| `src/harness/harness.ts` | DEMOLISH | The looper itself — the 4-minute anatomy; salvage its disclosure lines into the new client |
| `src/harness/gather.ts`, `ground-truth.ts` | DEMOLISH | Loop read-gathering/accounting; reads ungated, Obsidian authoritative (D-1) |
| `src/harness/validator.ts` | SALVAGE | The per-call choke point: known-command, types, vault-rooting red re-earned here |
| `src/harness/obsidian-vault.ts` | REBUILD | Becomes the map-to-native-verbs layer (real API calls, no dialect) |
| `src/harness/approval-gate.ts`, `apply.ts`, `diff.ts` | KEEP (anchor move) | Gate + diff + apply at the per-call seam: validate → diff (edits) → modal → apply-or-inert-error |
| `src/ops/envelope.ts`, `src/ops/loop.ts` | DEMOLISH | Envelope + dispatcher-as-looper |
| Op vocabulary (`list`/`read`/`write`/`respond`) | DEMOLISH | Parallel dialect dies; real commands |
| R8 payload-authoring sub-run | DEMOLISH | Model authors native payloads; recipes teach shape |
| `src/recipes/*` (loader, renderer, parser, installer, types, `.md` catalog) | REBUILD | Teach layer survives; content rewritten to real command names/shapes |
| `src/settings.ts` | REBUILD | Carries the approval-mode enum from first commit (D-4) |
| `src/ui/approval-modal.ts` | KEEP | Modal + diff display; mode-driven |
| `src/ui/chat-view.ts`, `chat-state.ts`, `recipe-modal.ts` | KEEP | The UI-for-the-model (D: Huginn hosts the client) — answers old OQ-1: in-plugin client, not external |
| `src/ui/path-utils.ts` | SALVAGE | Rooting helpers → validator seam |
| `src/muninn-api.ts` | REBUILD (shrink) | Door mirror narrowed to the semantic verb family only |
| `src/memory/store.ts` | KEEP | Append-only Markdown store at `Agents/Huginn/MEMORY`; underpins the two memory kinds D-7 says are wanted |
| `src/memory/obsidian-storage.ts`, `commands.ts` | KEEP | Storage plumbing and explicit "Remember…" user-memory commands; not loop-coupled |
| `src/memory/kinds.ts` | KEEP (shrink) / DEMOLISH half | User- and chat-summary wrappers survive per D-7; the corrections wrapper **DEMOLISH per D-12** |
| `src/memory/ranker.ts` | KEEP | Pure helpers, no vault touch — budgets/weights ride the wanted kinds; fixtures H-f37–H-f41 re-anchor at the new client injection seam |
| `src/chat/chat.ts` memory injection (adr-55 saved-memory law, measured `chat.ts:26,48,82`) | REBUILD | The saved-memory principle survives; the injection anchor moves to the new client's conversation start |
| `src/main.ts` (four `addCommand` registrations, measured `main.ts:62–90`) | REBUILD | Palette entries survive as the restart's own surface; op-loop entrypoints retire |

**Huginn fixtures (chain f01–f41 measured at `package.json:11`):**

| Fixture arc | Status (ruled per item 2026-11-26, §11 R-1f) |
|---|---|
| H-f01–H-f30 (standing arc) | Per-item ruling in §11 (receipts: measured fixture titles) — KEEP/SALVAGE/REBUILD/DEMOLISH per row there |
| H-f31–H-f36 (op-loop arc) | Per-item ruling in §11 — split outcome: law-carrying guards SALVAGE at the gate/client seams, loop-mechanics guards DEMOLISH |
| H-f37–H-f41 (Memory Loop arc) | Per-item ruling in §11 — memory wanted (D-7) ⇒ arc rides; corrections-coupled half retires per D-12 |

**Chain rule at restart — RATIFIED as D-19 (R-3)** (the ruling and its text live in the acts list and
§11; the record of the old rule is the git history of this ledger).

## 7. The ledger — Muninn (measured at HEAD; index survives whole per D-2; **RATIFIED 2026-11-26 per
D-18 (R-2)** — exceptions in §11; door-contract rows gated on Muninn's separate contract act)

| Item (measured) | Proposal | Seam / constraint |
|---|---|---|
| `src/store/store.ts` | KEEP | The vault index — survives by the one-immunity of criterion 3: no Obsidian substitute for embeddings |
| `src/chunker/chunker.ts`, `render.ts` | KEEP | Feeds the semantic specialty |
| `src/llm/client.ts` | KEEP | Embeddings call |
| `src/api.ts` (door) | REBUILD (narrow) | **R-2: ratified 2026-11-26** — path-answer leg ruled DEMOLISH in §11 (authority chain in the ruling doc); semantic-verb family is the surviving contract, re-earned at the narrowed-door seam when Muninn's contract act lands |
| `src/ui/search-controller.ts`, `search-state.ts`, `search-view.ts` | KEEP | Muninn's own search UI survives — the plugin remains usable standalone |
| `src/settings.ts` | KEEP | Index/embedding settings |
| `src/main.ts` | KEEP | Registration + index lifecycle |
| `src/intake/lane.ts` | **KEEP (R-2, 2026-11-26)** | Measured: `main.ts:13` import (`IntakeLane, FileSource, FileEntry`) feeds the index, which survives whole |
| `src/harness/*` (`apply`, `diff`, `gather`, `validator`) | **R-2: DEMOLISH ratified 2026-11-26** | Ruling + argument in §11 (R-2); dead-island measurement retained here as the receipt |
| `src/recipes/*` (loader, renderer, parser, node/obsidian-source, types, `.md` catalog) | **DEMOLISH (D-8)** | Dan's act 2026-11-26: data templates for the vault `Agents` folder, new recipes needed regardless. Measured: `loader.ts` referenced only by fixture `f25` outside fixtures — dead either way |
| `src/fixtures` chain (ends M-f33) | — | Same chain discipline; door-contract changes make M-f31–M-f33 (2026-11-26 door arc per HEAD commit) SALVAGE rows against the narrowed contract |

## 8. Open questions (rulings owed; blocking marks noted)

- **OQ-A (blocks design) — research landed 2026-11-26, design authorship still owed.** What was owed is
  in `research/`: the verb surface is Vault/MetadataCache CRUD + `CachedMetadata` facts (measured at the
  official `obsidian.d.ts`); **findings against assumptions**: lexical search (`this.search.query`) is NOT
  official published typings (runtime-verify or justify); **palette commands are API-facing (D-9) —
  `app.commands.executeCommandById` measured in core typings; the predecessor's "UI-facing" finding is
  refuted, so `addCommand` entries may be model-facing tools too**; `obsidian://` out of scope (in-plugin
  client). All receipts in `research/` (grep-test applies: pointer only, the record lives there).
- **OQ-B — ruled OPEN 2026-11-26 (D-11).** Tool-skip is not automatically a failure ("summarise this note"
  needs no tool); "when it should have" is undefined, so no nudge/guard policy is ratified. Prototype tiers
  stay as evidence in `research/prototype-findings.md`.
- **OQ-C — ruled 2026-11-26 (D-13).** Detector = web-tool-class call present in the current turn history.
- **OQ-D — ratified 2026-11-26 (D-14).** Modal shows `old path → new path`.
- **OQ-E — answered (D-7); corrections half closed by D-12 (drop).**
- **OQ-F — ruled open 2026-11-26 (D-15).** Measurement later, not pre-optimization.
- **OQ-G — deferred as before** (D-2; separate Muninn contract acts per T15 precedent).

## 9. Procedure (restart sequence — ordering is the safety act)

1. **Grounding research** (Coder, survey-only): OQ-A/OQ-B measured; prototype native-tool-calling
   turn; the old loop's per-leg timing decomposition if still in hand. No code.
   **LANDED 2026-11-26: `Demolition/research/` (README is the index). Still owed: the old loop's per-leg
   timing decomposition — never carried in hand; the 4-minute aggregate stands as the only measurement
   of record.**
2. **Design document** (Dan's act on researched ground; the design, not the ledger, is the target).
   **AUTHORIZED (D-16) and LANDED 2026-11-26: `Demolition/Design Report.md`.**
3. **This ledger ratified** row by row, batch by batch; each ratified row names its new seam.
   **DONE 2026-11-26 (D-17–D-19; ruling document §11). Not closed by this pass: the PENDING door-lane
   fixture rows (M-f29/M-f30/M-f32/M-f33) and the two GATED SALVAGEs (M-f04/M-f24/M-f31) — they resolve
   at Muninn's narrowed-contract act, which gates step 4's door row.**
4. **Demolition to safe ground state, per repo, red-first:** removals receipted against ratifications;
   baseline commit builds, chain green-or-justified, every SALVAGE invariant has a named home.
   **Both repos participate; sequencing stays Muninn-contract-first where the narrowed door is implicated.**
5. **Commit ground state, then GitHub history removal** — irreversible, separately authorized, runs
   last. The old tag lineage (rollback doctrine) is retired by this act, so rollback lives in the
   local baseline commit until the smoke passes. All survey receipts must exist in the new canon
   **before** the surgery: after it, no old-commit measurement is possible anywhere.
6. **Rebuild, red-first at each new seam** in order: manifest → validator (vault-rooting red here)
   → gate/modal/diff legs re-verified → client wiring → recipes rewritten against real commands.
7. **Smoke and release (gate amended 2026-11-29, §25 — two-tier, see below):** one merged manual smoke
   on the new turn anatomy; a **test release** (machine-line-gated) PRECEDES and CARRIES the smoke;
   the smoke-passing gate rides promotion/CHANGELOG, never the smoke's own artifact; new version/tag
   lineage starts post-restart.

## 10. Risks (carried from the demolition plan, re-stated against the new doctrine)

- **Trust boundary (2026-11-26, Dan's emphasis):** running processes, GPU allocations, and other
  people's live work are Dan's domain. Measure them (`nvidia-smi`, `/api/ps`), route around them
  (CPU-only runs), **never kill, signal, or renegotiate them without asking**. A killed process is
  unrecoverable in a way a wrong edit is not.
- **Stranded-ethics:** no row ratified without its invariant's new home named (or an ownerless-
  retirement argument). The Muninn-side `harness/`/`recipes/` flags in §7 exist precisely because
  nobody has yet argued whether they have an owner.
- **Irreversibility:** the history surgery is the one step that cannot be red-first guarded. It is
  phase-gated last, on Dan's explicit authorization only, and nothing in the ledger may be "cleaned
  up retroactively" after it — the ledger is final at the baseline commit.
- **Chain integrity:** the fixture chain never silently breaks; renumbering is a ratified row, not a
  convenience during demolition.
- **Regime:** Coder proposes; Dan ratifies; every phase above a survey is an act.

## 11. Ratification 2026-11-26 (step-3 batch act D-17–D-19 — the ruling document for row dispositions)

**R-1 (Huginn items):** all §6 item rows ratified as proposed, each proposal's Seam column being its
named new home. One sequencing note: the `muninn-api.ts` narrow-shape conforms only after Muninn's
narrowed-contract act lands (T15 door discipline, binding). `intake/lane.ts` decision (R-2 below) has
no Huginn counterpart owed.

**R-1f (Huginn fixtures, ruled per item; receipts: fixture titles measured 2026-11-26 at HEAD):**

| Fixture | Ruling | Seam / argument |
|---|---|---|
| H-f01 Harness E2E (fake LLM) | REBUILD | New-client E2E with fake LLM at the client seam — loop discipline re-anchored |
| H-f02 Settings defaults/sanitation | SALVAGE | Settings seam; approval enum from first commit (D-4) |
| H-f03 Ground-Truth validator | SALVAGE | Validator seam: known-command, typed params, vault-rooting red re-earned |
| H-f04 Approval gate request shape | KEEP | Gate seam; shape re-anchored at the per-call anatomy |
| H-f05 Recipe catalog parses | SALVAGE | Recipe seam; parser re-anchored against rewritten catalog |
| H-f06 New skill E2E (fake LLM) | REBUILD | Teach/skill layer E2E on the new client |
| H-f07 MuninnApi input-gatherer content source | REBUILD | Door seam: the `notesLike` consumption shape replaces the gatherer; gatherer mechanism dies (criterion 2) |
| H-f08 Write-class routines mutate body | SALVAGE | Apply seam: edit diffed before apply |
| H-f09 Target path .md normalization | SALVAGE | Validator seam: path rooting |
| H-f10 Chat state sanitization | KEEP | Chat-view seam |
| H-f11 Chat-skill dispatch refusal guard | REBUILD | Client seam: replacement invariant — a chat turn reaches only the client loop |
| H-f12 Vault memory store | KEEP | Memory seam (D-7: wanted) |
| H-f13 Harness writes corrections on failures | DEMOLISH | D-12 (corrections dropped) |
| H-f14 User memory commands | KEEP | D-7 (user memory) |
| H-f15 Chat summary memory | KEEP | D-7 (chat memory) |
| H-f16 Default recipe installer | REBUILD | Recipe seam: installer rides the new catalog |
| H-f17 Ground-truth primitive registry | DEMOLISH | Criteria 2+3: op-dialect machinery; the curated manifest replaces the registry |
| H-f18 Reject legacy ground-truth recipe format | SALVAGE | Recipe seam: reject-legacy re-earned against the new format |
| H-f19 Gatherer normalizes missing .md | DEMOLISH | Mechanism dead; same invariant salvaged by H-f09 at the validator seam |
| H-f20 Apply registry supports arrays generically | SALVAGE | Apply seam |
| H-f21 Note-summary recipe E2E | REBUILD | Recipe seam: recipe rewritten against real verbs |
| H-f22 Related-notes recipe E2E | REBUILD | Recipe + door seams: rides the narrowed `notesLike` door |
| H-f23 Task-extraction verbosity input | DEMOLISH | Criterion 2: R8 payload-authoring sub-run |
| H-f24 Ground-truth note-text primitives | DEMOLISH | Criterion 2: pairs with H-f17 |
| H-f25 Ground-truth descriptions reach the gate | SALVAGE | Gate seam: the modal shows what it will change (D-5 principle; per-result half empirically owed) |
| H-f26 Infra failures don't become corrections | DEMOLISH | D-12 |
| H-f27 Abort reaches the streaming loop | SALVAGE | Client seam: Scenario F re-anchored at the new streaming client |
| H-f28 Bundled catalog matches src/recipes | SALVAGE | Recipe seam: catalog-match re-earned on the new catalog |
| H-f29 tag-assignment proposes ≤2 tags | REBUILD | Recipe seam: survives only as a rewritten example recipe — content is Dan's at the rewrite |
| H-f30 recipe-param inputs never borrow the note path | SALVAGE | Teach/validator seam: payload discipline (non-path param guard) |
| H-f31 Op envelope + bounded schema retry | SPLIT | Envelope half DEMOLISH (criterion 2); bounded-retry half SALVAGE at the client seam (round count is law) |
| H-f32 Disclosure at the gate: contextUsed | DEMOLISH | Mechanism superseded (D-5 per-result self-description); the principle's empirical test rides the smoke leg |
| H-f33 Serial writes: one gate per write | SALVAGE | Gate seam: all-mutations-gated is law (D-4) |
| H-f34 Expiry at the gate boundary | DEMOLISH | Read-expiry retired by §3 (no referent in the new anatomy) |
| H-f35 Stop parity: nothing applies, nothing corrects | SALVAGE | Gate seam: no-retry-on-decline + inert declined results survive (§3) |
| H-f36 The op bound (12 default, settings home) | SALVAGE | Client seam: round cap + settings home re-earned |
| H-f37 Ranker preference: correction outranks | SPLIT | Ranker-seam half SALVAGE (surviving kinds); corrections-preference half DEMOLISH (D-12) |
| H-f38 Reinforcement instead of duplication | SALVAGE | Store seam: re-save reinforcement/duplication-avoidance re-earned at the store |
| H-f39 Retrieval budgets bite (entry + char caps) | SALVAGE | Injection seam: budgets ride the wanted kinds (D-7) |
| H-f40 User memory scope (tagged surfaced) | KEEP | User-memory seam (D-7) |
| H-f41 Saved chat summaries durable until deleted | KEEP | Chat-memory seam (D-7) |

**R-2 (Muninn items):** all §7 rows ratified as proposed except: `api.ts` path-answer leg **DEMOLISH**
(ratified 2026-11-26 — authority: D-2 authority doctrine + D-16 authored design; the narrowed door is
Dan's authored artifact, so the Coder-presumption guard is satisfied by the design act, not by Coder's
judgment); `src/harness/*` island **DEMOLISH** (criterion-2 ownerless-retirement argument: sole coupling
was the demolished loop; measured dead outside fixtures); `src/intake/lane.ts` **KEEP** (measured:
`main.ts` import feeds the index, which survives whole).

**R-2f (Muninn fixtures, ruled per item; receipts: fixture titles measured 2026-11-26 at HEAD):**

| Fixture | Ruling | Seam / argument |
|---|---|---|
| M-f01–M-f23 (store/chunk/embed/intake/settings/UI arc, incl. M-f11 tagVocabulary, M-f18 semantic-query non-persistence, M-f19 FTS5 idempotence) | KEEP | Index survives whole (D-2 immunity, criterion 3): seams store/chunker/llm/ui/settings unchanged |
| M-f04, M-f24 (frozen API surface / Plugin-1 public contract) | SALVAGE — GATED | Narrowed-door seam: the frozen-surface guard re-earned against the narrowed contract — gated on Muninn's narrowed-contract act (T15 precedent) |
| M-f25 Plugin 2 harness skeleton | DEMOLISH | Piggyback across the plugin boundary; same dead island as the `harness/` row |
| M-f26 Skill #1 (tag assignment) E2E | DEMOLISH | D-8 (recipes do not survive) + piggyback |
| M-f27, M-f28 listNotes (sixth door, browse) | DEMOLISH | Path-answer legs, Muninn side — ratified per R-2 authority chain (D-2+D-16) |
| M-f29 scan-lane truthful total (store-count door) | PENDING | Door-lane leg: ruling gated on Muninn's narrowed-contract act |
| M-f30 co-occurring lane selectors refused (ADR-47) | PENDING | Door-lane discipline contract: gated, same act |
| M-f31 ranking honesty behind the door | SALVAGE — GATED | ADR-37's surviving label law re-earned at the narrowed door; gated on the contract act |
| M-f32, M-f33 epoch legs / whole-note anchor + epoch stamp | PENDING | Memory-loop door mechanics: gated on the contract act; freshness-flag doctrine (cache events) is their candidate replacement, not yet ruled |

**R-3 (chain discipline):** as D-19. Consequence of the tables above, stated so the chains are
computable at the baseline: Huginn chain retains KEEP/SALVAGE rows and re-earns REBUILD rows at named
seams; DEMOLISH rows (H-f13, f17, f19, f23, f24, f26, f32, f34 plus split halves) leave the chain with
their receipts; Muninn chain retains M-f01–M-f23, retires M-f25–M-f28 (receipts: D-8, R-2 authority
chain), and M-f29–M-f33 resolve at or after Muninn's narrowed-contract act — the chain is not final for
Muninn until that act, which is itself gated per T15.

**Conform 2026-11-27 (landing + amendment, not a ruling):** the narrowed-contract act's
draft text landed at `docs/decisions/adr-01.md` and was amended the same day — **Draft,
awaiting Dan's ruling act**; details ride there. No ruling implied; implementation stays
gated on the act itself (T15 lane).

**Ruling 2026-11-27 (step-6 leg-0 act, Dan, verbatim: "ratified."):** ADR 01 accepted AS
PROPOSED — ruling record is `docs/decisions/adr-01.md` (reborn apparatus, this root); the
field ceremony landed as proposed. R-2's GATED rows (M-f04/f24, M-f29–M-f31 side) resolve
per the ADR's resolutions table; implementation remains gated per-leg, T15 order
(door narrow → mirror → op in the loop), red-first at the named seams.

**Act 2026-11-27 (step-7 sequencing + observability face, Dan, verbatim):** "You're not going
to like this, but the smoke is going to wait. I want the full shape of the plugin before doing
a manual smoke with proper observables. One thing you might consider is having a verbose
logging mode in the UI. That would assist with testing." Followed same-day by: "You do not
have to code the full shape. I will explain your part." Recorded effects: step 7's merged
smoke WAITS — a later act runs it (release line unchanged, still empty); the full plugin shape
(step-6 remainder) lands before any smoke; the UI verbose-logging mode is a **proposal seed**
— its shape is the executor's to propose at measured seams, canon awaits Dan's ruling; and
implementation acts await Dan's explanation of the executor's part (no code act implied).

**Act 2026-11-27 (T15 lane delegated to Inkling, Dan, verbatim:** "So prepare the narrowed door
code legs for Inkling and leave task instructions as you have noted. Then we'll look at the next
contract and you can report on that."**)** Recorded effects: Coder authored the pinned instruction
packets — P-M1 (`api.ts` path-lane excision; mode union loses `'path'`; path-only queries refuse
dark-safe; `folder`/`filename` survive as narrowing modifiers, so ADR-45/ADR-47 laws re-earn
unchanged — f22/f24 re-earn rows with red-first pinned at the code-edit seam, every other chain
fixture expected green unmodified) and P-H1 (mirror conform, `src/muninn-api.ts` ONLY, gated AFTER
P-M1 lands AND passes Coder review per T15) — left as staging carriers `docs/AGENTS/Inkling Tasks.md`
in both roots (agent family, untracked; mine-then-delete after leg review). The packets carry the
authority boundary: Inkling edits pinned exact strings ONLY, stops on any pin failure, never
commits/pushes/releases. Execution of the packets awaits Dan's word to run Inkling.

**Act 2026-11-27 (verbose-logging seed worked by the executor, Dan, verbatim:** "Actually, I'd
like you to work on the verbose-logging seed. You should be able to see what checkpoints and where
logging would need to take place to diagnose the lanes."**)** Effects: the checkpoint map was
authored at measured seams — staging carrier `docs/AGENTS/Verbose Logging Mode -- Proposal.md`
(agent family, untracked, mine-then-delete on ruling) — lanes L1–L8 with anchors, the honesty law
(observational, dark-safe tap, never model-fed, never fakes R2 efficacy), and one load-bearing
measured gap carried unfaked: **G1** — ADR 01's accepted band text promises a null-channel-with-
reason, but the frozen TS door returns bare `null` and the reason lands only in devtools
(`api.ts:126` `fail()`); the UI trace cannot cross the door without a ruling (door-diagnostics
face / frozen-shape version event / scope-down). Naming, defaults, the crossing decision and
fixture numbering all stay Dan's.

**Clarification act 2026-11-27 (Dan, verbatim, two-part):** "verbose-logging means that once
it's fully developed, flipping a switch in the settings to turn on verbose logging will report
all those points to the console log." — and: "The point of the verbose log is that if there is
something wrong and we don't know where, copying the log will give us the data of the places to
search. We also have to be careful that having verbose logging doesn't flood the console and
swamp the main process. It just logs checkpoints, as you were noting." Recorded conformations:
sink = the devtools console stream (the executor's earlier UI-rendering sink was a misread,
conformed same day — one settings switch per root, no cross-plugin settings read, chat-view
notices law unchanged); the log is a fault-LOCALIZER (self-locating lines: round/lane/seam keys
mapping to the checkpoint map's file:line anchors; last well-formed line + anomaly = bisect point);
hard bounding law — emissions O(turnOpBound × seams) never per-chunk/per-token/per-candidate,
zero string work off-state, taps at seam ENDS never inside the chunk decoder, no vault-body dumps
(bytes + bounded preview only), throwing tap never breaks a lane.

**Act 2026-11-27 (proposal approved — canon; Dan, verbatim:** "The proposal is approved. Please
turn it into a working design, do the design work and contract and make the packets for Inkling to
build."**)** Effects: `docs/decisions/adr-02.md` accepted (the verbose lane trace law — one
`traceVerbosity: boolean` switch per root default off, per-plugin console sink with `[Muninn
lanes]`/`[Huginn lanes]` log families beside the law-bearing warns, discrete-points ban, O(turn ×
checkpoint) bound, localizer keys per line, preview N=120, NO door crossing — the G1 residue
resolves as scope-down: refusal reasons stay lawful `fail()` warns, model-facing answer stays
generic); design conformations executor's choice, disclosed at acceptance. Checkpoint inventory
per ADR §2; per-checkpoint pins in the Inkling Tasks carrier packets **P-M2** (Muninn: settings
field + SettingTab row + `api.ts` factory defaulted param + answered-side lines at
`searchSemantic` :230 and `listNotes` both-lane returns) and **P-H2** (Huginn: settings field +
`src/trace.ts` helper + option threading + tap lines in `turn.ts` anatomy/transport and `client.ts`
one-shot). Chain adjudication pinned: both chains GREEN, ZERO fixture edits (first-green
justification written in the ADR per law). Ordering law kept: P-M2's `listNotes` set-lane anchor
sits under P-M1's blast radius — if P-M1 lands first, P-M2 rebases; execution still awaits Dan's
word to run Inkling. Machine-half fixture rows remain owed (chain edit, Dan's word).


**Correction act 2026-11-27 (Dan, verbatim:** "Console stream is not shared between the plugins.
But if they both sink to the developer's console each will be visible under that plugin's log.
The bounding should at least prevent it from being a stream was my concern. We don't want a
stream of 'no input yet' or 'waiting' for example. It has to be discrete points."**)** Conformations:
per-plugin log grouping — each block reads STANDALONE, cross-plugin pairing joins only on discrete
` t=<epoch>` call/answer-boundary stamps + the query/path keys already in both lines (the
executor's earlier "one interleaved stream" assumption is retired); and the no-stream law —
progress/waiting/heartbeat lines BANNED at all tiers, waiting lanes silent until their boundary
event fires, a checkpoint whose only information is "not yet" does not exist.

## 12. Baselines landed (step-4 execution, 2026-11-26 — measured receipts)

Huginn (HEAD `12a64e5` at tasking; receipts measured after execution):

- Files deleted (6): `src/harness/harness.ts`, `src/harness/gather.ts`, `src/harness/ground-truth.ts`,
  `src/chat/dispatch.ts`, `src/ops/envelope.ts`, `src/ops/loop.ts` — each carries its §11 R-1f ruling.
- Fixtures deleted (28): `H-f01 f03 f04 f06 f07 f08 f11 f13 f17 f19 f21–f26 f27 f28 f29 f30 f31–f36 f37 f38` —
  each exit carries its §11 ruling as its receipt (`f29` measured a harness/ground-truth seam — the §11
  KEEP note for it is corrected by this measurement: it exits like `H-f30`, gather seam).
- Chain survivors (13): `H-f02 f05 f09 f10 f12 f14 f15 f16 f18 f20 f39 f40 f41` — `package.json:11`
  rebuilt to them; identity numbers kept, gaps receipted above (D-19).
- Typecheck: `tsc --noEmit` exit 0. Fixtures: `npm run fixtures` exit 0, 13 `VERDICT: GREEN`, zero FAIL
  (`/tmp/opencode/huginn-chain.log` measured).
- Surgical conform edits at relocated seams (survivors only): gate vocabulary
  (`ApprovalGate`/`ApprovalRequest`/`ApprovalResult`) anchored into `src/harness/approval-gate.ts`
  (`§`-conform comment names the demolished origin); `VaultReader` anchored into
  `src/harness/obsidian-vault.ts`; `approval-modal.ts` §3 `contextUsed` display excised (D-16 retires
  that mechanism); `chat-view.ts` op-loop driver excised, plain-chat path re-lands on
  `ChatController.sendMessage`; `kinds.ts` corrections half excised (D-12); `settings.ts` correction
  budgets excised from interface/defaults/sanitize; `main.ts` run-skill/harness/warmup/op-loop legs
  excised (door discovery + `muninn-api` mirror wiring left intact); `chat.ts` comment conformed;
  `f12.ts` S3 corrections-wrapper scene retired (store legs intact).
- Orphan sweep (measured): `grep -rn 'harness/harness|harness/gather|harness/ground-truth|ops/loop|ops/envelope|chat/dispatch|CorrectionsMemory|CorrectionRecord' src` →
  zero live references; two comment hits, both conformed.
- Pre-existing dirt, not this pass: `main.js` shows `M` (mtime 2026-11-26 09:34, rebuilt bundle; the
  release ritual owns `main.js` — Dan's act decides whether it rides the baseline commit or is left
  to the release pass).

Muninn (HEAD `12a64e5`-era chain at tasking):

- Files deleted (16, measured via `git status`): harness island `src/harness/{apply,diff,gather,harness,validator}.ts` (R-2),
  `src/recipes/{loader,node-source,obsidian-source,parser,renderer,types}.ts` + `src/recipes/tag-assignment.md` (D-8),
  fixtures `M-f25 M-f26 M-f27 M-f28` (D-19 chain act).
- Chain survivors (28→29 corrected 2026-11-26): `M-f01–M-f24 + M-f29–M-f33` at `package.json:11`
  (29 entries, measured `git ls-files src/fixtures | wc -l` = 29; re-measured 2026-11-26: `npm run
  fixtures` exit 0, `grep -c 'VERDICT: GREEN'` = 29); `tsc --noEmit` exit 0;
- Untouched, intact at baseline per the gated rows: `src/api.ts`, `src/intake/lane.ts`, `M-f29–M-f33`,
  `Huginn src/muninn-api.ts` mirror (conform awaits Muninn's narrowed-contract act — T15 gating).
- Pre-existing dirt: `main.js` `M` (same artifact condition as Huginn's); three untracked docs
  (`docs/Docs Friction.md`, `docs/T58 Architect Dossier.md`, `docs/T58 Implementation Design (draft - not canon).md`)
  predate this pass.

## 13. History surgery receipts (step 5 — executed 2026-11-26 on Dan's act: "Your proposal is fine. I'm
tidying a fresh start, not hiding anything"; orphan reset approved, repo delete/recreate not used)

Measured receipts, both repos, 2026-11-26:

- **Tag/release lineage retired at the remote.** Huginn: 22 remote tags/22 releases (delete list driven by
  `gh release list`), all deleted with `gh release delete --cleanup-tag --yes`; remote tags and releases
  now **0** (measured: `git ls-remote 'refs/tags/*'` = 0, `gh release list` = 0). Muninn: 16 remote
  tags/16 releases deleted the same way; remote tags/releases now **0** (the local `0.2.0-test.6` had
  never been pushed). Assets died with their releases.
- **Local release tags deleted:** Huginn 22, Muninn 17 (`git tag -d`; `git tag -l | wc -l` = 0 both).
- **Orphan birth commits (parentless):** Huginn `c000770` — 70 paths (`git ls-tree -r` count): 49 src
  (baseline code + 13 fixtures), 6 docs (own index + 5 pointer stubs), 15 root. Muninn first built
  `c76f35a` — 113 paths: 70 docs (6 new-canon docs + 64 `docs/research/` receipts incl. `raw/` 22 MB),
  43 src+root (door and baseline code intact, `main.js` carried at the **baseline blob**, disk stays
  dirty — asset territory untouched). **Self-reference note:** §13 lands *into* the Muninn birth commit
  by `git commit --amend`, and every amend chases the orphan sha — the current birth commit is whatever
  `git ls-remote`/`git log` names today; the amend passes re-lease against the remote's current head.
  `git log | wc -l` = 1 in both: single-commit graph locally and on GitHub.
- **Force-pushes with lease** (push transport https + gh credential helper, ssh untouched): Huginn
  lease-pinned `c139cee` → `c000770`; Muninn lease-pinned `f3961b4` → the birth commit (successive
  lease-pinned landings: `c76f35a`, then the §13 amend push; the final landing is the current remote
  `refs/heads/main`, measured). Remote state after: one ref each (`HEAD`/`refs/heads/main` at the
  birth commit), zero tags (measured `ls-remote`).
- **Local rollback insurance:** old chains kept on branch `pre-restart-record` (Huginn → `c139cee`,
  Muninn → `f3961b4`) — dies when the step-7 merged smoke passes; never pushed, never tagged.
- **Notes:** `refs/notes/ai-attribution` exists locally in both roots; never existed on either remote
  (measured `ls-remote` — no `refs/notes` lines). Left local, untouched.
- **Post-surgery code state unchanged by the act:** typecheck exit 0 in both (measured); fixture-chain
  greens stand at H 13 / M 29 (disk bytes untouched by the staging).
- **Canon shipped in the birth commits:** new README/CHANGELOG both roots; Muninn `docs/Design Report.md`,
  `docs/Restart Ledger.md`, fresh `docs/decisions/index.md` + `docs/Tracked Issues.md` + fresh
  `docs/Combined Testing Schedule.md`; carried with dated conform notes: `SECURITY.md`,
  `CONTRIBUTING.md`, `docs/Release Ritual -- Walkthrough.md` (Muninn) and Huginn's release pointer stub.
  Huginn docs canon: 5 pointer stubs + own fresh decisions index. Old docs set deleted from canon:
  59 paths (Muninn) + 44 paths (Huginn) — their record is this ledger and the pre-surgery history
  (reachable locally via `pre-restart-record` until it dies).
- **Accepted residue (Dan's ruling, verbatim above):** GitHub may serve old SHAs from caches — accepted:
  tidying a fresh start, not hiding.
- **Gates after the surgery:** unchanged — the narrowed-door-contract act (T15 lane) still leads any
  `api.ts` door edit and the Huginn mirror; rebuild legs await their per-leg acts (Design Report §8/§10);
  no version/tag/release in the new lineage until the merged smoke (step 7).

### Amendment 2026-11-28 — T15 delegation lane lands (Coder sweep, both roots; measured receipts)

- **Dan's 2026-11-28 re-ruling of the delegation flow (verbatim):** "The sessions should be a complete
  sweep by Coder, a complete sweep by Inkling, a complete sweep by Coder… to maintain a working flow."
  and "we want to maximise the work that Inkling can get done quickly, so don't put unnecessary gates in
  the way. If you prepare multiple legs from different parts of the project, it can sweep through and be
  ready for you again quickly." Law carrier: central `~/Projects/AGENTS.md` Delegation/sweep section —
  whole sweeps, gates only at sweep boundaries, multiple legs per carrier, only data dependencies order
  pins. Same-day central-home act: the per-repo `AGENTS.md` pair and the per-root memory pair retired;
  one law file at `~/Projects/AGENTS.md`, one lessons shelf at `~/Projects/docs/AGENTS/memory.md`
  (forward-reusable-knowledge test).
- **Landing (Coder finished the unfinished packets, then committed — Dan's word: "Review the work that
  Inkling was supposed to do … finish it. Then you can land that work and commit it").** Muninn local
  `git log -1` `1276a85` (child of birth `f8c6aa4`): P-M1′ adr-01 narrowed-door conform (f30 R8 row
  earned the honest RED — `[F30] VERDICT: RED — 1 failure(s)`, npm exit 1 at the committed door — then
  green) + P-M2′ adr-02 verbose lane trace face (never run by Inkling, applied by Coder against
  re-measured post-P-M1′ anchors, all unique). Huginn local `git log -1` `8cb9aae` (child of birth
  `d0000ad`): P-H1 mirror conform + P-H2 trace face; the defective E7d pin (dropped `continue;`, two
  TS2454 at `turn.ts:178,33`/`:196,21`) closed at the landing keeping the committed tolerance
  (`skipped++;` + `continue;`). Verdicts measured at the landings: Muninn `typecheck` exit 0 AND
  `fixtures` 29 × GREEN exit 0; Huginn `typecheck` exit 0 AND 18 × GREEN exit 0, zero fixture edits
  either side; chains unchanged at `package.json:11`; binding order honored (door commit precedes
  mirror commit in one sweep).
- **Remote unchanged, measured:** `git ls-remote` HEAD — Muninn `f8c6aa4…`, Huginn `d0000ad…`: the
  landings are local; push awaits its own word.
- **Carriers mined (receipts = these lines + the commit messages) and DELETED:** `docs/AGENTS/Inkling
  Tasks 2026-11-28T1419Z.md` (Muninn root), `docs/AGENTS/Inkling Tasks 2026-11-28T1421Z.md` (Huginn
  root), and the graduated `docs/AGENTS/Verbose Logging Mode -- Proposal.md` (canon: adr-02).
- **Gates after the landing:** T15 lane's door-narrow + mirror + trace legs CLOSED by this amendment;
  remaining gates unchanged — rebuild legs await their per-leg acts (Design Report §8/§10), release line
  empty until step 7's merged smoke.

## 14. Amendment 2026-11-28 (design pass — freshness ruling act + external-reading carve-out; Coders sweep 3)

- **Freshness ruling acts (Dan, verbatim, over the re-presented FULL option set {A answer-time
  compare, B edit-time marks, C status quo — lane scan determines staleness for repair only, D
  hybrid scan-timestamp}:** "So freshness is approved." then "So we can indeed go with A." The
  presentation-law face (a ruling record names the set actually presented; the original table
  omitted C) is recorded in the central memory shelf and re-priced in the Shape Map before the
  word — the ruling's scope covers {A,B,C,D} as priced there. Law: `docs/decisions/adr-03.md`
  (Status Accepted 2026-11-28) — determination at ANSWER time, `Hit.stale: boolean | null`
  rides the door (a contract conform in frozen adr-01 territory), size+mtime only (over-flag
  permitted, under-flag not), the committed lane repair path (`lane.ts:481-483`) untouched.
- **External-reading carve-out ruling acts (Dan, verbatim, at the S1 board):** "a) should there be
  a web search tool? YES.  b) does it have to immediately work? NO. This is carving out the shape
  of the whole plug in and doing what we can." — "c) what can it use? Well, it should be able to be
  enabled or disabled from the UI, and it might be allowed to use the Obsidian webkit browser at
  first, and later we could add SEARXNG, which I have, or Tavily." — "d) one of the reasons why
  it's web__ is because there could be a tool calling Tavily's web crawl at some point. BUT WE
  DON'T HAVE TO IMPLEMENT ALL THAT YET. We're carving out the shape, so that we have a whole
  plugin to test and that should give us good info when it comes to implementing more advanced
  features later." Plus the added requirement (Dan, verbatim): "reading web objects should be
  protected from injection." The executor's gate-downgrade anchor (D-13's detector, `gate.ts:115`,
  refers to MANIFEST name-class once the family lands) was measured and surfaced at the board
  before the word; Dan's word acknowledged it ("Good you caught the Gate downgrade point").
  Law: Huginn root `docs/decisions/adr-02.md` (Status Accepted 2026-11-28).
- **Gates after this amendment:** S1 (web family: manifest leg, client/gate re-anchor leg,
  settings knob leg) and S2 (freshness: door helper + taps, mirror conform, render + label
  clause) are OPEN with law; implementation awaits per-leg acts — no pins authored against
  undecided faces (M-f32/M-f33 disposition, the `[STALE]` wording's final form at the model
  surface, the crawl verb's shape). Release line still empty; step 7's merged smoke still held.

## 15. Amendment 2026-11-28 (delegated sweep 4 lands — freshness door + web carve-out code; measured receipts)

- **Dan's act (verbatim, 2026-11-28):** "OK, there have been problems with your (Coder's) work that
  tasked Inkling, and now there is a problem with how Inkling performed the work. Do you think tighter
  tasking with less room for discretion will help? Don't decrease it to none, or we'll lose efficiency.
  But at least tell Inkling why that repin was unacceptable and give it the same chance to improve that
  I gave you. Can you please fix Inkling's work and when you do the next tasking explain the extra work
  it caused. After you're through fixing, reviewing and landing the work, please signal you're ready
  for tasking." — authorizes the fix + landing batch; commit words ride this act.
- **Landing (measured):** carriers `Inkling Tasks 2026-11-28T1806Z` both roots — Muninn P-M3a..f (adr-03
  site A: `Hit.stale` member, `fileMeta` factory option, `withStale` size+mtime helper, three answer taps,
  `main.ts` Obsidian-stats wiring, F1-F3 rows) and Huginn P-H4a..c + P-H5a..g (mirror conform, `[STALE]`
  render + label shift, web surface union, `web__search`/`web__readUrl` verbs, `webEnabled` knob +
  sanitize + toggle row, honest executors (`requestUrl` feature-detected cast — the carrier's named
  allowance), `webClassFromManifest` default referent at `turn.ts`, V6c rode H-f45). Inkling never
  committed; pins applied against tree state anchored at `c2cee16`/`8cb9aae` (HEAD docs-moves above
  verified src-clean).
- **Inkling's off-pin repin adjudicated at the landing:** Muninn `f22/f23/f24` `fakeHit` literals gained
  `stale: null` — NOT a carrier pin; necessity measured (the required `Hit.stale` member breaks the mock
  literals under `typecheck`; the carrier authored no conform pins), adjudicated lawful necessity,
  recorded in the commit message. Why refused as free discretion: authority edits ONLY pinned strings;
  an off-law edit is a claim until Coder re-measures, and cost Coder a whole unplanned detective pass.
  Feedback law for the NEXT carrier (Inkling's improvement chance, Dan's act): discretion ships as
  NAMED allowances (typing casts, indentation re-measure — the P-M3c/P-M3d/P-H5e pattern), never as
  unnamed reach; every Inkling edit gets a report row naming file + why; a needed conform outside the
  pins is REPORTED (`conform-needed: <file>:<reason>`), the conform pin then authored by Coder or
  explicitly allowed in-sweep. Law line rides the central memory shelf (dated, executor's own).
- **Defects found at review, fixed at the landing (measured):** M-f30 F1 pin bug — carrier authored an
  alternating exact/drift live wiring (`walked % 2`) against an all-true expectation; measured
  `[true,false,true,true,false,true,false]`, F1 can never green as authored — F1 wiring re-authored
  all-drift (the row's named meaning, "drift rides", holds by construction). H-f42 V4/V6/V8 and H-f43
  V1/V6 reds (V4 ungated name-list lacks the `web__` pair; V6 honest-label verbatim pinned the OLD
  sentence; V8 surface partition fits `'web'` nowhere; f43 `wellFormedArgs` sample has no `url` slot,
  V1 detail names `web__readUrl`) — carriers' Boundary claims refuted by measurement; re-anchor rows
  authored at the landing with their justifications (fixture comments name the dated re-anchor).
- **Verdicts measured at the landing:** Muninn `typecheck` exit 0 AND `npm run fixtures` 29 × GREEN exit
  0; Huginn `typecheck` exit 0 AND 18 × GREEN exit 0; chain strings unchanged at `package.json:11` both
  roots; binding order honored (Muninn door commit precedes Huginn mirror commit). `lane.ts` untouched;
  `main.js`, `opencode.jsonc` never staged.
- **Remote unchanged, measured:** `git ls-remote` HEAD — Muninn `b4ac80b…`, Huginn `c52ea7f…` (the docs
  pair pushed earlier under Dan's word); this landing is local, push awaits its own word.
- **Carriers mined (receipts = this line + the commit messages) and DELETED:** both
  `docs/AGENTS/Inkling Tasks 2026-11-28T1806Z.md`.
- **Gates after this amendment:** S1 (web family) and S2 (freshness) code legs CLOSED by the landing;
  unchanged gates: rebuild legs await per-leg acts (Design Report §8/§10); M-f32/M-f33 epoch disposition
  awaits its word; `listNotes` `NotesRow` flag face stays OPEN (adr-03 §4); release line still empty,
  step 7's merged smoke still held. Ready for the next tasking batch (opens with the Inkling feedback
  block, this amendment's face).

## 16. Amendment 2026-11-29 (design acts — S3 opened + S5 ruled; Coder sweep 5 opens)

- **D-20 (tool-skip policy, 2026-11-29).** Dan's ruling act, verbatim: "We'll go C." — over the
  FULL priced option set re-presented before the word {A do-nothing/status-quo, B1 nudge-always-once,
  B2 nudge-on-vault-affordance-heuristic, C detect-and-disclose, D tier floor, E hybrids C+B1 / A+C}:
  option C ratified. **C — detect-and-disclose:** the zero-executed-call answer in a tools-offered
  turn rides an honest disclosure notice (existing `outcome.notices` channel, BEFORE the answer —
  modes' auto-decision precedent; `onNotice` cap-notice precedent `turn.ts:378`), constant home
  `TOOL_SKIP_DISCLOSURE` beside `TOOL_DATA_STANCE` in `src/chat/turn.ts`. NO nudge (its predicate is
  D-11's undefined half — unopened territory), NO tier floor (refused on measured evidence: the
  skip case SUPPORTED calls and chose not to — capability ≠ discipline, `prototype-findings.md` §3).
  D-11 rides intact: tool-less answers stay answers. Law: Huginn root `docs/decisions/adr-04.md`
  (Huginn owns chat anatomy); docket row R1 flipped with this dated addendum; wording is the
  executor's draft, disclosed, a separate wording act (adr-03 `[STALE]` precedent).
- **S3 (R5) opened** by Dan's 2026-11-29 act "Work on S3": node-safe logic home `src/harness/core-search.ts`
  (body verbatim from `surface.ts:150-173`, structural app face — the obsidian value-import makes
  surface.ts tsx-unloadable, fprobe measured `ERR_MODULE_NOT_FOUND`), `surface.ts` delegates, H-f47
  guard with the mandated written first-green justification IN its header (Design §4 first-green law),
  chain extends to 19 entries. Real-Obsidian existence face stays smoke-owed explicitly.
- **Both legs on ONE carrier** (throughput law): `Huginn/docs/AGENTS/Inkling Tasks 2026-11-29T0918Z.md`
  packets P-S3 (S3) + P-S5 (S5, riding f45 — no new fixture, no second chain edit; f45 edited, its
  rows V9a/V9b/V9c: disclosure rides verbatim / call-backed answer gets none / no-executors gets
  none). Boundary at carrier end: Huginn `typecheck` exit 0 + 19 × GREEN (chain `package.json:11`
  gains only `&& tsx src/fixtures/f47.ts`). No data dependency P-S3→P-S5 (disjoint files); pins
  ordered turn.ts-before-f45 inside P-S5 so f45's earned expectation closes in-packet.
- **Docs landings this amendment (measured):** Huginn `adr-04.md` + index row; Muninn docket R1 row
  flipped + this amendment; central Shape Map S3/S5 rows updated. No code pinned by this amendment —
  code lands at the Inkling pass, Coder reviews and commits at the next landing.

## 17. Amendment 2026-11-29 (design acts — the three S2 faces ruled; Coder sweep 5 continues)

- **D-21 (Dan, verbatim: "Face 1, flag it.")** over the priced set {A leave unflagged, B flag, C
  door-only hybrid, D close-with-no-code} — option B, full flag: `NotesRow` gains `stale: boolean
  null`, the `withRowStale` twin of `withStale` (disclosed choice), stamps at both return surfaces
  AFTER slice (disclosed choice). Law `docs/decisions/adr-04.md` (Accepted); closes adr-03 §4's
  stays-open face by the new-ADR-plus-addendum law (addendum in `docs/decisions/index.md`).
  **D-22 (Dan, verbatim: "Face 2 Keep + canonize.")** over the epoch-leg disposition set {A keep,
  B freshness-doctrine replace, C demolish, D keep+canonize, E combinations} — D: M-f32/M-f33 stay
  untouched GREEN, no pin; the epoch contract graduates from the untracked T58 drafts to tracked
  law, `docs/decisions/adr-05.md`; option B refused-by-record (correctness vs disclosure mismatch,
  measured). **D-23 (Dan, verbatim: "Face 3 current form ratified.")** — the `[STALE]` marker +
  label clause at `surface.ts:212/216` are FINAL; no wording act owed; zero edits.
- **Carriers prepared (throughput law):** NEW Muninn-root carrier `docs/AGENTS/Inkling
Tasks 2026-11-29T1027Z.md` — packet P-N1 (door: api.ts shape+helper+two stamps, f24 mock
  conform ×2, f30 RED-first trio F4–F6). Huginn-root carrier `docs/AGENTS/Inkling Tasks 2026-11-29
  T0918Z.md` gains packet **P-S6** (mirror `ListNotesRow.stale` only, measured zero fixture mocks of
  listNotes rows Huginn-side) — boundary now THREE packets P-S3/P-S5/P-S6, same expectations (typecheck
  exit 0 + 19 × GREEN). Binding order door-commit-before-mirror-commit enforced by Coder at landing.
- **Index repair (measured drift, disposed):** `docs/decisions/index.md` row 02 was unterminated
  (line break before "a chain-edit word", stray tail on row 03) — table conformed, rows 04/05 added.
- **Docs landings this amendment:** Muninn `adr-04.md` + `adr-05.md` + index (repair + two rows +
  adr-03 dated addendum) + docket R10 three-face conform + this amendment; central Shape Map S2
  row. No code committed here — P-N1/P-S6 code lands at the Inkling pass, next Coder sweep reviews
  and commits (door first).

## 18. Amendment 2026-11-29 (S6/S7 research pass landed; S8 priced — Coder sweep 5 continues)

- **Dan opened S6/S7/S8 ("Work on S6, S7, S8")** — S6/S7 are measurement debt: CPU-only benches
  run IN this sweep against committed code, receipts tracked at `docs/research/`:
  `ann-cost-findings.md` (curve 17 ms @1k → ~140 ms @10k → PLATEAU @20k, cap-bounds-by-construction;
  seed/memory/cap-bite-disclosure are the growth faces; `nomic-embed-text` warm embed 15 ms;
  `/api/embed` shape `embeddings[[…]]`) and `streaming-and-platform-findings.md`
  (`stream:true` → 167 monotonic NDJSON deltas, incremental `message.content` usable; GPU-timings
  face = CUDA-contention FAILURE receipt, per-request `num_gpu:0` CPU route, foreign processes
  routed around never touched; R6 closed to the official/community typings split, mobile-runtime
  remainder honestly unmeasurable here).
- **Research-law note (executor):** the R3 row's old wording ("cost beyond ~10k") measured NARROWER
  than it read — the query cost is bounded BY CONSTRUCTION by the 10 000 cap; the row's real
  remainder is the cap-BITE DISCLOSURE face + memory. Findings precede design; disposition (keep +
  disclosure proposal) is Dan's word owed.
- **S8 (door expansion, OQ-G) PRICED, NO PINS (gate law: no pins without design word):** options
  {A frozen door stays (status quo), B named-consumer expansion, C `listNotes` grows selector
  vocabulary, D new verb family `related`/`anchors` riding existing machinery, E retire-the-door
  hybrid}. Every NAMED consumer found so far is served by the frozen set; proposal = ratify A,
  expansion later on demand only, per the consumer-not-named refusal.
- **Docs landings this amendment:** research pair + scripts pair (tracked receipts) + README gap
  conform + docket R3/R6/R7 conforms + this amendment; central Shape Map S6/S7/S8 rows. No code
  pinned (research benches are receipt scripts, not chain, not fixtures).

## 19. Amendment 2026-11-29 (S8 ratified — the frozen door becomes standing law; Coder sweep 5)

- **Dan's act (verbatim: "A is ratified.")** over the S8 priced set {A frozen stays, B named-consumer
  expansion, C selector vocabulary, D related/anchor-neighbours, E internal-only, F retire-the-door}
  — recorded as **ADR 06 Accepted**: the frozen door contract (adr-01) is standing law; expansion
  only as a NEW contract act against a NAMED consumer (consumer-not-named refusal binding); F
  refused outright; B/C/E kept as PROCEDURES in the record, not taken. Reading of record: the act
  matches the S8 ratification-proposal wording; S6's cap-bite DISCLOSURE set stays owed.
- **No code:** the frozen door IS the committed state — ratification closes the question, changes
  nothing. Docket R4 flipped CLOSED (no reopening — future need = new contract act). Index row 06.
- **Docs landings this amendment:** `adr-06.md` + index + docket R4 flip + this amendment; central
  Shape Map S8 row + update log. Muninn docs commit stands at this amendment.

## 20. Amendment 2026-11-29 (ADR 06 READING CORRECTED — frozen NOW, face stays OPEN)

- **Dan's amendment act (verbatim): "Hold on, you missols that choice. I meant the door stays
  frozen for now, with no consumer. Not that the question is closed forever."** — the acceptance
  of option A stands (frozen while no consumer is named); the executor's CLOSURE claim in §19/ADR
  06 was a misreading, superseded the same day. Corrected per canon law: ADR 06 never edited —
  **dated addendum** there (closure clause marked SUPERSEDED); index row amended; **docket R4
  re-flipped OPEN-BY-RULING** (was wrongly recorded CLOSED — the open-by-ruling, not oversight,
  shape is what the amendment restores); Shape Map S8 row conformed. Unaffected by the amendment:
  the frozen-contract law itself, and F's refusal (rides the standing second-source law, not the
  closure claim). The consumer-not-named refusal now reads correctly as governing PROPOSALS.
- **Docs landings this amendment:** adr-06 addendum + index 06 row + docket R4 + this amendment
  (one Muninn docs commit); no code, no carriers.

## 21. Amendment 2026-11-29 (S6 disclosure RULED — option B; Coder sweep 5)

- **Dan's act (verbatim, numbered reply "1. B")** over the S6 disclosure priced set {A status
  quo silent, B tie-channel disclosure, C cap raise (refused at the pricing on the measured
  plateau), D trace-only} (the set as priced in §18) — recorded as **ADR 07 Accepted**: the
  ranking lane answers carry `capBite: boolean` on `SemanticSearchResult` — true exactly when
  the cap select came back full (rows past the deterministic window never scored; the mark is
  of a POSSIBLE bite, honest per adr-37's "a ranking discloses" doctrine). NOT an adr-06
  expansion (six methods intact — honesty on an existing answer, no capability added). A refused
  by the choice; D refused-by-record (disclosure rides the answer, not the trace).
- **Procedure (binding order):** Muninn door leg FIRST — api.ts field+stamp+propagate, **M-f34
  RED-first** at the new seam (10 001-row fake store answers `capBite: true`; below-cap answers
  false), chain 29→30, conform f22/f24 literals; THEN the Huginn mirror interface conform
  (`src/muninn-api.ts`, no H chain edit — no H fixture builds a `SemanticSearchResult` literal,
  grep measured). Packet P-S6 (Muninn carrier) / P-S7 (Huginn carrier) authored against measured
  HEAD `c0a80d6` / `ee747fb`.
- **Sweep-boundary dispositions (Dan's numbered replies, conversational — recorded here so the
  list survives):** item 2 `TOOL_SKIP_DISCLOSURE` wording act — asked to EXPLAIN, no ruling;
  item 3 rebuild legs — asked to EXPLAIN, no per-leg act yet; item 4 **push acts deferred to the
  END of the pass with a reminder owed** (Dan's act, verbatim: "we will at end of your pass,
  remind me."); item 5 asked what holds the step-7 gate — answered from the record; item 6
  S4·R2 empirical smoke-task leg — asked to EXPLAIN, no ruling.
- **Docs landings this amendment:** `adr-07.md` + index row 07 + docket R3 flip (disclosure face
  RULED; seed/memory remainders stay open-by-ruling) + this amendment (one Muninn docs commit);
  central Shape Map S6 row conformed. Carriers appended (untracked staging). No code by the Coder.

## 22. Amendment 2026-11-29 (delegated sweep 5 lands — P-N1/P-S6 door + P-S3/P-S5 loop + mirror conforms; Coder review + landing)

- **The whole delegated pass landed in binding order (door commit first, paired per repo):** Muninn
  door commit `115ee3c` (P-N1 freshness-flag door leg + P-S6 capBite door leg: api.ts field+stamp+
  propagate, M-f34 RED-first quartet, conform f22/f24, chain 29→30) BEFORE Huginn commit `afc7353`
  (P-S6/P-S7 mirror interface conforms + P-S3 R5 verify home/delegate/H-f47 + P-S5 disclosure
  constant/guard/V9 rows, chain 18→19). Both carriers mined+deleted after the landing (untracked
  staging, law): `Muninn/docs/AGENTS/Inkling Tasks 2026-11-29T1027Z.md`, `Huginn/docs/AGENTS/Inkling
  Tasks 2026-11-29T0918Z.md` — both carried appended Inkling sweep-end reports (report law: every
  carrier Boundary now states the APPEND instruction, central memory shelf dated 2026-11-29).
- **Verdicts measured at the landing trees (Coder, not Inkling claims):** Muninn typecheck exit 0 AND
  `npm run fixtures` 30 × GREEN exit 0, chain M-f01–M-f24 + M-f29–M-f34 at `package.json:11`; Huginn
  typecheck exit 0 AND 19 × GREEN exit 0, chain + H-f47. RED-first receipts, honest-red scratch of the
  COMMITTED tree at HEAD + the new fixtures: `[F30] RED — 3 failure(s)` exit 1 (F4/F5/F6 FAIL, runtime
  verdict lines) and `[F34] RED — 4 failure(s)` exit 1 (R1–R4 FAIL; R4 shows the k=20 window rode, the
  mark absent) — real reds, not type-level; both turned GREEN at the pins. H-f47 is a guard (first-green,
  header carries the written justification: R5 is an existence/shape proof, the committed seam is already
  shape-tolerant and honest — nothing to red against); the REAL-Obsidian existence face stays smoke-owed
  (schedule H10 authored at this amendment).
- **Conform adjudications (off-pin edits adjudicated, not silently accepted):** three `stale: null`
  row-literal stamps in `api.ts` (report rows, necessity measured: contextual `NotesRow` positions —
  `listNoteRows(…): NotesRow[]` return literal, `const notes: NotesRow[]` push, rows-map from
  `listNoteRows`) required by the widened interface; f22/f24 mock-literal conforms were PINNED
  (conform-closure law honored); f45's V9 double-angle correction row adjudicated — tree now carries
  the pinned spelling verbatim. **One deviation found by Coder, not by the report:** `core-search.ts`
  two header comment rules 80-char vs the pin's 77 (pin promised EXACTLY-this-content) — adjudicated
  cosmetic, re-inked to the pin at the landing, file now byte-exact vs pinned block (re-diffed).
- **Docket conforms this amendment:** R1 leg-landed (P-S5 at `afc7353`, H-f45 V9 green; wording act
  still open-by-ruling), R3 disclosure-face LANDED (door at `115ee3c`, M-f34 red→green receipts), R5
  flipped to RUNTIME-VERIFIED (H-f47 W1–W3 under tsx; stays verified-not-ruled, real-Obsidian face
  smoke-owed), R10 ① legs landed (door `115ee3c` + mirror conform `afc7353`).
- **Schedule:** H6 dated conform (row-side flag machine halves M-f24 P11 / M-f30 F4–F6 landed; chat
  rendering of the ROW flag stays a separate open face — no observable invented), NEW H9 (tool-skip
  disclosure observables, machine halves H-f45 V9a/b/c) and H10 (real-Obsidian lexical existence,
  machine half H-f47) authored.
- **Gates unchanged:** release line empty (no version/tag/CHANGELOG act); rebuild legs + their per-leg
  acts unchanged; M-f32/M-f33 kept green (adr-05); `main.js` never staged both roots; `opencode.jsonc`
  never staged; only :memory: stores touched (no vault face); remote unchanged — push stays a separate
  act at pass end with the reminder owed (§21 item 4).

## 23. Amendment 2026-11-29 (run-3 receipts + sweep-boundary rulings; Coder sweep 5 closes — carrier authored)

- **Run 3 (the ~10⁵ memory face finally MEASURED, requested-run):** 50 k/100 k rows on the committed
  store face, `:memory:`, CPU-only, synthetic 768-dim vectors, no Ollama: seed 352/1508 s, query past
  cap 200/360 ms (hits=20), rss 495/482 MB — exit 0 both. Dated corrections landed in
  `docs/research/ann-cost-findings.md` (plateau claim's domain: grows with store past 2× cap; memory
  face HOLDS at 10⁵; seed superlinear ~25 min CPU @10⁵ before embedder).
- **Boundary rulings (Dan's acts at the sweep boundary, options priced by the executor before the word):**
  capBite H-side PRESENTATION RULED "B — header clause" → Huginn root `docs/decisions/adr-05.md`
  (Accepted): notesLike header rides ONE clause when the door's `capBite` is true, NEVER when false;
  tool-skip WORDING act landed, Dan verbatim "No tools were called, answer produced by model" —
  adr-04 dated addendum, constant-only, mechanism untouched; row-flag SURFACE face RULED "B' —
  two-step": seam measured — NO chat verb consumes the door's `listNotes` (only notesLike HIT rows
  reach the surface, adr-03 `[STALE]` marker), so the listing-VERB face must be ruled FIRST (D-1
  authority fight priced at the next boundary) and rendering rides after — NOTHING authored for it
  this pass. R2/S4 smoke-task leg authored as schedule block H11 (observational).
- **Carrier authored (untracked staging, law):** `Huginn/docs/AGENTS/Inkling Tasks 2026-11-29T2011Z.md`
  — packets P-W1 (wording constant, f45 re-anchor NOT needed: imported identity, adjudicated) + P-S8
  (notesLike answer body moves VERBATIM to node-safe core-search.ts + `CAP_BITE_CLAUSE` + surface
  delegates — P-S3 loadability pattern; H-f48 RED-FIRST: committed tree lacks `notesLikeAnswer` →
  seam-absence red; chain 19→20). APPEND-report instruction stated at the Boundary (report law).
- **Requested-first law (Dan, verbatim 2026-11-29: "in future, any long resource-consuming run should
  be requested")** dated on the central memory shelf; run 3 itself ran on Dan's explicit "1" word.
- **Gates unchanged:** step 7's merged smoke NOT opened (Dan's word "Not yet" — release line stays
  empty, pre-restart-record branch stays alive until the smoke passes); rebuild legs landed (f42–f47,
  chains 30/19 green); open by ruling: listing-verb face awaiting its word, adr-05 clause wording
  (executor's draft), real-Obsidian face (H10), H9 rendering observables at smoke.

## 24. Amendment 2026-11-29 (release-line face — the `versions.json` pre-restart ledgers; disposition RULED; Coder sweep 5 closes)

- **Face (measured, opened on Dan's observation: "versions is holding the stale old repository history"):**
  measurement true — `git log -- versions.json` in each repo returns exactly one hit, the BIRTH commit
  (`c000770` Huginn / `9595584` Muninn); the ledgers carry the PRE-RESTART chains — Huginn `0.1.0-test.1…22`
  (22 rows), Muninn `0.2.0-test.1…17` (17 rows, `grep -c` measured); manifest labels (`0.1.0-test.22` /
  `0.2.0-test.17`) chase the same old numbering; `git ls-remote --tags | wc -l` = `0`, `0` (zero tags,
  zero releases both graphs) — NONE of the 39 rows has a counterpart release in the new graph.
- **Disposition RULED (Dan, verbatim):** "Rewrite at first release act clarifying that it should be a new
  first test release.  Retire the old-world numbers in the ledger." → NO act this pass (release line stays
  empty until step 7's merged smoke — gate law untouched); the disposition rides to the FIRST release act:
  the manifest-version act (ritual step 1) rewrites `versions.json` to the NEW world — the ledger STARTS at
  the new first test release, the 39 pre-restart rows are retired (not carried, not amended); manifest +
  package labels re-anchored in the same act. The old numbers stop being authority.
- **Conform:** dated pointer line added at the `versions.json` face of `docs/Release Ritual -- Walkthrough.md`
  (names this section, restates nothing); Huginn's `docs/Release Ritual -- Pointer.md` already carries the
  retirement direction (conform 2026-11-26) — no new Huginn rows (pointer law), Muninn docs commit only.

## 25. Amendment 2026-11-29 (gate law CORRECTED — the smoke cannot ride an unreleasable artifact; two-tier release line; Coder sweep 5)

- **Dan's word (verbatim):** "We can't do a manual smoke without a testing release. It's not possible.
  You keep gating events on impossibilities, you need to reason these things. If it's a manual smoke,
  it requires a test release to install to test manually. Right?" — the executor answered YES with the
  reasoning chain (below), the two-tier shape was proposed and ruled in ("Land the revision").
- **The circle (measured against the ritual):** manual smoke = human observables at the chat surface
  (schedule H1–H11); the ritual makes the RELEASED asset the thing under test (`docs/Release Ritual
  -- Walkthrough.md:34` "the thing on GitHub is provably the thing I tested"; `:81` BRAT downloads the
  assets); so the FIRST installable artifact of the new graph must EXIST BEFORE any smoke — "no release
  without the merged smoke passing" (Ledger §9 step 7, schedule `:10`, AGENTS.md gate bullet) can never
  fire for that first artifact: a gate written on an impossibility. Pre-restart rode out exactly here:
  every historical version was a TEST release (`-test.N`: 22 Huginn / 17 Muninn ledger rows, worked
  example `0.1.0-test.20`); §24's disposition already names the "new first test release".
- **Corrected law, two tiers:** ① a **test release** (`X.Y.Z-test.N` version + tag + GitHub release +
  assets) is gated by the MACHINE line — `npm run typecheck` exit 0 + fixture chain GREEN + committed/
  pushed tree (the ritual's own discipline; `vo-release` refuses dirty trees / unpushed HEAD) — and is
  OWED TO the smoke: the smoke installs it. ② the **promotion/CHANGELOG/stable line** is gated by
  step 7's merged smoke PASSING ON that test release; smoke FAIL = reportable rows → defect legs →
  next `-test.N` (tags immutable, never force-push — that law stands unchanged). Nothing in the new
  graph now waits on a first artifact that cannot exist.
- **Dated amendments landed at:** AGENTS.md (central) gate bullet — rewritten two-tier, AND a measured
  citation fix: "(Design Report §11)" was off, Design Report runs §1–§10 (`grep '^#'` measured); the
  release-act law's home is the Walkthrough's sequence; `docs/Combined Testing Schedule.md:8–10`
  pairing line; `docs/Release Ritual -- Walkthrough.md` dated conform; this §9 step-7 row. This section
  is the ruling record; every other site is a dated amendment, never a restatement.

## 26. Amendment 2026-11-30 (H1 smoke defect report + Dan's two words — lexical re-anchor, chat copyability; Coder sweep lands UNCOMMITTED)

- **The H1 smoke report (`Muninn/docs/testing report.md`, untracked carrier) carries three defect
  faces, byte-diagnosed against the committed tree:** ① `muninn__notesLike` answered the door-ABSENT
  branch in a vault where Muninn was loaded and ready — `bytes=128` at report lines 16 and 35, exactly
  the committed 128-byte string in `Huginn/src/harness/surface.ts`: the door was captured as a VALUE at
  surface-construction time (`main.ts` `registerView`, before `onLayoutReady`'s `awaitMuninnReady()`
  assigns it). ② `vault__searchVault` answered the dead-seam branch every time — `bytes=118` at report
  lines 10/13/38/45, the committed `search.query`-absent string. ③ `vault__listFolder` missed three
  times (71/64/68 b at :19/:22/:25) — NOT a defect: honest misses on model-guessed paths, already
  reading Obsidian's own folder objects.
- **Dan's two words 2026-11-30 (the rulings this amendment records):** *"post-restart, Huginn should be
  looking to Obsidian search for simple search and list"* (the core-family verbs read Obsidian's OWN
  machinery; the door answers only the semantic family) and *"While you're at it, make the chat text
  copyable so that I can paste it for you rather than paraphrasing."* (report's own request line, :51 —
  ruled as Huginn `docs/decisions/adr-06.md`, Accepted 2026-11-30).
- **R5 IS MEASURED DEAD, not unverified (the finding that re-anchors the verb):** the installed bundle
  `/usr/lib/obsidian/obsidian.asar` (obsidian 1.15.1) NEVER assigns `app.search`; core's own global
  search is a workspace-view LEAF driven by an async DOM queue (`openGlobalSearch` →
  `ensureSideLeaf("search",…)`), not a callable API; the community-typings `search: null | unknown`
  belongs to a PREVIEW subview class (`type: "preview"`, parent `MarkdownView`), never `App`. The
  lexical verb therefore re-anchors to OFFICIAL accessors only — Obsidian's folder objects from the
  root at its own map key `'/'` (`getFolderByPath`, obsidian.d.ts:10220) + `Vault.cachedRead`
  (obsidian.d.ts:10290), a transient literal scan (no index behind it, `.md`-only disclosed;
  `getMarkdownFiles()` never appears — enumeration law).
- **Landed (all UNCOMMITTED — commit/push act is Dan's word, owed at the next boundary):** Huginn —
  `surface.ts` (door rides LIVE as a getter `getMuninnApi()`, the absent/skew string byte-identical;
  `listFolder` honest reject now NAMES the vault's top-level folders), `main.ts` (the call site passes
  `() => this.muninnApi ?? this.discoverMuninnApi()`), `core-search.ts` (the re-anchored `searchVaultImpl`
  + `FILE_SCAN_CAP` 4000 / rows 200 / snippets 160, honest empty-query/unreachable-root/none branches,
  the scan-cap bite clause in the adr-05 shape), `manifest.ts` (V-face retag core-untyped → **official**
  + honest description), `chat.ts` (services doc conform), `chat-view.ts` + `styles.css` (ADR-06 copy
  affordance: per-bubble `Copy` button answering with the session's RAW text, refused clipboard = a
  `Notice`, selection named per surface because `user-select` does not inherit), `f47.ts` RE-ANCHORED at
  the new seam (same number; red earned FIRST by importing `FILE_SCAN_CAP`, which throws against the
  committed tree), `f42.ts` V8 pin re-earned RED against the committed manifest (exit 1) then green at
  the retag, `recipes/tag-assignment.md` + `bundled.ts` as a byte-identical pair (H-f46 V1's byte-equality
  law: the stale "Obsidian's own index" sentence is scan-honest now). Muninn — docket R5 dated amendment
  (the closure), `docs/research/obsidian-verb-surface.md` §3 amendment, `docs/research/README.md` gap
  line, `docs/research/streaming-and-platform-findings.md` split conform, `docs/Design Report.md` §4
  row + §9 open list, `docs/Combined Testing Schedule.md` H1 copyability conform + H10 re-authored +
  Today footer. NO door edit (`api.ts` untouched — the narrowed contract stays frozen); no version/tag/
  release act; the pre-existing dirty `main.js` bundles untouched.
- **Verdicts measured at the landing tree (Coder, not claims):** Huginn `npm run typecheck` exit 0 AND
  `npm run fixtures` 20 × GREEN exit 0, chain of record `package.json:11` unchanged (`f47` re-anchored
  in place); Muninn docs pass only, no chain edit.
- **Still owed:** the copyability face and the REAL-vault lexical face are smoke-owed (schedule H1
  dated conform, H10 re-authored — the old accept-absent escape hatch is GONE); commit/push gated to
  Dan's word; `docs/decisions/adr-06.md` is new-untracked awaiting the docs pass.

## 27. Amendment 2026-12-01 (H1 report review + Dan's act — copyability SHAPE revised: selection IS the function, `Copy` buttons RETIRED; Coder sweep lands UNCOMMITTED)

- **The second H1 smoke report (`Muninn/docs/testing report.md`, untracked carrier, 26 lines so far):**
  H1 rows 1–4 PASS (row 2 "will need tuning as time goes on" — the validator-pair self-correction face,
  observational), rows 5/6 flagged *"HOW BEST TO TRIGGER, the instructions are not clear"* (the refused-clipboard
  and byte-for-byte file-paste rows had no evocable trigger — an executor-authoring defect, not a product
  defect); H2/H3 rows bare (not run yet). Row 4 PASSED as written — Dan ruled "It's OK, H1.4 did pass
  as written"; the revision is the SHAPE, not a failed row.
- **Dan's act 2026-12-01 (the ruling this amendment records):** *"Implement the change meant the change
  I wanted to make the text in the chat window selectable using the cursor and therefore copyable. Remove
  the copy buttons, since they were not the intended functionality."* — plus the parked note (owed AFTER
  the successful smoke, NOT implemented here, no observable authored): reformatting JSON-shaped answers
  into human-readable chat text is a FUTURE face.
- **Landed (docs conform first, then the code):** Huginn — `docs/decisions/adr-07.md` NEW (Accepted 2026-12-01:
  selection named per surface KEPT as the function; `Copy` button/`copyText`/refused-`Notice`/`.huginn-chat-copy`
  DELETED; selection copies DISPLAYED text — no raw-markdown round-trip claim; read-only/ungated/no-status-chatter
  halves survive), `docs/decisions/index.md` row 07, `docs/decisions/adr-06.md` dated addendum §4 (never edited
  as an acceptance record; affordance half retired by pointer), `src/ui/chat-view.ts` (button creation + click
  listener + `copyText` method deleted — grep measured: `Notice` survives ONLY as header-comment prose, the
  import token dropped, no live reference), `styles.css` (`.huginn-chat-copy` rule deleted; the explicit
  selection rules KEPT — they are the whole of the function). Muninn — schedule H1 copyability block RE-ANCHORED
  (selection observables primary, affordance rows deleted, byte-for-byte row replaced by the honest
  displayed-text observational row; status footer conformed) + this §27. Carrier `docs/testing report.md`
  stays untracked (H2/H3 blank — smoke not done; mine-and-delete law still pending).
- **Verdicts measured at the landing tree (Coder, not claims):** Huginn `npm run typecheck` exit 0 AND
  `npm run fixtures` 20 × GREEN exit 0 (chain of record `package.json:11` unchanged — adr-07 machine-half
  footing matches adr-06: tsx-unloadable DOM face, no fixture rides, zero-edit green); Muninn `npm run
  fixtures` 30 × GREEN exit 0 (docs pass only, no chain edit); `git diff --stat` shows `src/` touched in
  Huginn only.
- **Still owed:** the re-anchored copyability observables (selection across both roles' bubbles, NO `Copy`
  button anywhere — affordance present = defect) and the REAL-vault lexical face ride the NEXT merged smoke,
  smoke vault only; commit/push gated to Dan's word; the JSON-answer-reformatting face stays PARKED until
  after the successful smoke — its implementation is Dan's word owed, not this sweep's.

## 28. Amendment 2026-12-08 (smoke-3 rulings land — five faces ruled, docket grown R13–R17, ADRs 08–11 reborn at Huginn root; NO code this pass)

- **The third smoke pass ran H1–H4 against test.4 (carrier `Muninn/docs/Testing report.md` stays untracked — smoke incomplete, deletion law rides the merged smoke's end).** H1/H2/H3 mostly PASS, H4-1 FAIL (folder questions: model pasted "a confusing message about 'Notes.md' not existing"), H3-6 FAIL (modal verb-name render), H3-7/8/9 + H4-3 blocked by absent settings rows, H5–H11 not reached. The three defect faces were diagnosed against the tree (receipts in the new docket rows/dated conforms) before the words below.
- **Dan's ruling acts 2026-12-08 (verbatim, the rulings this amendment records):**
  *"N1, that is the correct proposal. .md should apply only to note-related verbs."* / *"N1, Proposal A accepted."* — folder-path normalization RULED, manifest `pathClass` authority (Huginn root **adr-08**, Accepted).
  *"N5, B accepted, entry-granular."* — approval-diff render RULED side-by-side, entry-granular (**adr-10**, Accepted).
  *"N6, A, yes, symptom: the button currently stays as stop and the model never ends the turn, only Ollama restart clears the issue."* — STOP-reset RULED, symptom record kept (**adr-11**, Accepted).
  *"R10 A"* — the §23 two-step's first step RULED: **no new chat listing verb**, `vault__listFolder` is the lister (fixed at adr-08's leg), the door's `listNotes` keeps no chat consumer, R4 stays frozen-now, row-flag CHAT render stays HELD (docket R10 dated conform).
  *"N4 B, landing now."* — model-selector dropdown RULED option B (text row KEPT + secondary dropdown; `/v1/models` list — measured `GET {baseUrl}/v1/models` ok, native `/api/models` 404, CPU GET at `127.0.0.1:11434`), queued to land NOW (docket R12 dated conform).
  *"adr-09 proposal accepted."* — settings-LIVE law RULED (getters per send, never construction-time capture; the measured dead-at-birth trap `main.ts:236-237` mode/bound + ctor `traceVerbosity`; **adr-09**, Accepted).
  And the earlier word, already recorded at §27-adjacent law, now tied to a row: the approval-mode face *"We will need that face opened."* (2026-12-01) → docket R16.
- **Landed THIS pass — docs only, UNCOMMITTED:** Huginn `docs/decisions/adr-08..adr-11.md` NEW (each Accepted with the ruling act verbatim; never-edited law; conformations executor's, disclosed) + `docs/decisions/index.md` rows 08–11. Muninn `docs/Tracked Issues.md`: R10 dated conform (listing verb A), R12 dated conform (dropdown B, landing now), NEW rows **R13–R17** (folder normalization CLOSED-by-ruling → adr-08; diff render RULED → adr-10; STOP aftermath RULED → adr-11; settings-row face OPENED+adr-09; modal-render PENDING OBSERVATION — H3-6's diagnosis awaits one verbatim rerun, no design before observation). `docs/Combined Testing Schedule.md` carries NO ruling log (Dan's word 2026-12-08: *"The testing schedule is not a durable document."*) — only its status footer gained a pointer line (ruled faces ride their ADRs + docket rows; no observables authored for unlanded legs). The central `AGENTS.md`'s R1–R12 range reference and its gate-law bullets need a conform — this file changes only on Dan's word, owed at the next boundary.
- **NOT landed, by the word's own shape ("Land the rulings, don't do any other work right now"):** NO code, no fixture pins, no version/tag/release act, no commit/push. The queued implementation set (carrier owed at the next code pass, order law = data dependencies only): validator `pathClass` conform + H-f43 re-anchor RED-first (adr-08) · `chat.ts` getter-options + `main.ts` rows: approval-mode dropdown, turn-bound row, secondary model dropdown, trace live ride (adr-09 + R12 conform) · `renderDiff` structured form + modal columns + `styles.css` rules (adr-10, D-14 verbatim survives) · STOP abort/reset leg (adr-11, H-f44 V4 untouched) · H3-6: observation rerun BEFORE any design. Test release `0.1.0-test.5` rides LAST, after the work (2026-12-08 correction of the release-first ordering, Dan's word).
- **Verdicts this pass:** no chain edit, no machine line owed at a code pass without code; the scratch receipt (`listFolder('Notes')` → `"Notes.md"`, npx tsx at `fc22829`, scratch deleted, tree clean after) stands as the red-earning evidence for the owed H-f43 pin. Machine line UNCHANGED since §27: Huginn typecheck 0 / 20 × GREEN at `fc22829` (receipt), Muninn 30 × GREEN (re-measured today, log `/tmp/opencode/m-fix.log`).

## 29. Amendment 2026-12-08 (Coder sweep lands implementation + web family + docs passes)

- **Landed THIS pass — COMMITTED AND PUSHED:**
  - **Huginn code (R13–R16 fixes):** validator `pathClass` conform (`manifest.ts`, `validator.ts`); `chat.ts`/`turn.ts` getter-options for approval mode, turn bound, trace verbosity; `main.ts` settings rows (approval-mode dropdown, turn-op-bound row, model dropdown); `renderDiff` structured form + `approval-modal.ts` side-by-side columns + `styles.css` theme-safe diff text; `chat-view.ts` STOP abort/reset path; H-f43/H-f44/H-f45/H-f50 re-anchors; machine line 22 × GREEN at `0.1.0-test.5` landing (`2bfbbd1`/`c3f3f42`/`fec48da` landings).
  - **Huginn code (smoke-test.5 defect fixes):** `styles.css` diff-text fallback; `turn.ts` intra-round abort polling + clearer cap notice; `gate.ts` NEVER-mode wording leads with "The reason is..."; H-f44/H-f45 fixtures updated; machine line 22 × GREEN.
  - **Huginn code (R18 — `web__` family):** `web__search` via `duck-duck-scrape` (desktop-only), `web__searxng` via local SEARXNG JSON API (`http://127.0.0.1:8881`), `web__readUrl` fixed to real `requestUrl` shape; `webSearxngUrl` setting + UI row; new `src/harness/web-search.ts` + `web-search-format.ts`; new f51; H-f42 manifest set updated; esbuild externals for Node HTTP stack; machine line 23 × GREEN, typecheck clean, bundle test to temp file succeeds.
  - **Huginn becomes desktop-only:** `manifest.json` `isDesktopOnly` set to `true` (duck-duck-scrape/needle require Node's HTTP stack); mobile install now blocked by Obsidian.
  - **Muninn docs:** `docs/decisions/index.md` updated with ADR 08–12 rows; `docs/Tracked Issues.md` closed R18 and updated R13–R16/R12 conform; `docs/Combined Testing Schedule.md` rewritten into concise Setup/Example/Pass-when tables with redundant rows removed.
- **SEARXNG service:** restarted from `/home/danf/.docker/searxng/docker-compose.yml`; responding on `127.0.0.1:8881` with JSON search results.
- **Test release:** `0.1.0-test.5` was cut and published from Huginn commit `fec48da` (assets: `main.js`, `manifest.json`, `versions.json`, `styles.css`) BEFORE the R18/web-search code landed. The fixes and web verbs are source-only until the next test release (e.g. `0.1.0-test.6`), per the two-tier release law.
- **Next gates (as of §29 end):** cut `0.1.0-test.6` from current Huginn HEAD (`97a16b3`), run the merged smoke against it, then report defects. R17 (modal verb-name render) remains PENDING OBSERVATION; R2/R4 stay open by ruling/observation; R3 disclosure remainder stays open on measured receipts.

## 30. Amendment 2026-12-08 (ADR 13 lands — vault images + PDF text extraction)

- **Dan's ruling acts 2026-12-08 (verbatim, the rulings this amendment records):**
  *"Proceed with design"* — authorize design work on the vision/PDF capability over the priced option set {A image-only, A+ image + PDF text, B combined PDF verb, C separate plugin, D no action}.
  *"Authorized Option A extended"* — add both `vault__readImage` and `vault__readPdfText` in one act; reserve `vault__readPdfPage` (page-as-image rendering) for a later ruling.
- **Landed THIS pass — COMMITTED AND PUSHED:**
  - **Huginn code (ADR 13):** `vault__readImage` reads vault image files (`png`, `jpg`/`jpeg`, `gif`, `webp`, `bmp`) and returns a base64 data URL; `vault__readPdfText` extracts embedded text via `pdf-parse` v1.1.1. Both are ungated read-family verbs with `pathClass: 'attachment'` so paths resolve unchanged (no `.md` normalization). Provider adapter in `src/llm/provider.ts` encodes user-message images for Ollama native (`images` array) and OpenAI-compat (`image_url` content blocks). `runTurn` auto-attaches referenced vault images via `resolveImageAttachment` wired from `main.ts`. System prompt teaches image/PDF usage. Settings rows + UI: `imageByteCap`, `pdfTextPageCap`, `pdfTextCharCap`. New modules: `src/harness/image.ts`, `image-format.ts`, `pdf.ts`, `pdf-format.ts`. New fixtures f52–f55; f42 updated for the expanded ungated set. Machine line: 27 × GREEN exit 0, typecheck clean.
  - **Huginn docs:** `docs/decisions/adr-13.md` NEW (Accepted with ruling acts verbatim; never-edited law; conformations executor's, disclosed) + `docs/decisions/index.md` row 13.
  - **Muninn docs:** `docs/decisions/adr-13-proposal.md` MOVED to Huginn root as accepted `adr-13.md` and DELETED here (proposals do not become canon until accepted and relocated to the owning root); `docs/decisions/index.md` row 13 added as shared-doctrine pointer; `docs/Tracked Issues.md` NEW row R19 (CLOSED-by-ruling with landing conform).
- **Verdicts this pass:** Huginn typecheck exit 0; fixture chain 27 × GREEN exit 0 (`package.json:11` chain of record). Huginn remote HEAD advances to `57c46ab`.
- **Release act:** `0.1.0-test.6` cut from Huginn `1326a33` (manifest/package bumped, `versions.json` entry added, CHANGELOG updated, `main.js` rebuilt from source). Tag `0.1.0-test.6` pushed; GitHub release created with assets `main.js`, `manifest.json`, `versions.json`, `styles.css`. Verified via `gh release view`.
- **Next gates:** run the merged smoke against the `0.1.0-test.6` release, then report defects. R17 remains PENDING OBSERVATION; R2/R4 stay open by ruling/observation.

## 31. Amendment 2026-12-13 (gate law REWRITTEN in dependency form — smoke is a CONSUMER, never a preceding gate; "owed TO the smoke" retired; Coder pass UNCOMMITTED)

- **Dan's word (verbatim):** "We need to stop gating every single step on a smoke, though. It should be build what we can, THEN test. Then refine and build out what we can, TTHEN test again. And the idea that agents keep getting that the smoke comes before the release has been particularly annoying. I think we're gating things incorrectly, more on whim than dependency or requirement."
- **Two faces, measured:** ① The tier-① phrasing "owed TO the smoke" (`AGENTS.md:39`, Walkthrough `:33`, schedule `:209`, Heimdall smoke contract `:4` / docket HD11, memory `:53`) reads to agents as smoke-before-release — measured live: this session's agents reasoned release order off that exact line, and the smoke kept landing after a "next step: smoke first" proposal. The dependency is the other way (§25's reachability argument, which stays valid): the smoke installs a tagged release and cannot act before it exists. ② The law was written as a step SEQUENCE; it must be read as a dependency GRAPH — gates stand on dependencies, not whims.
- **Corrected law, dependency form:** ① the **machine line** (typecheck exit 0 + fixture chain GREEN + committed/pushed tree) is the ONLY input gate on a **test release** — smoke gates no build, bump, tag, or release, and nothing builds or ships `-test.N` while waiting on a smoke; ② **smoke consumes** the tagged test release — installs, observes, returns verdict rows; ③ the **promotion/CHANGELOG/stable line** is the ONLY step smoke gates — gated by the merged smoke PASSING ON that test release; ④ the iteration loop is lawful and explicit: **build what you can → test → refine → build out what you can → test again** — each cycle gated by its OWN machine line; a smoke FAIL feeds reportable rows → defect legs → the next `-test.N`, and never blocks the next cycle from being built. **Wording law:** "owed TO the smoke" is retired from the law's text — smoke "consumes" / "runs against" a release; smoke is never written as a predecessor.
- **§25 is NOT superseded:** its reachability ruling (a gate that cannot fire is a law bug; test release must exist before any smoke) stands; §31 corrects the READING ORDER agents derive from its tier-① wording. §25's text stays history; §31's form is canonical.

## 32. Amendment 2026-12-24 (rollback branch `pre-restart-record` retired — dead weight, removed from both roots)

- **What it was:** the local-only rollback insurance from the restart surgery — the pre-restart chains kept on branch `pre-restart-record` (Huginn → `c139cee`, Muninn → `f3961b4`), described at the surgery amendment (lines 491–492) as *"dies when the step-7 merged smoke passes; never pushed, never tagged."* It never did its job: the restart did not fail, and the step-7 merged smoke never passed (release line stayed empty per Dan's "Not yet"), so the branch outlived its intended life by design.
- **Disposition, measured 2026-12-24:** deleted locally from both Muninn and Huginn (`git branch -d pre-restart-record`); `rev-parse pre-restart-record` now returns *unknown revision* in both. Both repos confirmed clean on `main`, local HEAD == origin HEAD, in sync. It was never pushed and never tagged, so the deletion needs no push, no commit, and touches no remote.
- **Law side-effect:** the stale `AGENTS.md` line describing it ("`pre-restart-record` branch (both roots): local rollback insurance — never pushed, never tagged, never used for work.") was struck from `## State of the world` (central law, Dan's word in hand). `AGENTS.md` is not a git repo — no commit owed. The 3 ledger references to the branch (lines 491, 503, 817) stay as history; this § records the disposition.
- **Verdict:** the branch's death condition was always "when the smoke passes"; the smoke never came, so retirement was the only lawful end. No further action owed.
