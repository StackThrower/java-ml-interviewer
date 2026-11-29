# MLOps and Production ML: Retraining strategies and continuous training

## When to retrain
- **Scheduled:** daily, weekly or monthly, matched to how fast the domain changes (news recommendations daily, credit models quarterly with governance).
- **Triggered:** when monitoring detects performance degradation or significant drift, or when enough new labeled data accumulates.
- **Online learning:** update incrementally with each new example or mini-batch (ads click prediction), which adapts fast but risks instability and is harder to validate and roll back.

## Training data windows
Sliding windows of recent data adapt to change but forget rare older patterns; expanding windows keep everything but may weigh stale behavior; time-decay weighting balances both. Seasonality requires enough history to cover cycles.

## Automated pipeline
Data extraction → validation (schema and distribution checks, e.g., Great Expectations or TFX Data Validation) → feature generation → training → evaluation against the current production model on a recent holdout and important slices → quality gates (must beat the champion by a margin without regressions on key segments or fairness metrics) → registration → staged deployment (shadow or canary) → monitoring. Humans approve in high-stakes domains.

## Pitfalls
- **Feedback loops:** the model's decisions shape future training data (only approved loans get repayment labels; only shown items get clicks). Use exploration traffic, propensity logging and counterfactual methods.
- **Label quality drift:** labeling guidelines or teams change.
- **Silent pipeline failures** that train on partial data; validate row counts and freshness.
- **Overfitting to recent anomalies** (a one-off event).
- **Reproducibility:** every retrained model must trace back to its data snapshot and code.

## Cost-benefit
Retraining costs compute, review time and deployment risk. Measure how quickly performance decays (train on old data, test on progressively newer periods) to set the cadence.

## Interview questions
- How would you decide how often to retrain a model?
- What checks should run before a retrained model replaces production?
- How do feedback loops bias retraining data?
