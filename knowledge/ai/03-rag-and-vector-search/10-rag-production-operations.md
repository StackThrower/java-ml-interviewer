# RAG and Vector Search: Operating RAG in production

## Latency budget
Typical steps: query rewriting (optional LLM call), embedding the query (tens of milliseconds), vector and keyword search (milliseconds to tens), reranking (tens to hundreds), and generation (seconds, dominated by output length). Parallelize independent retrievals, cache query embeddings and frequent results, set timeouts so slow retrieval degrades gracefully (answer without context or with a notice), and stream the answer.

## Cost
Embedding costs are mostly one-time at indexing plus re-embedding on changes; generation dominates per-query cost. Reduce with fewer, reranked chunks, prompt caching for static instructions, smaller models for rewriting and routing, and response caching for repeated questions.

## Freshness and re-indexing
Schedule incremental syncs from sources, re-index on document change events, track index build time and document counts, and alert on sync failures. Plan full re-indexing for embedding model or chunking changes (build a new index alongside the old one, then switch).

## Monitoring
Log queries, retrieved chunk IDs and scores, final prompts (with redaction), answers, latency per stage, token usage and user feedback. Watch for queries with low retrieval scores (content gaps), "I don't know" rates, and topics with negative feedback, then add or fix documents.

## Scaling
Vector index memory grows with vectors × dimensions × 4 bytes (float32) plus index overhead; reduce with smaller dimensions, quantization or disk-based indexes. Shard by tenant or collection, replicate for read throughput, and benchmark recall versus latency when tuning ANN parameters.

## Failure handling
If the vector store is down or slow, fall back to keyword search or answer without RAG with a clear caveat; never block the whole product on retrieval.

## Interview questions
- How would you change the embedding model of a live RAG system without downtime?
- What would you monitor in production RAG?
- How do you find gaps in the knowledge base?
