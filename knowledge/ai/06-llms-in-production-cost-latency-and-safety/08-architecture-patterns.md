# LLMs in Production: Cost, Latency and Safety — Production architecture patterns

## Gateway layer
Centralize model access behind an internal LLM gateway or service: authentication, API key management, routing between models and providers, rate limiting and quotas per team or tenant, retries and fallbacks, caching, logging and cost attribution. Libraries and proxies (LiteLLM-style gateways, cloud AI gateways) provide this, or build a thin internal service.

## Orchestration layer
Application logic for prompts, retrieval, tools, workflows and agents, separate from UI code. Keep prompts versioned and configurable, and keep business rules (authorization, validation) in deterministic code rather than prompts.

## Asynchronous processing
Long tasks (document processing, report generation, agent runs) run in background workers via queues; the API returns a job ID and the client polls or receives updates via SSE or webhooks. This isolates spikes, enables retries, and fits batch APIs.

## Data layer
Vector and keyword indexes for retrieval, a relational database for conversations, users and audit logs, object storage for files, and an evaluation data store. Respect tenant isolation throughout.

## Observability and evaluation
Tracing (prompts, tool calls, latency, cost), dashboards and alerts, online evaluation sampling, and an offline evaluation pipeline connected to CI.

## Human-in-the-loop
Review queues for low-confidence outputs or sensitive actions, escalation to human agents, and feedback capture that flows back into evaluation sets.

## Deployment practices
Feature flags for prompt and model changes, staged rollouts, kill switches for features misbehaving, and environment-specific configurations (development keys and limits separate from production).

## Interview questions
- Why put an LLM gateway in front of providers?
- How would you architect a feature that summarizes 500-page documents for users?
- Where should authorization live in an LLM application?
