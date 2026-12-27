// =============================================================================
// Muninn — Sidebar Search State
// src/ui/search-state.ts
//
// Serializable state for the Muninn search view. Kept free of Obsidian
// dependencies so it can be unit-tested in Node fixtures.
// =============================================================================

import type { Hit } from '../api.ts';

// R11 (docket, Dan's word 2026-12-27): the sidebar answers semantic only —
// lexical retrieval is Huginn's. The mode face is gone, not defaulted.
export interface MuninnSearchState extends Record<string, unknown> {
    query: string;
    hits: Hit[];
}

export function emptySearchState(): MuninnSearchState {
    return { query: '', hits: [] };
}

function isHit(v: unknown): v is Hit {
    if (v === null || typeof v !== 'object') return false;
    const h = v as Record<string, unknown>;
    return typeof h.path === 'string' && typeof h.ord === 'number';
}

export function sanitizeSearchState(raw: unknown): MuninnSearchState | null {
    if (raw === null || typeof raw !== 'object') return null;
    const r = raw as Record<string, unknown>;
    const out = emptySearchState();

    if (typeof r.query === 'string') {
        out.query = r.query;
    }

    // A stale persisted state may carry a mode key; it is dropped, never restored.
    if (Array.isArray(r.hits)) {
        out.hits = r.hits.filter(isHit);
    }

    return out;
}
