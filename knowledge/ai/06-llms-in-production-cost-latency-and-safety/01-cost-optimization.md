# LLMs in Production: Cost, Latency and Safety — Cost optimization

## Understand the cost drivers
Cost = Σ (input tokens × input price + output tokens × output price) across all calls per user action. Agents and chains multiply calls; long system prompts, conversation histories and retrieved documents inflate input tokens; verbose outputs and extended thinking inflate output tokens. Measure cost per request, per feature and per user before optimizing.

## Levers
- **Model choice and routing:** use the smallest model that meets quality; route simple requests to cheap models and escalate hard ones.
- **Prompt caching:** reuse processed prefixes (system prompt, tools, documents, conversation history) at a large discount on cached input; structure prompts with static content first.
- **Batch APIs:** process non-urgent work asynchronously at discounted rates (evaluations, bulk classification, nightly summaries).
- **Trim context:** retrieve fewer, reranked chunks; summarize or drop old turns; shorten verbose instructions and tool outputs.
- **Limit output:** ask for concise answers, cap max tokens, use structured outputs instead of prose when machines consume results, and tune thinking budgets.
- **Response caching:** cache answers to identical or near-identical requests (semantic caching, with care for personalization and freshness).
- **Distillation/fine-tuning:** move high-volume narrow tasks to smaller fine-tuned models.
- **Avoid waste:** stop generation when users cancel, deduplicate retries, and prevent runaway agent loops with budgets.

## Budgets and controls
Per-user and per-tenant quotas, rate limits, alerts on cost anomalies, and dashboards by feature and model. Price changes and new models shift the optimal setup, so revisit periodically.

## Interview questions
- Your LLM bill tripled last month. How do you investigate?
- How does prompt caching work and how should prompts be structured for it?
- Which workloads suit batch APIs?
