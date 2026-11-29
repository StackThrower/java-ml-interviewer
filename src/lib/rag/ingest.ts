import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { TRACK_IDS, isTrack, type Track } from "../types";
import { chunkDocument } from "./chunk";
import { RAG_CONFIG } from "./config";
import { CHUNKS_TABLE, META_TABLE, ensureBaseSchema, pool, readMeta, toVector } from "./db";
import { embedderId, getEmbedder } from "./embeddings";

const EXTENSIONS = new Set([".md", ".markdown", ".mdx", ".txt"]);
const MAX_FILE_BYTES = 2 * 1024 * 1024;
/** Arbitrary constant for pg_try_advisory_xact_lock: one reindex at a time across all app instances. */
const REINDEX_LOCK_ID = 727_001;

export class ReindexBusyError extends Error {}

export interface ReindexResult {
  mode: "full" | "partial";
  tracks: Track[];
  files: number;
  chunks: number;
  byTrack: Record<string, number>;
  embedding: { provider: string; model: string; dim: number };
  skipped: string[];
  durationMs: number;
}

interface PendingChunk {
  track: Track;
  source: string;
  heading: string;
  content: string;
}

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  const files: string[] = [];
  for (const e of entries) {
    if (e.name.startsWith(".")) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(full)));
    else if (e.isFile() && EXTENSIONS.has(path.extname(e.name).toLowerCase())) files.push(full);
  }
  return files.sort();
}

/** Indexable files of one track: absolute path plus the source name stored with each chunk. */
async function trackFiles(track: Track): Promise<{ file: string; source: string }[]> {
  const files = await walk(path.join(RAG_CONFIG.knowledgeDir, track));
  return files.map((file) => ({
    file,
    source: path.relative(RAG_CONFIG.knowledgeDir, file).split(path.sep).join("/"),
  }));
}

/** Hash over file names, contents and chunk size: changes whenever a re-chunk would give a different result. */
function fingerprint(entries: { source: string; text: string }[]): string {
  const h = createHash("sha256").update(`chunk=${RAG_CONFIG.chunkChars}\n`);
  for (const e of entries) h.update(e.source).update("\0").update(e.text).update("\0");
  return h.digest("hex");
}

/** Current fingerprint of each track's files, without embedding anything. */
export async function trackFingerprints(tracks: readonly Track[] = TRACK_IDS): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const track of tracks) {
    const entries: { source: string; text: string }[] = [];
    for (const { file, source } of await trackFiles(track)) {
      const stat = await fs.stat(file);
      entries.push({ source, text: stat.size > MAX_FILE_BYTES ? `skipped:${stat.size}` : await fs.readFile(file, "utf8") });
    }
    out[track] = fingerprint(entries);
  }
  return out;
}

/** Reads `<KNOWLEDGE_DIR>/<track>/**` for the requested tracks and chunks every document. */
async function collect(tracks: Track[]) {
  const chunks: PendingChunk[] = [];
  const skipped: string[] = [];
  const fingerprints: Record<string, string> = {};
  let files = 0;

  const top = await fs.readdir(RAG_CONFIG.knowledgeDir, { withFileTypes: true }).catch(() => {
    throw new Error(`Knowledge directory not found: ${RAG_CONFIG.knowledgeDir}`);
  });
  for (const d of top) {
    if (d.isDirectory() && !isTrack(d.name) && !d.name.startsWith(".")) {
      skipped.push(`${d.name}/ (not a track: ${TRACK_IDS.join(", ")})`);
    }
  }

  for (const track of tracks) {
    const seen: { source: string; text: string }[] = [];
    for (const { file, source } of await trackFiles(track)) {
      const stat = await fs.stat(file);
      if (stat.size > MAX_FILE_BYTES) {
        skipped.push(`${source} (larger than 2 MB)`);
        seen.push({ source, text: `skipped:${stat.size}` });
        continue;
      }
      const text = await fs.readFile(file, "utf8");
      seen.push({ source, text });
      const docChunks = chunkDocument(text, RAG_CONFIG.chunkChars);
      if (docChunks.length === 0) {
        skipped.push(`${source} (empty)`);
        continue;
      }
      files++;
      for (const c of docChunks) chunks.push({ track, source, heading: c.heading, content: c.content });
    }
    fingerprints[track] = fingerprint(seen);
  }
  return { chunks, skipped, files, fingerprints };
}

