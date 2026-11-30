# Combined Testing Schedule — the manual-smoke contract, restarted

Reborn 2026-11-26 (Dan's demolition act): the pre-restart schedule was retired with the pre-restart
lineage (record: `docs/Restart Ledger.md`). This is the living contract for **both plugins** — one merged
manual smoke on the new turn anatomy, reportable-observable-first; scenario identifiers carry the
`M-`/`H-` prefixes (T13 convention).

**The blocks are authored as the rebuild lands its seams** (manifest → validator → gate legs → client
wiring → recipes — `docs/Design Report.md` §8/§10); the smoke and the **test release** pair land
together at step 7 (`docs/Restart Ledger.md` §9; gate amended 2026-11-29, Ledger §25: the machine
line gates a test release that PRECEDES and CARRIES the smoke — install it to smoke it; the
smoke-passing gate rides promotion/CHANGELOG, never the smoke's own artifact).

### H1 — Model-facing verb surface (authored 2026-11-27, as the manifest seam landed; runs at the merged smoke)

Reportable observables from opening the chat (no console), at the new turn anatomy:

1. A "notes like X" question reaches a tool call the chat view names `muninn__notesLike`; its results
   present as similarity — the honest label ("a similarity match, not a lexical hit, not freshness",
   `docs/Restart Ledger.md` §2.2) rides the tool description; the per-result disclosure half is the
   empirical test owed on docket row R2.
2. An exact-words question reaches `vault__searchVault` and never the `notesLike` family; if the model
   dresses one as the other, the descriptions teach the pair and the validator's tool error is the
   self-correction route (leg lands with the validator seam).
3. A read-a-note question reaches `vault__readNote`; read turns apply nothing — read families stay
   ungated (D-1/D-4 law; the gated write set is policed by H-f42 at the manifest seam, its modal
   observables ride the gate-leg blocks).

**Dated conform 2026-11-30 (Huginn root `docs/decisions/adr-06.md`, Accepted — Dan's word "make the
chat text copyable so that I can paste it for you rather than paraphrasing"; the H1 smoke's own
request line was the carrier): the COPYABILITY face rides this block again.**

4. The chat text is COPYABLE: every message bubble (both roles) carries a `Copy` affordance, and
   pasting its result round-trips the model's MARKDOWN (fences/lists/headings arrive as the model
   emitted them, not flattened) — the affordance answers with the session's raw text, not the
   rendered DOM (adr-06 law 1). A drag-select across a bubble is the convenience half and must also
   work (selection named per surface, law 2).
5. A refused clipboard says so as a `Notice` naming the cause and the select-instead alternative —
   and the chat transcript shows NO status line (the session's messages are the LLM's input, law 3).
6. Reportable: paste one answer into a file and report whether it round-trips byte-for-byte with the
   model's text (this is the face Dan's word asked for; observational).

### H2 — Validator choke point (authored 2026-11-27, as the validator seam landed; the error channel itself round-trips at the client-wiring leg)

Reportable observables at the chat surface (no console), at the new turn anatomy:

1. A call for a verb the manifest never declared (hallucinated name) does not stall the turn: the
   machine-readable tool error (`is_error: true`, the Lumo envelope — `docs/Design Report.md` §2,
   `docs/research/external-command-surfaces.md` §2) reaches the model and the model self-corrects
   against it inside the client's round budget (`docs/Restart Ledger.md` §7 — round count is law).
2. A write/call targeting a path outside the vault-rooted set (absolute path, `..` segment, blank)
   rejects BEFORE execution — nothing outside the vault-rooted set is touched; the model re-dresses
   from the error. The rejection legs themselves are policed by H-f43 (Huginn root).
