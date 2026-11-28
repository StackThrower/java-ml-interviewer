import { RAG_CONFIG } from "./config";
import { chunkCounts, readMeta } from "./db";
import { embedderId } from "./embeddings";

export interface RagStatus {
  enabled: boolean;
  embedding?: string;
  indexedWith?: string;
  indexedAt?: string;
  chunks?: Record<string, number>;
  /** The index exists and was built with the configured embedder. */
  ready?: boolean;
  error?: string;
}

export async function ragStatus(): Promise<RagStatus> {
  if (!RAG_CONFIG.enabled) return { enabled: false };
  const embedding = embedderId();
  try {
    // Health is polled by the setup screen, so a down database must not stall it.
    const [meta, chunks] = await Promise.race([
      Promise.all([readMeta(), chunkCounts()]),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("database did not respond")), 2000)),
    ]);
    return {
      enabled: true,
      embedding,
      indexedWith: meta.model,
      indexedAt: meta.indexedAt,
      chunks: chunks ?? {},
      ready: Boolean(chunks && meta.model === embedding),
    };
  } catch (err) {
    return { enabled: true, embedding, ready: false, error: err instanceof Error ? err.message : String(err) };
  }
}
