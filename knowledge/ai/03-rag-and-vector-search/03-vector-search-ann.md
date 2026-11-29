# RAG and Vector Search: Vector search and approximate nearest neighbor indexes

## Exact vs approximate search
Exact (brute-force) k-NN compares the query to every vector: perfectly accurate, O(n) per query, fine up to perhaps hundreds of thousands of vectors with good hardware. Approximate nearest neighbor (ANN) indexes trade a small recall loss for big speed gains at scale.

## HNSW
Hierarchical navigable small world graphs connect each vector to neighbors across layers; search greedily walks from coarse upper layers to the dense bottom layer. Excellent recall-latency trade-off and supports incremental inserts, but uses a lot of memory and builds slowly. Key parameters: `M` (connections per node), `ef_construction` (build quality), and `ef_search` (query-time breadth; higher means better recall and slower queries).

## IVF
Inverted file indexes cluster vectors (k-means) into lists; a query searches only the nearest `nprobe` clusters. Faster to build and lighter than HNSW; recall depends on `nprobe`. Often combined with product quantization (IVF-PQ), which compresses vectors into short codes to fit billions in memory, at some accuracy cost. DiskANN-style indexes keep most data on SSD.

## Distance metrics
Cosine similarity, dot product (equal to cosine on normalized vectors) and Euclidean distance. Use the metric the embedding model was trained for.

## Filtering
Real queries filter by metadata (tenant, permissions, date). Post-filtering after ANN can return too few results when filters are selective; pre-filtering or filter-aware indexes handle this better. Check how your database implements filtered search.

## Choosing a vector store
pgvector (keeps vectors next to relational data, transactional, good up to millions of vectors with HNSW), search engines with vector support (Elasticsearch, OpenSearch) for hybrid search, or dedicated vector databases (Qdrant, Weaviate, Milvus, Pinecone) for very large scale and advanced features. Consider operations, filtering, hybrid search support, cost and existing infrastructure.

## Interview questions
- How does HNSW work, and which parameter trades recall for latency?
- When is brute-force search good enough?
- Why can metadata filtering break ANN recall?
