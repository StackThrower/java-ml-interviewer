# LLM Evaluation and Testing: Monitoring quality in production

## Tracing
Log each request with its prompt version, model ID, parameters, retrieved documents, tool calls, outputs, token counts, latency, cost and user ID (pseudonymized). Traces make it possible to debug individual failures and to build eval datasets from real traffic.

## Online quality signals
- Explicit feedback: thumbs up/down, ratings, comments.
- Implicit feedback: regenerations, edits to generated drafts, copy or accept actions, follow-up questions repeating the request, escalations to human agents, session abandonment.
- Automated online evals: run judges or checks on a sample of live traffic (faithfulness, policy adherence, format validity) and track scores over time.

## Alerts
Alert on spikes in error rates, refusals, schema failures, latency, cost per request, or drops in judge scores and feedback ratios. Model provider changes, new user segments, or content updates can shift quality suddenly.

## Drift in inputs
Track topic distributions, languages and input lengths; new query types not covered by the eval set signal where to add test cases and documentation.

## Closing the loop
Review a sample of low-rated and flagged conversations weekly, categorize failure modes (retrieval miss, instruction not followed, hallucination, tool error, UX issue), fix the root cause, and add representative cases to the regression suite. Prioritize by frequency and impact.

## Privacy
Redact or avoid logging sensitive data, set retention limits, restrict access to traces, and follow user consent and regulatory requirements.

## Interview questions
- What would you log for each LLM request?
- Which implicit signals indicate a bad response?
- How do production failures feed back into development?
