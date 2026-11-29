# LLM Evaluation and Testing: A/B testing and experimentation for LLM features

## Why online experiments
Offline evals measure output quality; A/B tests measure impact on user behavior and business outcomes (task completion, conversion, retention, support deflection, time saved). A response that judges score higher isn't guaranteed to help users more.

## Designing the experiment
- Randomize by user (or account) so each person gets a consistent experience.
- Define a primary metric, secondary metrics, and guardrails (latency, cost per user, complaint rate, safety incidents).
- Estimate sample size from the minimum detectable effect and the metric's variance.
- Run long enough to capture weekly patterns and to let novelty effects fade.

## LLM-specific considerations
- Cost is a first-class metric: a better model may double spend; evaluate value per dollar.
- Latency changes affect engagement independently of quality.
- Variance is higher because outputs vary; you may need larger samples.
- Logging must capture which variant (prompt, model, retrieval config) served each request.
- Safety guardrails need monitoring during the experiment, with a kill switch.

## Alternatives and complements
Shadow testing (run the new variant in parallel without showing it, then compare outputs with judges), interleaving for search and ranking, staged rollouts (internal users, then a small percentage), and side-by-side human preference tests.

## Interpreting results
Check sample ratio mismatch, segment results (new vs experienced users, languages), and look at qualitative examples to understand why metrics moved. Avoid peeking and stopping early unless using sequential testing methods.

## Interview questions
- How would you test whether a new model improves a writing assistant?
- What guardrail metrics would you use for an LLM experiment?
- What is shadow testing and when is it enough?
