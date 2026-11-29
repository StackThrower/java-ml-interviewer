# Deep Learning: Embeddings and representation learning

## Embeddings
An embedding maps discrete or complex items (words, users, products, images, documents) to dense vectors where geometric closeness reflects similarity. Embedding layers are lookup tables trained with the rest of the network.

## Word and sentence embeddings
Word2vec (skip-gram and CBOW with negative sampling) and GloVe learn static word vectors from co-occurrence; they capture analogies but give one vector per word regardless of context. Contextual models (ELMo, BERT) produce context-dependent token representations. Sentence embedding models (Sentence-BERT, E5, BGE, GTE and commercial embedding APIs) are trained with contrastive objectives so that semantically similar texts are close, which powers semantic search, clustering, deduplication and RAG retrieval.

## Contrastive learning
Pull positive pairs together and push negatives apart (InfoNCE loss). Positives can be augmented views of the same image (SimCLR), image-caption pairs (CLIP, enabling zero-shot classification and cross-modal search), or query-document pairs. In-batch negatives and hard negative mining improve quality.

## Similarity and normalization
Cosine similarity (or dot product on L2-normalized vectors) is the common measure. Use the same model for queries and documents, and respect any model-specific prefixes (for example, "query:" and "passage:"). Matryoshka embeddings can be truncated to fewer dimensions with small quality loss, saving storage.

## Recommendation embeddings
Matrix factorization and two-tower models learn user and item embeddings from interactions; retrieval uses approximate nearest neighbor search, followed by a ranking model.

## Evaluating embeddings
Benchmarks like MTEB give a broad view, but evaluate on your own domain: recall@k on labeled query-document pairs, clustering quality, or downstream task performance.

## Interview questions
- Why are contextual embeddings better than word2vec for search?
- How is CLIP trained and what does it enable?
- How would you choose an embedding model for a RAG system?
