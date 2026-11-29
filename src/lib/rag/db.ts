import { Pool } from "pg";
import { RAG_CONFIG } from "./config";

const g = globalThis as unknown as { __ragPool?: Pool };

export function pool(): Pool {
  if (!RAG_CONFIG.enabled) throw new Error("DATABASE_URL is not set");
  if (!g.__ragPool) {
    g.__ragPool = new Pool({
      connectionString: RAG_CONFIG.databaseUrl,
      max: 5,
      connectionTimeoutMillis: 5000,
      statement_timeout: 30_000,
    });
    // An idle client losing its connection must not crash the server.
    g.__ragPool.on("error", (err) => console.error("[rag] postgres pool error:", err.message));
  }
  return g.__ragPool;
}

/** pgvector text format: '[0.1,0.2,...]'. */
export function toVector(v: number[]): string {
  return `[${v.join(",")}]`;
}

export const CHUNKS_TABLE = "rag_chunks";
export const META_TABLE = "rag_meta";

export async function ensureBaseSchema(): Promise<void> {
  await pool().query(`
    CREATE EXTENSION IF NOT EXISTS vector;
    CREATE TABLE IF NOT EXISTS ${META_TABLE} (key text PRIMARY KEY, value text NOT NULL);
  `);
}

export interface IndexMeta {
  model?: string;
  dim?: number;
  indexedAt?: string;
  /** Per-track hash of the files the index was built from (see `trackFingerprints`). */
  fingerprints: Record<string, string>;
}

export async function readMeta(): Promise<IndexMeta> {
  const exists = await pool().query<{ t: string | null }>(`SELECT to_regclass($1) AS t`, [META_TABLE]);
  if (!exists.rows[0]?.t) return { fingerprints: {} };
  const { rows } = await pool().query<{ key: string; value: string }>(`SELECT key, value FROM ${META_TABLE}`);
  const m = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const fingerprints: Record<string, string> = {};
  for (const [k, v] of Object.entries(m)) if (k.startsWith("fingerprint:")) fingerprints[k.slice(12)] = v;
  return { model: m.model, dim: m.dim ? Number(m.dim) : undefined, indexedAt: m.indexed_at, fingerprints };
}

export async function chunkCounts(): Promise<Record<string, number> | null> {
  const exists = await pool().query<{ t: string | null }>(`SELECT to_regclass($1) AS t`, [CHUNKS_TABLE]);
  if (!exists.rows[0]?.t) return null;
  const { rows } = await pool().query<{ track: string; n: string }>(
    `SELECT track, count(*) AS n FROM ${CHUNKS_TABLE} GROUP BY track ORDER BY track`,
  );
  return Object.fromEntries(rows.map((r) => [r.track, Number(r.n)]));
}
