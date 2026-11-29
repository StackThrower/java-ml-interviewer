# LLMs in Production: Cost, Latency and Safety — Reliability, rate limits and fallbacks

## Failure modes
Rate limit errors (429) from request-per-minute or token-per-minute limits, overloaded or unavailable endpoints (5xx), timeouts on long generations, network errors, truncated outputs (max tokens reached), malformed outputs, and provider-side model changes or deprecations.

## Handling errors
- Retry transient errors with exponential backoff and jitter, respecting `retry-after` headers; SDKs often do this automatically with configurable limits.
- Set sensible timeouts per call type; long generations may need streaming to avoid idle connection timeouts.
- Validate outputs (schema, required fields) and retry or repair on failure, with a cap.
- Check stop reasons and handle truncation (continue generation or raise limits).

## Managing rate limits
Track token usage, queue and smooth bursts, prioritize interactive traffic over background jobs, move bulk work to batch APIs, cache repeated requests, and request higher limits ahead of launches. Per-tenant quotas prevent one customer from exhausting shared capacity.

## Fallbacks
Fallback to another model in the same family, another region or cloud deployment of the same model, or another provider for critical features (test prompts on fallback models in advance, since behavior differs). For non-critical features, degrade gracefully: show cached results, simpler rule-based responses, or a clear error with retry.

## Versioning and deprecations
Pin specific model versions in production, subscribe to deprecation notices, and run your eval suite on replacements well before retirement dates.

## Observability
Monitor error rates by type, retry counts, latency percentiles, rate-limit headroom and fallback activation; alert on anomalies. Keep runbooks for provider outages.

## Interview questions
- How do you handle 429 errors at scale?
- What would your fallback strategy be for a customer-facing chatbot?
- How do you prepare for a model deprecation?
