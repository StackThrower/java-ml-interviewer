# LLM Fundamentals: Choosing an approach — prompting, RAG, fine-tuning or agents

## Start simple
Most features should start with a well-written prompt on a capable model, plus a small evaluation set. Add complexity only when evaluations show a specific gap.

## When to add retrieval (RAG)
The model needs private, large or frequently changing knowledge (company docs, product catalog, tickets), answers must cite sources, or data access must respect per-user permissions. RAG updates instantly when documents change, without retraining.

## When to fine-tune
You need a consistent format, style or domain behavior that prompting can't reliably achieve, you want to shrink cost or latency by teaching a smaller model to match a larger one on a narrow task, or the prompt with examples is too long to send every time. Fine-tuning needs hundreds to thousands of high-quality examples, ongoing maintenance, and an evaluation set; it is not the best way to add knowledge that changes.

## When to use tools and agents
The task requires actions or live data (querying databases, calling APIs, running code, browsing), or multiple steps whose path isn't known in advance. Prefer deterministic workflows (fixed chains of LLM calls) when steps are predictable; use autonomous agent loops only when flexibility is worth the cost, latency and unpredictability.

## Typical architecture
Client → API backend (auth, rate limits) → orchestration layer (prompt templates, retrieval, tool execution, guardrails) → model provider(s), with observability (traces, costs), an evaluation pipeline, and caching. Keep provider-specific code behind an interface so models can be swapped.

## Build vs buy
Managed assistants and platforms speed up standard use cases (support bots, search over documents); custom builds give control over UX, data, evaluation and cost. Consider data governance, integration needs, and in-house expertise.

## Interview questions
- A team wants to fine-tune a model on their wiki so it can answer questions. What do you suggest?
- When is an agent the wrong choice?
- How do you keep the option to switch model providers?
