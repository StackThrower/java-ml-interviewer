# RAG and Vector Search: RAG architecture end to end

## What RAG is
Retrieval-augmented generation fetches relevant information from an external knowledge source at query time and includes it in the prompt, so the model answers from current, private, citable data instead of only its training.

## Indexing pipeline (offline)
1. **Ingest** documents from sources (wikis, PDFs, tickets, databases), with metadata (source, date, owner, permissions).
2. **Parse and clean:** extract text, preserve structure (headings, tables), remove boilerplate.
3. **Chunk** into retrievable passages.
4. **Embed** each chunk (often with its title or heading path for context).
5. **Store** vectors, text and metadata in a vector index (pgvector, OpenSearch, Elasticsearch, Qdrant, Weaviate, Pinecone, Milvus), often with a keyword index too.
Re-index incrementally when documents change, and delete chunks of removed documents.

## Query pipeline (online)
1. Optionally rewrite the query (clarify, expand, add conversation context).
2. Retrieve candidates: vector search, keyword search (BM25), or both (hybrid), with metadata filters (tenant, permissions, date).
3. Rerank candidates with a cross-encoder or LLM and keep the top few.
4. Build the prompt with instructions, retrieved chunks (tagged with sources) and the question.
5. Generate the answer with citations; optionally verify grounding.

## Why RAG instead of fine-tuning
Knowledge updates without retraining, answers can cite sources, access control can be enforced per user at retrieval time, and hallucination drops when the model is told to answer only from context.

## Failure points
Bad parsing, poor chunking, retrieval misses (the answer exists but isn't retrieved), irrelevant context distracting the model, the model ignoring or contradicting context, and stale indexes. Evaluate retrieval and generation separately to locate problems.

## Interview questions
- Walk me through a RAG system you would build for internal docs.
- Why evaluate retrieval separately from generation?
- How do you handle document permissions in RAG?
