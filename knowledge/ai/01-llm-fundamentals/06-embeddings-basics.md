# LLM Fundamentals: Embeddings for AI applications

## What they are
An embedding model maps text (or images) to a fixed-length vector so that semantically similar inputs are close in vector space. Unlike generative LLMs, embedding models output vectors, not text. Typical dimensions are 256 to 3,072.

## Uses
Semantic search and RAG retrieval, clustering and topic discovery, deduplication, classification with few labels (nearest neighbors or a small classifier on embeddings), recommendations, and anomaly detection.

## Similarity
Cosine similarity, or the dot product of normalized vectors, is standard. Scores are only comparable within one model; a threshold tuned for one model doesn't transfer to another. Some models expect different prefixes or input types for queries versus documents; use them, since they affect quality.

## Choosing an embedding model
Consider retrieval quality on your own data (build a test set of queries with known relevant documents), language and domain coverage, maximum input length, dimension (storage and speed), latency and cost, and hosting (API versus local open models like BGE, E5 or GTE). Public benchmarks (MTEB) are a starting point, not the final answer.

## Operational concerns
Changing the embedding model requires re-embedding the entire corpus, because vectors from different models aren't compatible; record the model ID with the index. Batch embedding requests for throughput, cache embeddings of unchanged documents, and normalize text consistently. Matryoshka-trained models allow truncating vectors to fewer dimensions to save storage.

## Limits
Embeddings capture topical similarity well but can miss exact identifiers, negation, numbers and rare terms; combining them with keyword search (hybrid search) covers those cases.

## Interview questions
- Why can't you mix vectors from two embedding models in one index?
- How would you evaluate an embedding model for your domain?
- Why might semantic search miss a query for an exact error code?
