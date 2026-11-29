// =============================================================================
// Muninn — F34: the ranking lane discloses the cap-bite (ADR 07) — RED fixture
// src/fixtures/f34.ts
//
// Authored from docs/decisions/adr-07.md (Accepted 2026-11-29 — Dan's ruling act
// verbatim "1. B" over the S6 disclosure priced set {A status quo silent, B
// tie-channel disclosure, C cap raise (refused at pricing — measured plateau),
// D trace-only}), NOT from observed behavior (ADR-10). Assertions enter through
// the public door only (ADR-7).
//
// RED-FIRST, earned at the committed door at HEAD c0a80d6: the `capBite` KEY is
// absent on the door's answer (measured src/api.ts:50 area) — every leg answers
// `undefined` (runtime verdict lines, exit 1) and turns green when the door
// stamps the field (P-S6a–P-S6c). No first-green guard: each leg names its
// expectation against the adr-07 law text.
//
// Cost, measured 2026-11-29 (seed-probe against the committed rank face, small
// dim, :memory:): 10 001 rows seed ~1.3 s, query at cap ~104 ms — the three
// stores below stay inside a sane `npm run fixtures` pass. Fake vectors are
// small-dim (8); no vault touched (:memory: only), CPU-only, Ollama never
// called.
// =============================================================================

import { openStore, type Store, type ChunkRecord, type EmbeddingRecord } from '../store/store.ts';
import { createMuninnApi, type Reindexer, type EmbedClient } from '../api.ts';

const DIM = 8;
const MODEL_TAG = 'fixture/probe';
const HARD_CAP = 10000; // mirror of api.ts SEMANTIC_SEARCH_HARD_CAP (measured api.ts:621 at HEAD c0a80d6; re-anchor if the constant moves)

let failures = 0;
function check(name: string, cond: boolean, detail?: string): void {
    if (cond) {
        console.log(`  PASS  ${name}`);
    } else {
        failures++;
        console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
    }
}

function oneHot(dim: number): Uint8Array {
    const floats = new Float32Array(DIM);
    floats[dim] = 1;
    return new Uint8Array(floats.buffer);
}

async function seedRows(store: Store, n: number): Promise<void> {
    const chunks: ChunkRecord[] = [];
    const embeds: EmbeddingRecord[] = [];
    for (let i = 0; i < n; i++) {
        const path = `notes/n-${String(i).padStart(5, '0')}.md`;
        const vh = String(i).padStart(16, '0');
        chunks.push({
            path, ord: 0, bs: 0, be: 120, vh,
            text: `probe note ${i} with steady filler text for the store.`,
            title: path,
        });
        embeds.push({ vh, vector: oneHot(i % DIM), dim: DIM, model_tag: MODEL_TAG, epoch: 1 });
    }
    store.insertChunks(chunks);
    store.insertEmbeddings(embeds);
}

class FakeEmbedClient {
    async embed(inputs: { vh: string; text: string }[]): Promise<EmbeddingRecord[] | null> {
        return inputs.map((i) => ({
            vh: i.vh,
            vector: oneHot(0),
            dim: DIM,
            model_tag: MODEL_TAG,
            epoch: 1,
        }));
    }
}

const noopReindexer: Reindexer = (opts: {
    store: Store;
    embedClient: EmbedClient | null;
    onProgress?: unknown;
}) => Promise.resolve(null);

async function main(): Promise<void> {
    console.log('[F34] the ranking lane discloses the cap-bite (contract: adr-07.md)');
    const client = new FakeEmbedClient();

    // R1 — below-cap: exact select, nothing to mark.
    const storeSmall = await openStore(':memory:');
    await seedRows(storeSmall, 3);
    const apiSmall = createMuninnApi(storeSmall, client, noopReindexer);
    const sSmall = await apiSmall.searchSemantic('probe query');
    check('R1 below-cap store answers capBite false',
        sSmall !== null && sSmall.capBite === false,
        sSmall === null ? 'null answer' : JSON.stringify({ capBite: sSmall.capBite }));

    // R2 — exactly AT cap: select FULL but no row proved dropped — the honest
    //      mark of a POSSIBLE bite (adr-37 doctrine). Pins the >= semantics.
    const storeCap = await openStore(':memory:');
    await seedRows(storeCap, HARD_CAP);
    const apiCap = createMuninnApi(storeCap, client, noopReindexer);
    const sCap = await apiCap.searchSemantic('probe query');
    check('R2 select full at the cap answers capBite true (possible-bite mark)',
        sCap !== null && sCap.capBite === true,
        sCap === null ? 'null answer' : JSON.stringify({ capBite: sCap.capBite }));

    // R3/R4 — over cap: rows past the (path, ord) window never scored; the
    //      answer rides the window and says so; the answer face is still the
    //      k=20 slice, not the whole store.
    const storeOver = await openStore(':memory:');
    await seedRows(storeOver, HARD_CAP + 1);
    const apiOver = createMuninnApi(storeOver, client, noopReindexer);
    const sOver = await apiOver.searchSemantic('probe query');
    check('R3 over-cap store answers capBite true',
        sOver !== null && sOver.capBite === true,
        sOver === null ? 'null answer' : JSON.stringify({ capBite: sOver.capBite }));
    check('R4 the over-cap answer is the k=20 window, disclosed as a bite',
        sOver !== null && sOver.capBite === true && sOver.hits.length === 20,
        sOver === null ? 'null answer' : JSON.stringify({ hits: sOver.hits.length }));

    console.log(failures === 0
        ? '[F34] VERDICT: GREEN'
        : `[F34] VERDICT: RED — ${failures} failure(s)`);
    process.exit(failures === 0 ? 0 : 1);
}

main();
