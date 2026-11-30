# Ollama native tool-calling anatomy — sources and measured environment

**Measured locally (2026-11-26):** `GET 127.0.0.1:11434/api/tags` — per-model `capabilities`; models with
`"tools"` include `qwen3.5:4b` (4.7B — the old design's model), `llama3.2:3b` (3.2B), `qwen2.5-coder:3b`,
`qwen3.5:9b`, `ornith:9b`/`ornith-1.5:9b` (qwen35 family), `gemma4:e4b/12b`, `llama3.1:8b`, `qwen3.8:27b`.
Embeddings: `nomic-embed-text(-v1.5,v2-moe)`, `embeddinggemma`. Server binary at `/usr/bin/ollama`.
**Environment caveat for the prototype measurement (measured 2026-11-26):** the 12 GB GPU was held at
10.8 GB by a foreign compute process (pid 53883, not ours — untouched per the trust rule); the prototype
ran CPU-only (`num_gpu: 0`, `num_ctx: 8192`) because of it. Wall-clock numbers below therefore
understate GPU-class throughput; token counts and prefill-reuse counts are not skewed by it.

**Docs (one Tavily pass, 2026-11-26; sources: docs.ollama.com/capabilities/tool-calling, docs.ollama.com/api/chat,
docs.ollama.com/api/openai-compatibility, ollama.com/blog/tool-support 2024-07-25, ollama.com/blog/streaming-tool 2025-05-28,
github ollama/ollama docs/api.md):**

## 1. Anatomy of `/api/chat` with tools (OpenAI-shaped)

Request: `tools: [{type:"function", function:{name, description, parameters:<JSON Schema>}}]`, `stream:false`
or true. Response assistant message: `tool_calls:[{type:"function", function:{index?, name, arguments:<object>}}]`.
Feeding results back: append the assistant message as-is, then one message per result:
`{role:"tool", tool_name:<name>, content:<result string>}`; loop again until a message with no `tool_calls`
(the agent loop per the official multi-turn example). `arguments` arrives parsed; a defensive JSON.parse
for stringified args is cheap insurance (older/edge models may emit JSON text — the parser story below).

## 2. Loop and prefill facts that matter to the latency doctrine

- The official multi-turn example is exactly a while-loop appending assistant+tool messages — one
  conversation, growing prefix. Ollama keeps the model resident (`keep_alive` default 5m) and prompt-cache
  reuses the prefix; per-round `prompt_eval_count` is the direct measurement of reuse (see
  `prototype-findings.md` when run).
- Streaming: accumulate partial `thinking`, `content`, `tool_calls` across chunks, then return them together
  with any tool results (official streaming-tool example).
- The parser (blog, 2025-05-28): prefix-matching parser, handles partial prefixes, falls back to JSON parsing;
  accuracy note — previously models re-emitting their own prior tool call produced spurious extra calls;
  the new parser improves reliability. Some models emit tool calls without the trained prefix.
- **No `tool_choice`** in native or OpenAI-compat endpoint (compatibility table: `tool_choice` unchecked).
  Force-tool behavior must be done by prompt/protocol design (e.g., refusing empty-content rounds), not a
  server knob. Constraint on the design: the client decides "no tool call = done", and a small model that
  forgets to call is a client-policy question (nudge-once policy belongs to the teach layer or the client,
  ratifiable).
- `think` knob: boolean or level ("low"… "max") on thinking models; OpenAI-compat exposes
  `reasoning`/`reasoning_effort`. Relevant to latency: thinking models on small quantization can dominate
  round time; a restart policy may pin `think` per model tier — Dan's act.

## 3. Consequences for the restart doctrine

1. The latency floor "one model turn + N × milliseconds" is honest ONLY against tool-capable models; the
   capability list is a per-model fact the plugin should read from `/api/tags` (`capabilities: ["tools"]`)
   rather than a name-table. Measured: even 3.2B models declare tools — but declaring ≠ using well.
2. Tool schemas (names, descriptions, JSON Schema params) are exactly where the **teach layer** attaches:
   descriptions ARE the recipe payload shaping. The recipe apparatus survives without an op dialect.
3. Malformed/unknown tool → return a machine-readable error as the `role:"tool"` content (the mock in
   `scripts/prototype-tool-loop.mjs` demonstrates the round-trip) — this is the validator seam's
   self-correction loop, no bespoke envelope needed.
4. `notesLike` as a tool description can carry the door's honest label ("ranked, semantic, not freshness")
   and its response carries scores — the per-result disclosure doctrine (D-5) rides this channel for free.

## 4. Dated addendum 2026-11-30 — the 400 face, measured vs local server 0.40.18

`GET /api/version` = `0.40.18`. The REQUEST-wire echo shape (assistant `tool_calls` re-sent in the
next round) is asymmetric between string and object `arguments` — measured at `127.0.0.1:11434`:

- echo `arguments: "{\"a\":2,\"b\":2}"` (STRING — what the streaming fragments accumulate to, the
  OpenAI-COMPAT shape) → **HTTP 400**, body `{"error":"Value looks like object, but can't find
  closing '}' symbol"}` — the whole request dies, the turn gets no transport answer;
- echo `arguments: {"a":2,"b":2}` (OBJECT) → request accepted (the follow-on 500 was CUDA OOM from
  the foreign GPU process, trust-rule territory — a different face).

Consequence for the loop anatomy: the client MUST JSON-parse the accumulated `arguments` fragments
before re-sending the assistant echo — string echoes are the compat endpoint's shape, not native.
Huginn fix landed at `src/chat/turn.ts` (`wireArguments`, malformed class echoes the disclosed empty
object) with H-f45 V10a/b/c RED-FIRST then GREEN; release `0.1.0-test.2` (Huginn root, 2026-11-30).

## 5. Dated addendum 2026-11-30 — the RESPONSE-side native shape, measured vs local server 0.40.18

The live testing report's face (every query: 12 rounds of `reject=… malformed args=0b`, `end=cap`)
traced to `src/chat/turn.ts` `readAssistantStream`: its OpenAI-shape accumulator accepted only
STRING `fn.arguments` fragments (§1 already says responses carry `arguments:<object>`); native
chunks carry the object and the accumulator dropped it → `argumentsJson ''` (0b) → malformed-args
reject → echo → model re-calls → round cap.

Direct stream receipt (CPU-only script vs `127.0.0.1:11434`, `qwen3.5:4b`, one tool): the call rides
ONE whole chunk — `index` ABSENT, `id` PRESENT (`call_gggzjj15`), `function.name` whole,
`typeof arguments === 'object'`, `arguments = {"query":"garden"}`.

Consequence: the stream reader must ride BOTH shapes — string fragments (compat, policed at f45
V1/V2) AND the whole native object (measured; object wins at the seam). Huginn landed at
`readAssistantStream` (`argsObj` accumulation + object-wins mapping) with f45 **V11 RED-FIRST at the
committed pre-fix tree** (V11 canned whole-object chunk → `malformed-args` decision + `{}` echo on
the committed code, measured) then GREEN.
