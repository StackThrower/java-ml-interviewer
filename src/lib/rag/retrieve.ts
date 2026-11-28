import type { Track } from "../types";
import { RAG_CONFIG } from "./config";
import { CHUNKS_TABLE, pool, readMeta, toVector } from "./db";
import { embedderId, getEmbedder } from "./embeddings";

export interface RetrievedChunk {
  id: number;
  source: string;
  heading: string;
  content: string;
  score: number;
}

// Whether the index exists and matches the configured embedder, cached briefly so
// every interview turn doesn't re-check it.
let readyCache: { at: number; ready: boolean } | undefined;
let warned = false;

export function invalidateRagState(): void {
  readyCache = undefined;
}

async function indexReady(): Promise<boolean> {
  if (readyCache && Date.now() - readyCache.at < 30_000) return readyCache.ready;
  const meta = await readMeta();
  const ready = meta.model === embedderId();
  if (!ready && meta.model && !warned) {
    warned = true;
    console.warn(`[rag] index was built with ${meta.model} but ${embedderId()} is configured — reindex to use RAG.`);
  }
  readyCache = { at: Date.now(), ready };
  return ready;
}

/** Nearest chunks for each query within one track, merged and de-duplicated. */
export async function search(track: Track, queries: string[], k = RAG_CONFIG.topK): Promise<RetrievedChunk[]> {
  const qs = queries.map((q) => q.trim()).filter(Boolean);
  if (!RAG_CONFIG.enabled || qs.length === 0 || !(await indexReady())) return [];

  const vectors = await getEmbedder().embed(qs, "query");
  const best = new Map<number, RetrievedChunk>();
  for (const v of vectors) {
    const { rows } = await pool().query<RetrievedChunk>(
      `SELECT id, source, heading, content, 1 - (embedding <=> $1::vector) AS score
         FROM ${CHUNKS_TABLE}
        WHERE track = $2
        ORDER BY embedding <=> $1::vector
        LIMIT $3`,
      [toVector(v), track, k],
    );
    for (const r of rows) {
      const score = Number(r.score);
      if (score < RAG_CONFIG.minScore) continue;
      const prev = best.get(Number(r.id));
      if (!prev || prev.score < score) best.set(Number(r.id), { ...r, id: Number(r.id), score });
    }
  }
  return [...best.values()].sort((a, b) => b.score - a.score);
}

/** Formats chunks as numbered notes, highest score first, within the character budget. */
export function formatReference(chunks: RetrievedChunk[], maxChars = RAG_CONFIG.maxContextChars): string {
  const parts: string[] = [];
  let used = 0;
  for (const c of chunks) {
    const label = c.heading ? `${c.source} › ${c.heading}` : c.source;
    const entry = `[${parts.length + 1}] (${label})\n${c.content}`;
    if (used + entry.length > maxChars) {
      if (parts.length === 0) parts.push(entry.slice(0, maxChars));
      break;
    }
    parts.push(entry);
    used += entry.length + 2;
  }
  return parts.join("\n\n");
}

/**
 * Retrieval that never breaks the interview: any error or a slow response yields "".
 * The embedding call keeps running after a timeout, so a cold model load warms up for the next turn.
 */
export async function retrieveReference(track: Track, queries: string[], maxChars?: number): Promise<string> {
  if (!RAG_CONFIG.enabled) return "";
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<RetrievedChunk[]>((resolve) => {
    timer = setTimeout(() => {
      console.warn(`[rag] retrieval took longer than ${RAG_CONFIG.timeoutMs} ms — continuing without it`);
      resolve([]);
    }, RAG_CONFIG.timeoutMs);
  });
  try {
    const chunks = await Promise.race([
      search(track, queries).catch((err) => {
        console.warn("[rag] retrieval failed:", err instanceof Error ? err.message : err);
        return [];
      }),
      timeout,
    ]);
    return formatReference(chunks, maxChars);
  } finally {
    clearTimeout(timer);
  }
}
