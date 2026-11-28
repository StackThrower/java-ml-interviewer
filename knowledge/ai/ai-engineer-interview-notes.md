# AI Engineer interview notes

An AI Engineer builds products on top of foundation models: prompting, retrieval, tools and agents, evaluation, and running LLM features reliably in production.

## LLM Fundamentals

### Tokens and context windows
Models read and write tokens (subword units), not characters or words. Cost and latency scale with input and output tokens. The context window limits prompt plus output. Long contexts are possible, but relevant information buried in the middle of a very long prompt can be used less reliably, so retrieval and ordering still matter.

### Sampling and determinism
Temperature and top-p control randomness, and some newer models fix these parameters. Even at low randomness, outputs are not guaranteed to be identical across runs, so systems must tolerate variation. Use structured outputs or validation rather than relying on exact strings.

### Hallucination
Models produce fluent but unsupported claims, especially about niche facts, recent events, or exact numbers. Mitigations: ground answers in retrieved sources and ask for citations, let the model say "I don't know", verify with tools (search, code execution, database lookups), and constrain the output format.

### Reasoning and thinking
Modern models can reason before answering (extended or adaptive thinking). An effort or budget setting trades quality for latency and cost. Use more effort for hard multi-step problems and less for simple classification or chat.

## Prompt Engineering and Structured Outputs

### Writing good prompts
Be clear and specific about the task, audience, and success criteria. Give context and the reasons behind constraints. Use examples (few-shot) carefully, because the model copies their style. Separate instructions from data, for example with XML tags. Put long documents before the question. Ask for the output format explicitly.

### System prompts and roles
The system prompt sets role, tone, rules, and tools. User content should be treated as data. Never put secrets in prompts that users can extract.

### Structured outputs
JSON schema-constrained decoding (structured outputs) guarantees parseable output in the right shape. Combined with enums, it enforces business rules: for example, limiting allowed values for a field based on application state. Always still validate on the server.

### Prompt injection
Untrusted text (web pages, emails, documents, user input) may contain instructions. Defenses: keep instructions and data separate, give tools least privilege, require human confirmation for side-effecting actions, filter outputs, and never let retrieved content change what the system is allowed to do. There is no complete fix, so design for containment.

## RAG and Vector Search

### Pipeline
Ingest → clean → chunk → embed → store in a vector index → at query time embed the query → retrieve top-k → optionally rerank → put the chunks in the prompt with source labels → generate with citations.

### Chunking
Chunk size trades precision against context. Heading-aware or semantic chunking keeps meaning intact, and overlap preserves context across boundaries. Store metadata (source, section, date, access control) for filtering and citations.

### Embeddings and similarity
Embedding models map text to vectors in which similar meanings are close. Cosine similarity is usual for normalized vectors. Some models need different prefixes or input types for queries and documents. The index must be rebuilt when the embedding model changes, because vectors from different models aren't comparable.

### Vector indexes
Exact search is a linear scan. Approximate nearest neighbor indexes trade a little recall for speed: HNSW (graph-based, great recall and latency, more memory) and IVF (clustered lists, needs training). In Postgres, pgvector offers `vector` columns, the `<=>` cosine distance operator, and HNSW or IVFFlat indexes, so vectors can live next to relational data and be filtered with SQL.

### Improving retrieval quality
Hybrid search (BM25 plus vectors, merged with reciprocal rank fusion), cross-encoder reranking, query rewriting or decomposition, HyDE, metadata filters, and contextual chunk headers. Measure retrieval separately with recall@k and MRR on labeled query-document pairs.

### When not to use RAG
For small, stable knowledge, putting it straight in the prompt (with prompt caching) can be simpler and better. Fine-tuning teaches style or format, not fresh facts.

## AI Agents and Tool Use

### Tool calling
The model is given tool definitions (name, description, JSON schema). It emits a tool call, the application executes it and returns the result, and the loop continues until the model gives a final answer. Good tool design means clear names and descriptions, small focused tools, strict schemas, and informative error messages returned as tool results.

### Workflows vs agents
Workflows are code-controlled sequences of LLM calls (chaining, routing, parallelization, evaluator-optimizer). Agents let the model choose its next step in a loop. Start with the simplest design that works; agents add cost, latency, and unpredictability, and they pay off on open-ended tasks.

### Agent reliability
Limit the number of iterations and the budget, use checkpoints and human approval for risky actions, sandbox code execution, give tools least privilege, and make actions idempotent where possible. Manage context with summarization or compaction and by clearing old tool results. Trace every step for debugging.

### Multi-agent systems
An orchestrator delegates sub-tasks to worker agents with separate context windows. This is useful for parallel research or reading-heavy work, but it multiplies token use and adds coordination overhead.

### MCP
The Model Context Protocol standardizes how applications expose tools, resources, and prompts to models, so one integration works across many clients.

## LLM Evaluation and Testing

### Why evals
LLM features regress silently when prompts, models, or data change. An eval set of representative inputs with grading criteria is the unit test suite for AI features. Build it from real traffic, edge cases, and known failures.

### Grading methods
Exact match or programmatic checks (JSON validity, regexes, executing generated code), reference-based metrics, LLM-as-judge with a clear rubric (validate the judge against human labels and watch for position and verbosity bias), and human review for high-stakes outputs.

### Offline and online evaluation
Offline: run the eval set on every prompt or model change in CI and track scores over time. Online: user feedback, A/B tests, guardrail metrics, and sampling production traces for review.

### RAG-specific evaluation
Retrieval: recall@k and precision@k. Generation: faithfulness (is the answer supported by context?), answer relevance, and citation correctness.

## LLMs in Production: Cost, Latency and Safety

### Cost control
Pick the smallest model that meets quality, use prompt caching for stable prefixes (system prompt, tools, documents), batch APIs for offline work, cap output tokens, and route simple requests to cheaper models only when an eval shows quality holds.

### Latency
Stream responses, lower reasoning effort for simple steps, keep prompts short, cache, run independent calls in parallel, and pre-compute where possible. For voice interfaces, time to first token dominates the experience.

### Reliability
Retries with backoff on rate limits and server errors, timeouts, fallbacks, idempotency, and validation of model output before acting on it. Handle refusals and truncated outputs (max tokens) explicitly.

### Safety and privacy
Moderation of inputs and outputs, PII handling and data retention policies, access control on retrieved documents (enforce it at retrieval time, not in the prompt), audit logs, and red-teaming for prompt injection and jailbreaks.

### Observability
Log prompts, responses, token usage, latency, cache hit rate, tool calls, and errors per request with trace IDs. Dashboards on cost and quality metrics catch regressions early.