/**
 * Rebuilds the vector index from the knowledge directory.
 * - No `tracks` (or the embedding model changed): full rebuild — the table is dropped and recreated.
 * - With `tracks`: only those tracks' rows are replaced.
 * Embeddings are computed before the transaction, so searches are blocked only for the short write.
 */
export async function reindex(opts: { tracks?: Track[] } = {}): Promise<ReindexResult> {
  const started = Date.now();
  await ensureBaseSchema();

  const embedder = getEmbedder();
  const id = embedderId(embedder);
  const meta = await readMeta();
  const partialRequested = Boolean(opts.tracks?.length);
  const mode: "full" | "partial" = partialRequested && meta.model === id && meta.dim ? "partial" : "full";
  const tracks = mode === "partial" ? [...new Set(opts.tracks)] : [...TRACK_IDS];

  const { chunks, skipped, files, fingerprints } = await collect(tracks);

  // Embed "heading + content" so a chunk keeps the meaning of the section it came from.
  const vectors = await embedder.embed(
    chunks.map((c) => (c.heading ? `${c.heading}\n${c.content}` : c.content)),
    "document",
  );
  const dim = vectors[0]?.length ?? meta.dim ?? 0;
  if (mode === "partial" && vectors.length && dim !== meta.dim) {
    throw new Error(`Embedding dimension changed (${meta.dim} → ${dim}); run a full reindex.`);
  }

  const client = await pool().connect();
  try {
    await client.query("BEGIN");
    const lock = await client.query<{ ok: boolean }>("SELECT pg_try_advisory_xact_lock($1) AS ok", [REINDEX_LOCK_ID]);
    if (!lock.rows[0]?.ok) throw new ReindexBusyError("A reindex is already running.");

    if (mode === "full") {
      if (!dim) throw new Error(`No documents found in ${RAG_CONFIG.knowledgeDir}/<track>/.`);
      await client.query(`DROP TABLE IF EXISTS ${CHUNKS_TABLE}`);
      await client.query(`
        CREATE TABLE ${CHUNKS_TABLE} (
          id         bigserial PRIMARY KEY,
          track      text NOT NULL,
          source     text NOT NULL,
          heading    text NOT NULL DEFAULT '',
          content    text NOT NULL,
          embedding  vector(${dim}) NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
    } else {
      await client.query(`DELETE FROM ${CHUNKS_TABLE} WHERE track = ANY($1)`, [tracks]);
    }

    for (let i = 0; i < chunks.length; i += 100) {
      const batch = chunks.slice(i, i + 100);
      const values: unknown[] = [];
      const rows = batch.map((c, j) => {
        values.push(c.track, c.source, c.heading, c.content, toVector(vectors[i + j]));
        const b = j * 5;
        return `($${b + 1}, $${b + 2}, $${b + 3}, $${b + 4}, $${b + 5}::vector)`;
      });
      await client.query(
        `INSERT INTO ${CHUNKS_TABLE} (track, source, heading, content, embedding) VALUES ${rows.join(", ")}`,
        values,
      );
    }

    if (mode === "full") {
      await client.query(`CREATE INDEX ON ${CHUNKS_TABLE} USING hnsw (embedding vector_cosine_ops)`);
      await client.query(`CREATE INDEX ON ${CHUNKS_TABLE} (track)`);
    }
    const metaRows: [string, string][] = [
      ["model", id],
      ["dim", String(dim)],
      ["indexed_at", new Date().toISOString()],
      ...Object.entries(fingerprints).map(([t, fp]): [string, string] => [`fingerprint:${t}`, fp]),
    ];
    if (mode === "full") await client.query(`DELETE FROM ${META_TABLE} WHERE key LIKE 'fingerprint:%'`);
    await client.query(
      `INSERT INTO ${META_TABLE} (key, value) SELECT * FROM unnest($1::text[], $2::text[])
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
      [metaRows.map((r) => r[0]), metaRows.map((r) => r[1])],
    );
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }

  const byTrack: Record<string, number> = {};
  for (const c of chunks) byTrack[c.track] = (byTrack[c.track] ?? 0) + 1;
  return {
    mode,
    tracks,
    files,
    chunks: chunks.length,
    byTrack,
    embedding: { provider: embedder.provider, model: embedder.model, dim },
    skipped,
    durationMs: Date.now() - started,
  };
}
