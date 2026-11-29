# LLMs in Production: Cost, Latency and Safety — Caching strategies

## Prompt (prefix) caching
Providers can cache the processed state of a prompt prefix (system prompt, tool definitions, long documents, earlier conversation turns). Later requests that start with the identical prefix are processed faster and billed at a discount for cached tokens; writing to the cache may cost slightly more than normal input. Caches expire after a short time-to-live unless refreshed by use (some providers offer longer TTL options).

## Designing for cache hits
- Order content from most static to most dynamic: tools and system prompt, then reference documents and examples, then conversation history, then the newest user message.
- Keep the prefix byte-identical: avoid timestamps, request IDs, randomized ordering or per-user data at the top.
- Mark cache breakpoints explicitly where the API requires it.
- In multi-turn chats, append-only history keeps earlier turns cacheable.
- Monitor cache hit rates (usage fields report cached tokens).

## Response caching
Store final outputs for identical requests (exact-match keys on normalized input plus model and prompt version). Semantic caching returns stored answers for similar queries using embedding similarity; it saves cost for FAQs but risks wrong answers when similar wording asks something different, and must respect personalization, permissions and freshness. Use conservative thresholds and TTLs.

## Other caches
Embeddings of documents and frequent queries, retrieval results for popular queries, tool results (API lookups) with appropriate TTLs, and precomputed summaries of large documents.

## Invalidation
Include prompt version, model ID and knowledge-base version in cache keys, so changes don't serve stale or inconsistent answers. Purge caches when source data changes.

## Interview questions
- How should a prompt be structured to maximize prompt-cache hits?
- What are the risks of semantic caching?
- What belongs in a response cache key?
