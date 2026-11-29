import { RAG_CONFIG } from "./config";
import { chunkCounts, readMeta } from "./db";
import { embedderId } from "./embeddings";
import { TRACK_IDS } from "../types";
import { ReindexBusyError, reindex, trackFingerprints } from "./ingest";
import { invalidateRagState } from "./retrieve";

/**
 * On server start: wait for Postgres, then build the index if it is missing or was built
 * with a different embedding model, and re-index every track whose files changed since
 * the last indexing (added, edited or deleted documents). Runs in the background and never blocks startup.
 */
export async function bootstrapRag(): Promise<void> {
  if (!RAG_CONFIG.enabled || !RAG_CONFIG.indexOnStart) return;

  for (let attempt = 1; attempt <= 30; attempt++) {
    try {
      const [meta, counts] = await Promise.all([readMeta(), chunkCounts()]);
      const total = Object.values(counts ?? {}).reduce((a, b) => a + b, 0);
      if (total > 0 && meta.model === embedderId()) {
        // Tracks whose knowledge files changed since they were indexed (new folders, added or edited docs).
        const current = await trackFingerprints(TRACK_IDS);
        const changed = TRACK_IDS.filter((t) => meta.fingerprints[t] !== current[t]);
        let added = 0;
        if (changed.length) {
          console.log(`[rag] knowledge changed for: ${changed.join(", ")} — re-indexing them`);
          const r = await reindex({ tracks: changed });
          invalidateRagState();
          const before = changed.reduce((n, t) => n + (counts?.[t] ?? 0), 0);
          added = r.chunks - before;
          console.log(`[rag] re-indexed ${r.chunks} chunks from ${r.files} files in ${r.durationMs} ms`);
        }
        console.log(`[rag] index ready: ${total + added} chunks (${meta.model})`);
        return;
      }
      console.log("[rag] index is empty or stale — building it from", RAG_CONFIG.knowledgeDir);
      const r = await reindex();
      invalidateRagState();
      console.log(`[rag] indexed ${r.chunks} chunks from ${r.files} files in ${r.durationMs} ms`);
      return;
    } catch (err) {
      if (err instanceof ReindexBusyError) return; // another instance is doing it
      const msg = err instanceof Error ? err.message : String(err);
      // Only connection-level failures (ECONNREFUSED, "database is starting up", ...) are worth retrying.
      const code = (err as { code?: unknown }).code;
      const transient =
        typeof code === "string" && (/^E[A-Z]+$/.test(code) || code.startsWith("57P") || code.startsWith("08"));
      if (!transient && !/timeout|terminated/i.test(msg)) {
        console.error("[rag] startup indexing failed:", msg);
        return;
      }
      if (attempt === 30) {
        console.error("[rag] startup indexing gave up:", msg);
        return;
      }
      console.warn(`[rag] startup indexing attempt ${attempt} failed (${msg}); retrying in 5 s`);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}
