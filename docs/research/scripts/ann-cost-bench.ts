// =============================================================================
// research/scripts/ann-cost-bench.ts — S6 · R3: ANN cost beyond ~10k chunks
// (CPU-only; research receipt, not a fixture — not in any chain)
//
// Measures the COMMITTED semantic-rank face (`rankSemanticCandidates` behind
// `searchSemantic`, api.ts:637) at growing corpus sizes: the SELECT JOIN /
// ORDER BY / LIMIT `SEMANTIC_SEARCH_HARD_CAP` (10 000) side and the Float32
// Array score loop side, at the REAL vector dimension (768 = nomic-embed-
// text:v1.5, settings.ts:29 measured). Vectors are synthetic deterministic
// pseudo-random (scan cost is value-independent); the OLLAMA-TIME face (query
// embed at the real model, cold + warm) is measured in the same process
// against 127.0.0.1:11434 CPU — never GPU. No vault touched: store `:memory:`.
//
// Honest boundaries: seed rows are timed but reported separately (seeding is
// not the query face); the 20 000-row case shows the CAP-BITE face — the cap
// selects 10 000 rows BEFORE scoring (adr-37 ORDER BY makes the selection
// deterministic; rows past the cap never score: a DISCLOSURE face at big
// vaults, not a slowdown face).
// =============================================================================
import { openStore } from '../../../src/store/store.ts';
import { createMuninnApi } from '../../../src/api.ts';
import type { ChunkRecord, EmbeddingRecord } from '../../../src/store/store.ts';

const DIM = 768; // settings.ts:29 — nomic-embed-text:v1.5

function prng(seed: number): () => number {
    let s = seed | 1;
    return (): number => {
        s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
        return s === 0 ? 0.5 : (s & 0xffff) / 0xffff;
    };
}

async function main(): Promise<void> {
    console.log('[ann-cost-bench] CPU-only; store :memory:; dim 768; no vault touched');
    for (const n of [1000, 5000, 10000, 20000]) {
        const store = await openStore(':memory:');
        const rand = prng(42 + n);
        const t0 = process.hrtime.bigint();
        for (let i = 0; i < n; i += 500) {
            const batch = Math.min(500, n - i);
            const chunks: ChunkRecord[] = [];
            const embeds: EmbeddingRecord[] = [];
            for (let j = 0; j < batch; j += 1) {
                const k = i + j;
                const path = `bench/${String((k / 500) | 0)}/n${String(k)}.md`;
                chunks.push({ path, ord: 0, bs: 0, be: 100, vh: `vh${k}`, text: 'bench text', title: '' });
                const floats = new Float32Array(DIM);
                for (let d = 0; d < DIM; d += 1) floats[d] = rand();
                embeds.push({ vh: `vh${k}`, vector: new Uint8Array(floats.buffer), dim: DIM, model_tag: 'synthetic', epoch: 1 });
            }
            store.insertChunks(chunks);
            store.insertEmbeddings(embeds);
        }
        const tSeed = process.hrtime.bigint() - t0;
        const api = createMuninnApi(store, {
            embed: (inputs) => {
                const floats = new Float32Array(DIM);
                for (let d = 0; d < DIM; d += 1) floats[d] = rand();
                return Promise.resolve(inputs.map((i) => ({
                    vh: i.vh, vector: new Uint8Array(floats.buffer), dim: DIM,
                    model_tag: 'synthetic', epoch: 1,
                })));
            },
        });
        let queryMs = 0;
        let hits = -1;
        for (let q = 0; q < 5; q += 1) {
            const tq = process.hrtime.bigint();
            const res = await api.searchSemantic(`bench query ${q}`);
            queryMs += Number(process.hrtime.bigint() - tq) / 1e6;
            hits = res === null ? 0 : res.hits.length;
        }
        const rssMb = (process.memoryUsage().rss / 1048576) | 0;
        console.log(`[ann-cost-bench] rows=${n} seeded=${Number(tSeed) / 1e6}ms searchSemantic×5 avg=${(queryMs / 5).toFixed(1)}ms hits=${hits} rss=${rssMb}MB`);
    }

    const timed = async (label: string, input: string): Promise<string> => {
        const t = process.hrtime.bigint();
        try {
            const res = await fetch('http://127.0.0.1:11434/api/embed', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ model: 'nomic-embed-text:v1.5', input: [input] }),
            });
            const j = await res.json() as { embeddings?: unknown[][]; embedding?: unknown[] };
            const vec = j.embedding !== undefined ? j.embedding
                : (j.embeddings !== undefined && j.embeddings.length > 0 ? j.embeddings[0] : undefined);
            const dt = Number(process.hrtime.bigint() - t) / 1e6;
            const len = vec === undefined ? -1 : vec.length;
            return `[ollama-embed] ${label} ${dt.toFixed(0)}ms dim=${len} (CPU, nomic-embed-text:v1.5)`;
        } catch (e) {
            return `[ollama-embed] ${label} UNMEASURED (${String(e).slice(0, 80)})`;
        }
    };
    console.log(await timed('cold', 'operations registry'));
    console.log(await timed('warm-1', 'operations registry'));
    console.log(await timed('warm-2', 'wiring harness notes'));
}

void main();
