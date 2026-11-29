# Decisions — the law apparatus, reborn (Muninn root)

Post-restart: pre-restart ADRs were retired by Dan's history-surgery act, 2026-11-26; their record is
the git history (through the surgery) and `docs/Restart Ledger.md` (the restart ruling document, D-1…D-19
verbatim). New ADRs start at `adr-01.md` in this world, numbered from 1, one file per accepted ruling;
**an ADR is never edited after acceptance** — a changed decision is a new ADR plus a dated addendum here.

Design law of this world: [`Design Report.md`](Design%20Report.md). Rulings of the restart itself:
[`Restart Ledger.md`](Restart%20Ledger.md). Neither is an ADR; both predate the reborn apparatus and
carry status lines and pointers, not restatements, from here.

| ADR | Title | Status |
|---|---|---|
| 01 | The narrowed door contract (Muninn) | **Accepted 2026-11-27** — Dan's ruling act, verbatim "ratified." (as proposed); implementation gated on per-leg acts, T15 order |
| 02 | The verbose lane trace mode (console fault-localizer) | **Accepted 2026-11-27** — Dan's ruling act, verbatim "The proposal is approved." on the checkpoint proposal (seed words + corrections in the Ledger); conformations executor's, disclosed; chain-green adjudication, machine-half rows await a chain-edit word |
| 03 | Freshness determination on door results (report over the watermark) | **Accepted 2026-11-28** — Dan's ruling acts, verbatim "So freshness is approved." and "So we can indeed go with A." over the full priced option set {A answer-time compare, B edit-time marks, C status quo, D scan-timestamp}; conformations executor's, disclosed; implementation legs await their acts (`docs/adr-03.md`). **Dated addendum 2026-11-29:** its §4 `NotesRow` NOT-flagged face closed by a new ADR — `adr-04.md` (Accepted, Dan "Face 1, flag it.") |
| 04 | Freshness flag on `listNotes` rows (sixth door carries the `Hit.stale`-twin) | **Accepted 2026-11-29** — Dan's ruling act, verbatim "Face 1, flag it." over the priced set {A leave unflagged, B flag, C door-only hybrid, D close-with-no-code}; conformations executor's, disclosed (`docs/adr-04.md`) |
| 05 | T58 epoch machinery canonized (M-f32/M-f33 kept green; contract graduates to tracked law) | **Accepted 2026-11-29** — Dan's ruling act, verbatim "Face 2 Keep + canonize." over the priced set {A keep as-is, B replace with freshness doctrine, C demolish, D keep+canonize, E combinations}; canonization only, no clause re-ruled; option B refused-by-record with the measured correctness-vs-disclosure mismatch (`docs/adr-05.md`) |
| 06 | The door stays frozen (expansion only on a named consumer) | **Accepted 2026-11-29, amended same day (dated addendum in `adr-06.md`)** — Dan's ruling act verbatim "A is ratified." over the S8 priced set {A frozen stays, B named-consumer expansion, C selector vocabulary, D related/anchor-neighbours, E internal-only, F retire-the-door}; amendment verbatim "…the door stays frozen for now, with no consumer. Not that the question is closed forever." — acceptance stands, closure claim SUPERSEDED: frozen NOW, expansion face stays OPEN by ruling (`docs/adr-06.md`) |
| 07 | The ranking lane discloses the cap-bite (`SemanticSearchResult.capBite`, tie-channel doctrine) | **Accepted 2026-11-29** — Dan's ruling act verbatim "1. B" over the S6 disclosure priced set {A status quo silent, B tie-channel disclosure, C cap raise (refused at pricing — measured plateau), D trace-only}; six-methods door intact (not an adr-06 expansion — honesty on an existing answer, adr-37 doctrine); M-f34 RED-first, chain 29→30, then mirror (`docs/adr-07.md`) |
