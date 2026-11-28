import { RAG_CONFIG } from "./config";

export type EmbedKind = "query" | "document";

export interface Embedder {
  provider: string;
  model: string;
  /** Unit-length vectors, one per input text. */
  embed(texts: string[], kind: EmbedKind): Promise<number[][]>;
}

// ------------------------------------------------------------- local ----
// Runs an ONNX sentence-embedding model in-process with transformers.js.
// The model (~35 MB quantized) is downloaded once into EMBEDDING_CACHE_DIR.

type Extractor = (
  texts: string[],
  opts: { pooling: "mean" | "cls"; normalize: boolean },
) => Promise<{ tolist(): number[][] }>;

const g = globalThis as unknown as { __ragExtractor?: Promise<Extractor> };

function loadExtractor(model: string): Promise<Extractor> {
  g.__ragExtractor ??= (async () => {
    const { pipeline, env } = await import("@huggingface/transformers");
    env.cacheDir = RAG_CONFIG.embeddingCacheDir;
    const started = Date.now();
    const extractor = await pipeline("feature-extraction", model, { dtype: "q8" });
    console.log(`[rag] loaded embedding model ${model} in ${Date.now() - started} ms`);
    return extractor as unknown as Extractor;
  })().catch((err) => {
    g.__ragExtractor = undefined; // allow a retry on the next call
    throw err;
  });
  return g.__ragExtractor;
}

function localEmbedder(model: string): Embedder {
  // BGE models are trained with an instruction prefix on queries (not on documents) and CLS pooling.
  const isBge = /bge/i.test(model);
  const queryPrefix = isBge ? "Represent this sentence for searching relevant passages: " : "";
  const pooling = isBge ? "cls" : "mean";
  return {
    provider: "local",
    model,
    async embed(texts, kind) {
      if (texts.length === 0) return [];
      const extractor = await loadExtractor(model);
      const out: number[][] = [];
      for (let i = 0; i < texts.length; i += 32) {
        const batch = texts.slice(i, i + 32).map((t) => (kind === "query" ? queryPrefix + t : t));
        const tensor = await extractor(batch, { pooling, normalize: true });
        out.push(...tensor.tolist());
      }
      return out;
    },
  };
}

// ------------------------------------------------------------ voyage ----

function voyageEmbedder(model: string): Embedder {
  return {
    provider: "voyage",
    model,
    async embed(texts, kind) {
      if (texts.length === 0) return [];
      if (!RAG_CONFIG.voyageApiKey) throw new Error("VOYAGE_API_KEY is not set");
      const out: number[][] = [];
      for (let i = 0; i < texts.length; i += 128) {
        const res = await fetch("https://api.voyageai.com/v1/embeddings", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${RAG_CONFIG.voyageApiKey}` },
          body: JSON.stringify({ input: texts.slice(i, i + 128), model, input_type: kind }),
          signal: AbortSignal.timeout(60_000),
        });
        if (!res.ok) throw new Error(`Voyage embeddings API error ${res.status}: ${await res.text()}`);
        const data = (await res.json()) as { data: { index: number; embedding: number[] }[] };
        out.push(...data.data.sort((a, b) => a.index - b.index).map((d) => d.embedding));
      }
      return out;
    },
  };
}

let embedder: Embedder | undefined;

export function getEmbedder(): Embedder {
  embedder ??=
    RAG_CONFIG.embeddingProvider === "voyage"
      ? voyageEmbedder(RAG_CONFIG.embeddingModel)
      : localEmbedder(RAG_CONFIG.embeddingModel);
  return embedder;
}

/** Identifies the vector space; an index built with a different value can't be queried. */
export function embedderId(e: Embedder = getEmbedder()): string {
  return `${e.provider}:${e.model}`;
}
