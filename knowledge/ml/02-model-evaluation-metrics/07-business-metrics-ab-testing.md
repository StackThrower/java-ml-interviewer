# Model Evaluation Metrics: From offline metrics to business impact and A/B tests

## Connecting metrics to value
Translate model errors into costs and benefits: a false positive in fraud costs a blocked customer and support time; a false negative costs the fraud amount. Expected value = Σ (counts × value per outcome) lets you choose thresholds and compare models in money. Uplift, revenue per session, retention and time saved are typical business KPIs.

## Online experiments
1. Define a primary metric, guardrail metrics (latency, error rate, unsubscribe rate), and the minimum detectable effect.
2. Compute sample size with a power analysis.
3. Randomize at the right unit (user, not request, to avoid inconsistent experiences; clusters for marketplaces with network effects).
4. Run for full business cycles (at least one or two weeks) to cover weekly seasonality and novelty effects.
5. Check sample ratio mismatch, which signals broken randomization or logging.
6. Analyze with pre-registered tests; avoid peeking or use sequential testing methods. CUPED (variance reduction using pre-experiment data) shortens experiments.

## Alternatives to A/B tests
Interleaving for ranking systems (more sensitive), shadow deployments (score live traffic without acting) to check production behavior, canary releases, multi-armed bandits when exploration cost matters and you want to shift traffic adaptively, and quasi-experiments (difference-in-differences) when randomization is impossible.

## Feedback loops
Models change the data they later learn from: a recommender shows only certain items, a credit model rejects applicants whose outcomes you never observe. Keep a small random exploration slice and log propensities to evaluate counterfactually.

## Long-term effects
Short-term metrics (clicks) can conflict with long-term ones (retention, trust). Use holdout groups that never receive the feature to measure long-term impact.

## Interview questions
- How would you decide whether a new recommendation model should ship?
- What is sample ratio mismatch?
- Why randomize by user instead of by request?
