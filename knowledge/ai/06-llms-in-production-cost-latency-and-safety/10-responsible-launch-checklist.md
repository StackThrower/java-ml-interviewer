# LLMs in Production: Cost, Latency and Safety — Launch readiness checklist

## Quality
- Evaluation set covering real use cases, edge cases and slices, with agreed quality thresholds met.
- Regression evals wired into CI for prompt, model and retrieval changes.
- Human review of a sample of outputs by domain experts.

## Safety and security
- Red-team results for prompt injection, jailbreaks, data leakage and harmful content, with mitigations in place.
- Input and output guardrails tuned for false positives and negatives.
- Tool permissions minimized, confirmations for consequential actions, sandboxing for code execution.
- Secrets kept out of prompts; authorization enforced in code.

## Privacy and compliance
- Data flow map, provider terms reviewed, retention configured, PII minimization and redaction.
- User disclosures (AI interaction, data use) and regulatory checks for the domain and region.
- Deletion processes covering logs, caches and indexes.

## Operations
- Latency and cost budgets measured under load; per-user and per-tenant quotas.
- Retries, timeouts, fallbacks and graceful degradation tested.
- Rate limits sufficient for launch traffic (with headroom).
- Tracing, dashboards, alerts and on-call runbooks, including provider outages.
- Pinned model versions and a plan for deprecations.

## Product
- Clear UX for limitations, citations and uncertainty; feedback and reporting mechanisms; easy escalation to humans.
- Staged rollout with feature flags and a kill switch; success metrics and an A/B test plan.

## After launch
Review traces and feedback regularly, add failures to the eval set, track cost and quality trends, and re-evaluate as new models arrive.

## Interview questions
- What must be true before you launch an LLM feature to all customers?
- What would trigger using the kill switch?
- How do you keep quality from degrading after launch?
