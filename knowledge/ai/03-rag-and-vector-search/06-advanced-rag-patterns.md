# RAG and Vector Search: Advanced RAG patterns

## Contextual retrieval
Before embedding, prepend each chunk with a short, generated description of its context within the document (company, section, period). Combined with contextual BM25 and reranking, this substantially reduces retrieval failures for chunks that are ambiguous alone ("Revenue grew 3%" means little without knowing which company and quarter).

## Agentic RAG
Instead of one fixed retrieval step, the model uses search as a tool: it decides whether to search, formulates queries, inspects results, refines queries, and searches different sources until it has enough information. Better for complex, multi-hop or exploratory questions; costs more latency and tokens and needs limits on iterations.

## Multi-hop and decomposition
Break a question ("Which of our EU customers on the legacy plan had outages last month?") into sub-queries answered in sequence, using earlier answers in later queries.

## GraphRAG and structured retrieval
Extract entities and relationships into a knowledge graph to answer relationship and aggregation questions ("all suppliers connected to project X") and global summaries across a corpus. For structured data, text-to-SQL or API tools often beat embedding search: retrieve exact numbers from the database rather than from text chunks.

## Routing
Classify queries and send them to the right index or tool (product docs vs HR policies vs order database), or skip retrieval entirely for chit-chat.

## Self-checking and corrective RAG
Grade retrieved chunks for relevance before generation, re-retrieve or fall back to web search when retrieval is weak, and verify the answer's claims against sources after generation.

## Long context plus RAG
Retrieve more generously (whole sections or documents) and let a long-context model read them, which helps when answers span many passages; use prompt caching for frequently used documents.

## Interview questions
- What is contextual retrieval and why does it help?
- When would you prefer text-to-SQL over vector search?
- What is agentic RAG and what are its costs?
