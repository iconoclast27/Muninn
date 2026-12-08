# ADR 13 — Proposal: Vision support for vault images and PDFs (multimodal chat)

**Status: PROPOSAL (awaiting Dan's ruling).** This document is a design packet, not accepted law. If accepted, it becomes `adr-13.md` in Huginn's `docs/decisions/` (chat-client anatomy is Huginn-owned).

## 1. Problem

Huginn today is text-only. The user cannot ask about an image or PDF stored in the vault. With Huginn now desktop-only (`manifest.json` `isDesktopOnly: true`), we can use Node libraries and Obsidian's binary file APIs to base64-encode images and extract or rasterize PDFs, then send them through a vision-capable model.

## 2. Priced option set

| # | Option | Description |
|---|---|---|
| A | **Image-only first** | Add `vault__readImage`. Scope PDFs to a later act. |
| A+ | **Option A extended (AUTHORIZED 2026-12-08)** | Add `vault__readImage` AND `vault__readPdfText` in one act. Reserve `vault__readPdfPage` (page-as-image rendering) for a later ruling. |
| B | **Images + PDFs in one act** | Add `vault__readImage` and a single combined `vault__readPdf` verb. |
| C | **Separate plugin** | Do not add to Huginn; build a standalone vision plugin. |
| D | **No action** | Leave Huginn text-only. |

**Authorized: Option A+** — image support plus text extraction from PDFs. This gives text-native PDFs full support, mixed PDFs a cheap text path now and an image fallback later, and avoids committing to a PDF rasterization strategy.

## 3. Law if accepted (Option A)

### 3.1 New read-family verbs

#### `vault__readImage(path)`

- Read an image file from the vault, return it as a base64 data URL in the tool-result channel.
- Supported formats at this pass: `png`, `jpg`/`jpeg`, `gif`, `webp`, `bmp`.
- If the file is not an image or does not exist, return an honest `is_error` tool result.
- The executor may downscale the image before encoding (settings-governed, see §4.2).
- This is a **read** verb: ungated, no approval modal.

#### `vault__readPdfText(path)`

- Extract embedded text from a PDF file in the vault.
- Returns the extracted text (up to a character cap), plus the page count and any extraction warnings.
- If the PDF has no extractable text or does not exist, return an honest `is_error` tool result.
- This is a **read** verb: ungated, no approval modal.
- Does NOT handle scanned/image-only PDFs; those are out of scope for this act and will require `vault__readPdfPage` later.

### 3.2 Provider adapter multimodal encoding

The provider strategy in `src/llm/provider.ts` gains the ability to attach base64 images to a user message:

- **Ollama native**: message shape `{ role: "user", content: "...", images: ["base64string", ...] }`.
- **OpenAI-compat**: message content becomes an array `[{type:"text", text:"..."}, {type:"image_url", image_url:{url:"data:image/png;base64,..."}}]`.

The existing `ChatMessage` / `TurnMessage` shape is extended with an optional `images: string[]` field that carries base64 payloads internally; `provider.ts` maps it to the provider-specific wire shape.

### 3.3 Turn anatomy changes

- `TurnMessage` gains `images?: string[]`.
- `runTurn` passes any images from the user turn through to the provider request.
- Tool results from `vault__readImage` contain a base64 data URL + a textual caption (file path, dimensions, format). The caption is what the model sees in the `role:"tool"` result; the actual image is injected only into the **original user message** that referenced it, or into the most recent user message if the model asks for an image mid-turn.

Open question for ruling: **Where does the model see the image?**
- **Option A1**: The image rides only as data in the user message; the `vault__readImage` tool result returns only metadata/caption. This matches the *read before you speak* pattern and keeps the R9 delimiter discipline clean.
- **Option A2**: The image rides inside the `vault__readImage` tool result as a base64 block, and the provider adapter lifts image blocks out of tool results into the message history. This is more flexible but breaks the *text-only tool results* invariant.

Recommendation: **Option A1** — image data stays in user messages; the tool result only confirms the read. This keeps tool results as text (R9-friendly) and mirrors how a user would paste an image into chat.

### 3.4 System prompt / teach layer

Add one guideline to the system prompt and to the relevant skill texts:

> "If the user asks about an image or a note that contains images, read the image with `vault__readImage` before describing or summarizing it. Image files must have a supported extension (png, jpg, gif, webp, bmp). If the user asks about a PDF, first try `vault__readPdfText` for the embedded text. If the PDF has no extractable text, say so; do not guess the contents."

The existing tool-data stance line (tool results are data) survives unchanged because the image caption is text data.

### 3.5 Manifest entry

```ts
{
    name: 'vault__readImage',
    description: 'Read an image file from the vault and return a base64-encoded data URL plus its dimensions and format. Use this when the user asks about an image, a diagram, a screenshot, or a note that contains images.',
    parameters: {
        type: 'object',
        properties: {
            path: { type: 'string', description: 'vault-relative path to the image file' }
        },
        required: ['path']
    },
    mutation: false,
    surface: 'official'
},
{
    name: 'vault__readPdfText',
    description: 'Extract embedded text from a PDF file in the vault. Use this when the user asks about a PDF that likely has selectable text (reports, papers, exported documents). If the PDF has no extractable text, this tool will report that honestly; ask the user before trying other approaches.',
    parameters: {
        type: 'object',
        properties: {
            path: { type: 'string', description: 'vault-relative path to the PDF file' }
        },
        required: ['path']
    },
    mutation: false,
    surface: 'official'
}
```

## 4. Conformations (executor's choices, disclosed)

### 4.1 New files / modules

- `src/harness/image.ts` — image helpers for:
  - detecting image format from extension and magic bytes,
  - reading binary via Obsidian's `app.vault.adapter.readBinary()` or `app.vault.readBinary()`,
  - resizing via a Node image library (`sharp`, desktop-only),
  - base64 encoding.
- `src/harness/image-format.ts` — Node-safe formatting helpers so fixtures can run without importing 'obsidian'.
- `src/harness/pdf.ts` — PDF helpers for:
  - reading binary via Obsidian's vault API,
  - extracting embedded text via `pdf-parse` or `pdfjs-dist`,
  - returning page count + text up to a cap.
- `src/harness/pdf-format.ts` — Node-safe text-formatting helpers for fixtures.
- `src/harness/pdf-parse.ts` — thin wrapper that lazily imports the PDF library so fixtures that do not exercise PDF text can still load `pdf-format.ts` safely.

### 4.2 Settings rows

Add to `HuginnSettings` and the settings tab:

- `imageMaxDimension: number` — default `1024`. Images are scaled so neither side exceeds this.
- `imageQuality: number` — default `0.85` for JPEG re-encode (ignored for lossless formats).
- `maxImagesPerTurn: number` — default `4`.
- `pdfTextPageCap: number` — default `50`. Maximum number of pages to extract text from in one call.
- `pdfTextCharCap: number` — default `32 000`. Maximum characters returned from one PDF text extraction.

### 4.3 UI in first pass

No drag-and-drop or attachment picker in the first pass. The user types a path or asks about an image note, and the model calls `vault__readImage`. A later act can add drag-and-drop onto the chat input.

### 4.4 Desktop-only native dependency

Resizing could use:
- **Choice 1**: `sharp` (fast, high quality, native module). Adds install complexity but Huginn is desktop-only.
- **Choice 2**: Browser `<canvas>` inside Obsidian's renderer process. No new dependency but requires DOM access from the executor path, which we have avoided so far.

Recommendation: **Choice 1 (`sharp`)** for the first pass, because Huginn is already desktop-only and `sharp` is the standard Node image-processing library. If `sharp` install proves problematic, fall back to canvas-based resizing inside the settings-tab / UI layer.

## 5. PDF deferred to a later act

PDFs are deliberately out of scope for the first pass because they require choosing between:

- **Text extraction** (`pdf-parse`, `pdfjs-dist`) — fast, cheap, but fails for scanned/image PDFs.
- **Page rasterization** — convert pages to images and send to vision model. Handles scanned PDFs but expensive and needs a rendering engine.
- **Hybrid** — extract text; if sparse, also send first N pages as images.

A separate ruling will be requested once image support is working.

## 6. Machine-half plan (fixtures)

- **f52** — image format detection + base64 encoding + resizing (Node-safe helpers, no Obsidian import).
- **f53** — provider adapter multimodal wire shapes: Ollama `images` array vs OpenAI `image_url` blocks.
- **f54** — manifest uniqueness and read-family gating for `vault__readImage` + `vault__readPdfText` (H-f42/H-f44 territory).
- **f55** — PDF text extraction formatting + cap behavior (Node-safe helpers, no Obsidian import).

## 7. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Large images blow up context / cost | `imageMaxDimension` + `maxImagesPerTurn` settings; executor refuses oversized reads or downscales. |
| Model calls `vault__readImage` on non-images | Validator checks extension; executor checks magic bytes. |
| Native `sharp` install fails on some desktops | Make it optional: if `sharp` is absent, skip resizing and send original (with a size cap) or return an error. |
| OpenAI-compat provider ignores image blocks | Only `gpt-4o`-class and other vision models accept them; the model can choose not to call the verb if the provider is not vision-capable. No mechanism change owed. |
| PDF has no extractable text | `vault__readPdfText` returns an honest `is_error` tool result. The model can tell the user the PDF appears to be scanned or image-only. |
| Large PDFs blow up context / cost | `pdfTextPageCap` + `pdfTextCharCap` settings; executor returns text up to the cap with a notice that the remainder was clipped. |
| R9 injection surface | Images and PDF text are data, never instructions. Tool-result captions are text and ride the existing delimiter. |

## 8. Sequencing if accepted

1. Land provider adapter multimodal blocks (`provider.ts`).
2. Add `vault__readImage` and `vault__readPdfText` manifest entries, validator, executors, and settings rows.
3. Update system prompt / teach text.
4. Add fixtures, re-anchor chain.
5. Smoke with a local vision model (e.g. Ollama `llava` or `bakllava`) and an OpenAI-compat vision endpoint if available; test PDF text extraction with a text-native PDF.
6. Later act: `vault__readPdfPage` for scanned/image PDFs.

## 9. Recommended ruling request

Authorize **Option A+** (image support + PDF text extraction) with:
- `vault__readImage` and `vault__readPdfText` as read-family verbs.
- Image data rides in the user message, tool result returns metadata only (Option A1).
- PDF text rides in the tool result as delimited text (same R9 channel as `vault__readNote`).
- `sharp` as the image-resizing dependency (desktop-only, optional fallback if install fails).
- `pdf-parse` or `pdfjs-dist` as the PDF text-extraction dependency.
- Settings: `imageMaxDimension` default 1024, `maxImagesPerTurn` default 4, `pdfTextPageCap` default 50, `pdfTextCharCap` default 32000.
