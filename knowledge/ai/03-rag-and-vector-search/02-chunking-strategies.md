# RAG and Vector Search: Chunking strategies

## Why chunking matters
Chunks are the unit of retrieval. Too large, and embeddings blur several topics, retrieval is less precise, and prompts fill with irrelevant text. Too small, and chunks lose context (a sentence without its subject), so answers need several chunks that may not all be retrieved.

## Approaches
- **Fixed-size** (for example, 300–800 tokens) with overlap (10–20%) so information spanning a boundary appears in both chunks. Simple, a reasonable baseline.
- **Recursive or structure-aware:** split on headings, then paragraphs, then sentences, keeping natural boundaries. Usually better for Markdown, HTML and documentation.
- **Semantic chunking:** split where embedding similarity between consecutive sentences drops, grouping coherent topics.
- **Document-specific:** code split by function or class; tables kept whole (or converted to text rows); Q&A pairs and FAQs as single units; slides per page.
- **Parent-child (small-to-big):** retrieve small precise chunks but return their larger parent section to the model for context.

## Enriching chunks
Prepend context to each chunk before embedding: document title, heading path ("Billing › Refunds › Partial refunds"), or an LLM-generated sentence describing where the chunk fits in the document (contextual retrieval). This helps chunks that are ambiguous in isolation. Store metadata (source, section, date, permissions) for filtering and citations.

## Tuning
Chunk size interacts with the embedding model's max input, top-k and the context budget. Choose based on retrieval evaluation: build questions with known answer locations and measure recall@k across chunking settings.

## Pitfalls
Splitting tables or code mid-structure, losing headings, PDF extraction artifacts (headers and footers repeated in every chunk), and duplicate content across documents.

## Interview questions
- How would you chunk a product manual with headings and tables?
- What does chunk overlap solve?
- What is parent-child retrieval?
