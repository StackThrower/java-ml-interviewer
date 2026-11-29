# RAG and Vector Search: Hybrid search and reranking

## Why hybrid
Dense (embedding) retrieval captures meaning and paraphrases but can miss exact tokens: product codes, error messages, names, acronyms, rare terms. Sparse keyword retrieval (BM25) excels at exact matches but misses synonyms. Combining both improves recall across query types.

## BM25
Ranks documents by term frequency (with saturation), inverse document frequency (rare terms weigh more) and document length normalization. Fast, explainable, and needs no training; available in Elasticsearch, OpenSearch, PostgreSQL full-text search variants, and libraries.

## Fusing results
- **Reciprocal rank fusion (RRF):** score = Σ 1 / (k + rank) across result lists (k around 60). Simple, robust, and doesn't require comparable scores.
- **Weighted score combination:** normalize scores and combine with tuned weights.
Learned sparse models (SPLADE) give keyword-style retrieval with learned term expansion.

## Reranking
First-stage retrieval optimizes speed over many documents; a reranker optimizes precision over a short candidate list (for example, top 50 → top 5). Cross-encoders read the query and document together and score relevance much more accurately than bi-encoder embeddings, but are too slow for the whole corpus. Options: hosted rerank APIs, open cross-encoder models (BGE reranker, ms-marco models), or an LLM judging relevance. Reranking typically gives one of the largest quality gains in RAG.

## Query-side improvements
Query rewriting (turn a follow-up "what about refunds?" into a standalone question using conversation history), multi-query expansion (several phrasings, merged), HyDE (embed a hypothetical answer), and decomposition of multi-part questions into sub-queries.

## Interview questions
- Why does pure vector search miss queries like "ERR_4021"?
- How does reciprocal rank fusion work?
- Why not use a cross-encoder for all documents?
