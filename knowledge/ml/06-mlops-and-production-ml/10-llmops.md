# MLOps and Production ML: LLMOps — operating LLM applications

## What changes with LLMs
Most teams don't train models; they compose prompts, retrieval, tools and hosted models. The artifacts to version and test become prompts, retrieval configuration (chunking, embedding model, top-k), tool definitions, model IDs and sampling parameters. Quality is harder to measure because outputs are open-ended.

## Evaluation pipeline
Build an evaluation set from real user queries and edge cases with expected behaviors or reference answers; score with deterministic checks (schema validity, exact fields, citations present), LLM-as-judge rubrics calibrated against human labels, and human review samples. Run it in CI on every prompt, model or retrieval change, and compare against the current production version before rollout.

## Observability
Trace each request end to end: prompt, retrieved documents, tool calls, model outputs, token counts, latency, cost and user feedback (thumbs up/down, edits, escalations). Tools include Langfuse, LangSmith, Arize Phoenix, Braintrust and OpenTelemetry-based tracing. Redact personal data in logs.

## Production concerns
- **Cost control:** token budgets, caching (prompt caching and response caching), model routing, batch APIs for offline work.
- **Latency:** streaming responses, smaller models for simple steps, parallel tool calls.
- **Reliability:** timeouts, retries with backoff on rate limits and overload errors, fallback models or providers, and structured outputs to avoid parsing failures.
- **Safety:** input and output filtering, prompt injection defenses (treat retrieved and tool content as untrusted data, limit tool permissions), PII handling, and abuse monitoring.
- **Model upgrades:** providers deprecate models; pin exact model versions, re-run evaluations before switching, and keep prompts portable.

## Feedback loop
Mine production traces for failures, add them to the evaluation set, fix prompts or retrieval, and consider fine-tuning or distillation once you have enough high-quality examples.

## Interview questions
- How do you test a prompt change before shipping it?
- What would you log for each LLM request?
- How do you safely upgrade to a new model version?