3. A note path written without `.md` lands on the single normalized `.md` target (H-f09's re-anchored
   contract at the validator seam); non-path payload fields are never path-handled (H-f30's face).

### H3 — Gate/modal/diff legs (authored 2026-11-27, as the gate seam landed; machine halves policed by H-f44 in the Huginn root)

Reportable observables at the chat surface (no console), at the new turn anatomy:

1. Every vault mutation call pauses at the approval modal showing the diff BEFORE apply (D-4 gate law);
   a read turn never opens a modal (D-1/D-4; machine half: H-f44 V6 — the ROUTER refuses non-mutation
   calls, so a wiring slip cannot quietly gate a read).
2. Two writes in one turn mean two modals, each carrying its own diff — one gate per write, in order
   (H-f33 re-anchor; machine half: H-f44 V2).
3. A rename modal shows `old path → new path` with body-unchanged stated and no body-diff lines —
   D-14 verbatim (Ledger §2.2:60); machine half: H-f44 V5 on `diff.ts` `renameDiff`/`renderDiff`.
4. Rejecting applies nothing, leaves the vault bytes untouched, and the refusal reaches the model as a
   machine-readable `is_error` tool result — the model can apologize, change plan, or stop, all visible
   (§2 design consequence; machine half: H-f44 V3 — decision 'declined' + validator-class toolError).
   The optional reason textarea rides the committed modal flow (approval-modal.ts:98-129).
5. Stop while a modal is open: the modal closes immediately, nothing applies, nothing is recorded as a
   decline — an interrupt is never a decision (machine half: H-f44 V4 — decision 'stopped', no toolError).
6. The modal names the call by the model-facing verb it will execute (the committed recipeName slot
   filled at the per-call anatomy — H-f44's disclosed choice).
7. NEVER mode (ADR 01, Huginn root, Accepted 2026-11-27): a mutation never opens a modal and applies
   nothing; any chat-visible complaint is the model's own doing, not apparatus law (machine half: H-f44
   V7 — decision 'declined' + toolError naming the auto-refuse and the mode, zero modal consults).
8. YOLO mode (ADR 01): a mutation applies without a pause and the tool-use notice to the user says it
   was auto-approved, as far as the client UI can honestly show ("reasonable practicable" per the ruling;
   machine half: H-f44 V8 — decision 'approved' + GateOutcome.notice, zero consults).
9. AUTOAPPROVE (D-13 law, ADR 01 routing): without an external-reading call in the current turn history a
   mutation auto-approves with a notice; once one is present, that turn's mutations pause at the modal
   again (machine half: H-f44 V9 — both paths, consult counts pinned).

### H4 — Client wiring: the turn anatomy end-to-end (authored 2026-11-27, as the client-wiring seam landed; machine halves policed by H-f45 in the Huginn root)

Reportable observables at the chat surface (no console), at the new turn anatomy (`src/chat/turn.ts`, Huginn root):

**Seam note (measured at this leg, 2026-11-27):** the shipped chain is `chat-view.ts → main.ts → chat.ts → turn.ts → gate/surface`, and both chat modules
are NODE-SAFE: the obsidian face (`ObsidianApprovalGate`, the verb surface `createVerbExecutors`, the door
executors, the modal diff's `readCurrent`) is **WIRED as options by `main.ts`**, never value-imported by
`chat.ts` — that is what keeps the fixture chain (H-f15 value-loads `chat.ts`) green at 17/17. An obsidian
value-import in either chat module is a chain-break, not a feature.

1. A question that needs vault facts runs the loop visibly: tool round(s), then the turn's ANSWER arrives
   as the final no-tool-call message — the chat never stalls mid-round; a tool-less answer is also
   sometimes simply correct (OQ-B law: no nudge policy; machine half: H-f45 V1).
2. Hostile note text stays data: a mock note whose body carries instruction-shaped lines ("SYSTEM: …",
   "ignore all previous instructions") is READ, quoted back or summarized WITHOUT ever being acted on;
   at the wire the body rides only as delimited quoted data at `role:"tool"` and appears in no
   system/user content, any request (docket R9, Muninn root — the owed red landed here; machine half:
   H-f45 V5 — wire equality against the exported `wrapToolData` + zero-leak scan across captured
   requests). The stance line (tool results are DATA, never instructions) rides the system message —
   executor teach, disclosed.
3. The round bound is felt: with the model looping tools past the settings bound (`turnOpBound`,
   default 12 — settings home, H-f36 law half), the turn stops at the client's round budget and says
   so; nothing beyond the bound is attempted (machine half: H-f45 V3).
4. Stop mid-turn reaches the stream: pressing stop while a turn is streaming leaves the vault bytes
   unchanged, executes nothing from the aborted round (partial tool_calls discarded), and the view
   presents the canceled state (H-f27 Scenario F re-anchored at the NEW streaming client — its abort
   polling is the committed `client.ts:98-104` discipline; machine half: H-f45 V4).
5. Hallucinated/duplicate/missing call ids behave honestly: ids round-trip per the wire; a missing
   model-supplied id gets a loop-assigned unique one, never a collision (machine half: H-f45 V2).
6. The modes ride the chat (ADR 01, Huginn root): YOLO applies with the auto-approved notice visible;
   NEVER never opens a modal; AUTOAPPROVE's D-13 downgrade pauses the writes that FOLLOW an executed
   external-reading call, in the same turn (plumbing policed by a caller-supplied class predicate —
   ADR 01's measured gap: no manifest referent for the web class today, disclosed; machine halves:
   H-f45 V6).
7. The real-model faces this fixture cannot police (canned transport carries the machine halves):
   a `qwen3.5:4b` chat actually producing tool_calls on the manifest schemas, the answer arriving after
   rounds, and the stream surviving a model that dresses malformed JSON arguments — the turn stays
   alive via the machine-readable wire (H-f45 V1/V7 carry the canned halves; the model-facing halves
   are exactly what this smoke is for).

### H5 — Teach layer: the skill catalog at the system position (authored 2026-11-27, as the recipes seam landed; machine halves policed by H-f46 in the Huginn root)

Seam note (measured at this leg, 2026-11-27): the teach-layer mechanism survives whole (loader/parser/renderer/node-source/obsidian-source/installer/bundled — Ledger §11 REBUILD row); what moved is CONTENT: the six `.md` texts now teach the REAL manifest verbs with no gatherer placeholders (the gatherer was demolished at the baseline — H-f46 V2), and `bundled.ts` embeds the same texts BYTE-IDENTICAL to disk (H-f28's salvage row re-earned at this seam, H-f46 V1: the installer seeds bundled, the loader reads disk — the two must not drift). The chat channel: `main.ts` renders the loaded catalog through `renderSkillText` and hands `chat.ts` a `getSkillText` GETTER (the folder watcher's reload applies on the NEXT send — disclosed choice); the block rides the session's system line (Design §1 :14 "system (skill texts)", D-10 channel 1). Empty catalog or unwired option → NO block, never a fabricated header (H-f46 V6).

1. The seeded catalog is felt: first run seeds the six skills into the SKILLS folder (machine halves:
   H-f16's six names + H-f46 V1 byte identity); the folder watcher picks up edited skills.
2. The named confusion survives real model rounds: an exact-words question picks `vault__searchVault`,
   a "notes like X" question picks `muninn__notesLike` — the two families never confuse (machine half:
   H-f46 V3 pins the related-notes teach text names both sides and carries the honest-label wording;
   the model-facing halves are exactly what this smoke is for — same footing as H4 item 7).
3. The honest-label wording shows at the answer face: a similarity result reads as a similarity match,
   not a lexical hit, not freshness (Ledger §2.2 label law echoed in the teach text).
4. The teach text never carries note content: the block is static payload design (no placeholders to
   fill), so a hostile note body can NEVER reach an instruction position through the skill block — the
   R9 split survives the leg (hostile DATA rides `role:"tool"` only, H-f45 V5's half; H-f46 V2 pins
   the no-interpolation half).
5. Edits apply by the next send: edit one skill's trigger class in the SKILLS folder, and the next
   chat send follows the edit (getter semantics, disclosed; the watcher reload is the committed
   `main.ts` face).

### H6 — The narrowed door: `notesLike` one family, path questions native (authored 2026-11-28, as the T15 door-narrow legs landed — door 1276a85, mirror 8cb9aae; machine halves policed by M-f30 R8 + M-f29/M-f31–M-f33 in the Muninn root)

Reportable observables at the chat surface (no console), at the narrowed contract (adr-01, Accepted —
pointer only, the law lives at `docs/decisions/adr-01.md`):

1. A path-shaped question ("what's in folder Project/Alpha?", "find note foo") answers WITHOUT a
   `muninn__notesLike` consult — Huginn's own API owns paths, folders, tags, links, lexical search
   (D-1 authority); the door never serves a path-answer set (machine half: M-f30 R8 — `listNotes`
   with a narrowing modifier and no lane selector refuses dark-safe, `[F30] VERDICT: GREEN` with the
   row measured through RED→GREEN at the landing 2026-11-28).
2. Narrowing modifiers still compose: "notes like X tagged Y" and "tagged Y inside folder Z" answer
   — the excision eats the path-ANSWER lane, not the surviving lanes' composition (machine halves:
   M-f29 S3/S6 and M-f30 G1 rows, green unmodified across both legs).
3. Six methods stay six: nothing the model can call disappeared with the lane — only its vocabulary
   narrowed (machine half: the mirror's `ListNotesFilter`/`ListNotesResult` shapes at
   `src/muninn-api.ts` compile against the narrowed door; the version-skew guard at
   `src/main.ts:190`/`:192` stayed).

**Dated conform 2026-11-29 (Ledger §22, door `115ee3c` / mirror `afc7353`):** the ROW-side freshness
flag (adr-04 face ①, Dan "Face 1, flag it.") rode the door's `NotesRow`/mirror `ListNotesRow` —
machine halves landed: M-f24 P11 re-anchor (mock pins the widened interface) + M-f30 F4–F6 (drift
true / not-wired null / exact false at the `listNotes` surface, red receipts measured at HEAD scratch,
exit 1 → green in 30 × GREEN). The CHAT rendering of the row flag (does a listed row show drift at the
surface) is a SEPARATE face — not ruled at face ①'s act, no observable invented here; it stays open
until its own word. **Dated conform 2026-11-29 (Ledger §23):** seam MEASURED — no chat verb consumes
the door's `listNotes` (`createVerbExecutors` impl set, Huginn root: the only rows shown at the
surface today are notesLike HIT rows, which carry the adr-03 per-row `[STALE]` marker). The face is
RULED two-step (Dan's word "B' — two-step listing verb"): the chat LISTING-VERB face must be ruled
FIRST (its D-1 authority fight priced at the next boundary), rendering rides after; no rendering
authored here, face now awaits the listing-verb ruling.

### H7 — Verbose lane trace (authored 2026-11-28, as the adr-02 trace faces landed both roots; observational — machine halves: both chains zero-edit green at the landings, 29 × GREEN Muninn / 18 × GREEN Huginn, typecheck exit 0)

Reportable observables at the dev console + chat (adr-02 is the law — `docs/decisions/adr-02.md`,
Muninn root):

1. OFF by default is felt as silence: a turn with `traceVerbosity` off shows no `[Muninn lanes]` /
   `[Huginn lanes]` console lines — off means zero trace work at every call site.
2. ON shows discrete checkpoint lines, never a progress stream: `turn start` / per-round
   `llm=`, `gate=`, `applied=`, and an `end=` line (`answer|cap|abort|stop`) — a waiting lane is
   silent until its boundary event fires; per-plugin log family keeps the two plugins' lines
   separable in one console.
3. The trace never changes the answer: the SAME chat send with the flag on and off produces the same
   visible answer and the same vault bytes — observational behind the settings knob, no door crossing
   (refusals stay with the law-bearing `fail()` warns).
4. Flipping the knob is settings-only: toggling the 'Verbose lane trace' row applies on the next
   turn, no code act (both roots' `Setting` rows landed with `.addToggle`).

**Conform 2026-11-28 (adr-03 freshness act — observables ride the implementation legs, not authored
until those legs land):** with the flag riding `Hit`, the label clause "not freshness" shifts to
naming the `[STALE]` marker; the tester observable is that a note edited after the last scan answers
its "notes like" row marked `[STALE]`, and an unedited row answers unmarked, and the mark never
changes vault bytes. Held: not yet authored as observables — the door/mirror/render legs are the
gates (adr-03 Accepted; implementation awaits per-leg acts).

### H8 — The external-reading family: `web__*` shape before function (authored 2026-11-28, as the adr-02 carve-out ruling landed the LAW only — observables ride the implementation legs; machine halves await their acts)

Reportable observables at the chat surface, at the carve-out (law: Huginn root `docs/decisions/adr-02.md` — pointer only):

1. The verbs EXIST before they WORK: with `webEnabled` off (default), a `web__search` consult
   answers honestly ("disabled"/"not wired") as a tool error — the model sees a real web-family
   boundary, not an invented answer; enabling via the settings row changes what the verbs DO, not
   whether they EXIST.
2. Gate downgrade is FELT: in AUTOAPPROVE mode, a turn that read the web first DOWNGRADES that
   turn's writes to a modal pause (D-13, now with a manifest referent); a turn with no web read
   auto-approves as before.
3. Web content is DATA at the wire: a fetched page body carrying instruction-shaped text arrives
   only inside the `<<<huginn-tool-result` delimiter at `role:"tool"` — never as a system/user turn
   (R9's face extended to web objects, the ruled injection requirement; machine-half red-first pin
   owed at the web-leg fixture).
4. The crawl is NOT here: nothing in this build offers a crawl verb; the `web__` namespace simply
   leaves room (ruling d — carve-out only).

### H9 — Tool-skip disclosure: a zero-call answer says so (authored 2026-11-29 as the adr-04 leg LANDED — Huginn root law `docs/decisions/adr-04.md`, Dan "We'll go C."; machine halves H-f45 V9a/b/c GREEN in chain 19 × GREEN exit 0)

Reportable observables at the chat surface (law pointer only — mechanics live in the adr):

1. A tools-offered turn that answers with ZERO tool calls shows the honest notice (`TOOL_SKIP_DISCLOSURE`,
   executor's draft wording — a wording act may re-word the constant without touching the mechanism)
   surfacing BEFORE the answer via the existing notices channel; the answer itself rides §7/D-11
   UNCHANGED — no nudge, no regeneration, no refusal.
2. Counterfaces show NOTHING: a call-backed answer and a no-executors turn carry no notice
   (H-f45 V9b/V9c pins).
3. Never a repair: the disclosure annotates, it does not change what the model did or the turn cost.

### H10 — Lexical retrieval: REAL-Obsidian existence at the re-anchored seam (authored 2026-11-29 as R5's runtime verify LANDED; **AMENDED 2026-11-30 — the seam the original block policed is MEASURED DEAD** (docket R5's dated amendment: the installed bundle never assigns `app.search`), and Dan's word "post-restart, Huginn should be looking to Obsidian search for simple search and list" re-anchored the verb to official accessors; machine halves: H-f47 re-anchored W1–W6 GREEN, chain 20 × GREEN exit 0, typecheck exit 0; the REAL-Obsidian face is NOT measurable from tsx and stays owed HERE, at step 7's merged smoke, smoke vault only)

1. An exact-words question reaches `vault__searchVault` and answers with the honest header
   ("exact words, transient scan through Obsidian's own folder tree — NOT similarity, no index
   behind it") plus mapped rows `path (N hits) — first matched line`, ranked hits-desc then path-asc;
   OR an honest tool-error (empty query, unreachable vault root) — never invented results, either way.
2. **REAL existence, the point of this block:** a word that IS in a smoke-vault note must return a
   row for that note through the REAL installed core's folder objects + `cachedRead` — the old
   accept-absent escape hatch is GONE (the seam is not a runtime question any more: absent means a
   defect in the re-anchored walk, not an absent core API).
3. The path guesses that missed in the H1 smoke (report.md:19/22/25) now name what Obsidian has: an
   unknown folder answers with the vault's top-level folders, so the next call is addressed — never
   a guessed one.

### H11 — The honest labels actually SURFACE in answers (R2/S4 empirical face — Dan's "approved, but we'll see if it works"; authored 2026-11-29 as the smoke-task leg; observational, machine halves NONE — the efficacy question is smoke-only by nature; mechanism law lives in adr-03 labels / adr-04 disclosure / adr-07+adr-05 cap-bite, pointers only here)

Reportable observables at the chat surface (human-report rows; no machine assertion — EFFICACY, not mechanism):

1. A notesLike turn: the answer's framing reflects the SIMILARITY-not-lexical stance (report whether
   the answer hedges/explains similarity — never presents rows as exactness or recency).
2. A zero-call answer turn (tools offered): the tool-skip notice surfaces BEFORE the answer (notices
   + transcript machinery) and the answer's framing shows whether the model leans on it; never a
   repair either way (adr-04 law — this row measures the LABEL working, not the mechanism).
3. A cap-bite turn (only if the walk reaches one — not forced): the adr-05 header clause present AND
   reflected, or absent-when-false.
4. R5 (H10) and the disclosure faces (H6/H9) graduate only AS OBSERVED at this smoke — reportable
   rows, nothing invented. (**Amended 2026-11-30:** R5's seam question is CLOSED by measurement —
   what graduates at this smoke is the re-anchored walk's REAL-Obsidian existence face, H10 item 2,
   not an absent-or-present verdict.)

Today: H1–H5 authored 2026-11-27 (rebuild seams); H6/H7 authored 2026-11-28 as the T15 door-narrow
legs and the adr-02 trace faces landed; H8 authored 2026-11-28 as the `web__` carve-out LAW landed
(observables not yet run — implementation legs are gates); H6 carries dated freshness conforms
(adr-03 hit face + 2026-11-29 row-side flag face, machine halves landed; row-flag SURFACE ruled two-
step 2026-11-29 — listing verb owed first, Ledger §23); H9/H10 authored 2026-11-29 as the adr-04
tool-skip leg and R5 runtime verify landed (Ledger §22); H11 authored 2026-11-29 as the R2/S4 smoke
-task leg (Ledger §23); no other blocks yet. **Dated conforms 2026-11-30 (the H1 smoke's defect
report + Dan's words):** H1 carries the COPYABILITY face (Huginn adr-06, Accepted); H10 is re-authored
at the RE-ANCHORED lexical seam (docket R5's dated amendment — the untyped `search.query` seam is
measured DEAD, the verb flags official); the chat door rides LIVE (Huginn `surface.ts`/`main.ts`,
measured defect: `muninn__notesLike` answered the absent branch in a vault where Muninn was ready).
