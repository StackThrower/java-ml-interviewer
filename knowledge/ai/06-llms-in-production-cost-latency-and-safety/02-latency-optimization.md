# LLMs in Production: Cost, Latency and Safety — Latency optimization

## Where time goes
Network and queueing, time to first token (TTFT, grows with input size and model), generation time (output tokens ÷ tokens per second), plus your own pipeline (retrieval, tool calls, validation). For agents, multiply by the number of sequential steps.

## Techniques
- **Stream responses** so users see output immediately; for voice, start text-to-speech on the first sentence.
- **Shorter outputs:** generation time scales with output length, so concise responses are the biggest single win for many apps.
- **Smaller or faster models** for latency-critical steps; reserve large models for hard cases.
- **Lower reasoning effort or thinking budget** for simple turns.
- **Prompt caching** cuts TTFT for long repeated prefixes.
- **Parallelize** independent calls (retrieval sources, subtasks, tool calls) instead of running them sequentially.
- **Fewer round trips:** combine steps when quality allows; avoid unnecessary query-rewriting calls.
- **Speculative work:** prefetch likely-needed context, precompute embeddings and summaries offline.
- **Timeouts and fallbacks** so a slow dependency doesn't stall the request; degrade gracefully.
- **Regional endpoints** close to users, and connection reuse (keep-alive).

## Perceived latency
Show progress (typing indicators, step updates for agents), render partial results, and let users continue working while long tasks run in the background with notifications.

## Measuring
Track TTFT, tokens per second, end-to-end p50/p95/p99 by feature and model, and break traces down by stage to find the bottleneck. Load test before launch; provider latency varies with load and time of day.

## Interview questions
- How would you make a voice assistant respond in under a second?
- Why does output length matter more than input length for latency?
- What would you parallelize in a RAG pipeline?
