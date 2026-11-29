// research/scripts/stream-accum-bench.mjs — S7 · R7: `stream: true` partial accumulation
// CPU-only, real Ollama at 127.0.0.1:11434. Does a streaming /api/chat answer arrive as
// usable incremental NDJSON (per-delta `message.content`), and how fast do deltas land?
// Research receipt, no chain, no vault. Model: the design chat model if present, else the
// first model the box has; tiny prompt so the pass is cheap.
const base = 'http://127.0.0.1:11434';
const models = (await fetch(`${base}/api/tags`).then((r) => r.json())).models.map((m) => m.name);
const chatModel = models.includes('qwen3.5:4b') ? 'qwen3.5:4b' : models[0];
console.log(`[stream-accum] model=${chatModel} (of ${models.length} on box)`);
const t0 = Date.now();
const res = await fetch(`${base}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
        model: chatModel,
        messages: [{ role: 'user', content: 'Reply with exactly: ALPHA BRAVO CHARLIE' }],
        options: { num_gpu: 0 }, // CPU-forced PER REQUEST (trust rule: research CPU-only; server config untouched)
        stream: true,
    }),
});
console.log(`[stream-accum] status=${res.status} bodyConsumed=${res.bodyConsumed} bodyUsed=${res.bodyUsed}`);
const reader = res.body.getReader();
const decoder = new TextDecoder();
let raw = '';
let deltas = [];
while (true) {
    const chunk = await reader.read();
    if (chunk.value === undefined) break;
    raw += decoder.decode(chunk.value, { done: true });
    const parts = raw.split('\n');
    raw = parts.pop();
    for (const line of parts) {
        if (line.length === 0) continue;
        const j = JSON.parse(line);
        deltas.push({ tMs: Date.now() - t0, done: j.done === true, len: (j.message?.content ?? '').length });
    }
    if (raw.length === 0 && deltas.some((d) => d.done)) break;
}
console.log(`[stream-accum] ${deltas.length} NDJSON deltas, first content delta at ${deltas.find((d) => d.len > 0)?.tMs ?? -1}ms, total ${Date.now() - t0}ms, monotonic arrival=${deltas.every((d, i) => i === 0 || d.tMs >= deltas[i - 1].tMs)}`);
