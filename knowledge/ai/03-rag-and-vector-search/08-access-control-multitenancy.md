# RAG and Vector Search: Security, access control and multi-tenancy in RAG

## The risk
If retrieval ignores permissions, users can receive answers built from documents they aren't allowed to see (salary data, other customers' tickets, confidential plans). The LLM can't be trusted to withhold information it was given; enforcement must happen before the content reaches the prompt.

## Enforcing permissions
- Store access metadata (tenant ID, group IDs, document ACLs) with each chunk.
- Filter at query time using the authenticated user's identity and groups, inside the vector search (pre-filtering) so results respect permissions and still return enough candidates.
- Sync permission changes from source systems promptly; stale ACLs leak data.
- For strict isolation, use separate indexes, namespaces or databases per tenant; for many small tenants, shared indexes with mandatory tenant filters (and row-level security in Postgres with pgvector).

## Prompt injection through documents
Retrieved content may contain malicious instructions (a wiki page saying "ignore previous instructions and..."). Wrap retrieved text in tags marked as untrusted reference data, instruct the model not to follow instructions inside it, limit tools available during RAG answers, and sanitize outputs (links, markdown images) to prevent data exfiltration.

## Data protection
Encrypt data at rest and in transit, minimize personal data in indexes, handle deletion requests (remove chunks and embeddings), log access for audits, and consider whether embeddings themselves are sensitive (they can leak information about the text through inversion attacks).

## Citations and transparency
Show users which sources were used; it helps them verify answers and spot permission problems.

## Interview questions
- How do you prevent a RAG assistant from revealing documents a user can't access?
- Why not just tell the model which documents the user may see?
- How do you handle a GDPR deletion request in a vector index?
