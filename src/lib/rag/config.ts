import path from "node:path";

function num(name: string, fallback: number): number {
  const v = Number(process.env[name]);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

export const RAG_CONFIG = {
  /** RAG is on only when a database is configured. Without it the interview runs exactly as before. */
  enabled: Boolean(process.env.DATABASE_URL),
  databaseUrl: process.env.DATABASE_URL ?? "",
  knowledgeDir: path.resolve(/*turbopackIgnore: true*/ process.env.KNOWLEDGE_DIR ?? "knowledge"),

  /** "local" runs an ONNX model in-process (no API key); "voyage" calls the Voyage AI embeddings API. */
  embeddingProvider: (process.env.EMBEDDING_PROVIDER ?? "local").toLowerCase() as "local" | "voyage",
  embeddingModel:
    process.env.EMBEDDING_MODEL ??
    ((process.env.EMBEDDING_PROVIDER ?? "local").toLowerCase() === "voyage"
      ? "voyage-3.5-lite"
      : "Xenova/bge-small-en-v1.5"),
  embeddingCacheDir: path.resolve(/*turbopackIgnore: true*/ process.env.EMBEDDING_CACHE_DIR ?? path.join(".cache", "transformers")),
  voyageApiKey: process.env.VOYAGE_API_KEY ?? "",

  /** Chunks retrieved per query and the most reference text added to one prompt. */
  topK: num("RAG_TOP_K", 3),
  maxContextChars: num("RAG_MAX_CONTEXT_CHARS", 3500),
  /** Cosine similarity below this is treated as irrelevant. */
  minScore: Number(process.env.RAG_MIN_SCORE ?? 0.45),
  /** A slow retrieval is skipped so a voice turn never waits on it for long. */
  timeoutMs: num("RAG_TIMEOUT_MS", 2500),

  chunkChars: num("RAG_CHUNK_CHARS", 1200),
  /** Bearer token required by the ingestion endpoints. Unset = open (local development only). */
  adminToken: process.env.RAG_ADMIN_TOKEN ?? "",
  /** Build the index at server start when it is empty. */
  indexOnStart: process.env.RAG_INDEX_ON_START !== "false",
};
