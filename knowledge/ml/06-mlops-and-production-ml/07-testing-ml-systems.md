# MLOps and Production ML: Testing ML systems

## Code tests
Unit-test feature transformations, preprocessing, and postprocessing (edge cases: missing values, empty inputs, unseen categories, extreme numbers). Test training code on a tiny dataset (the model should overfit it), and integration-test the full pipeline end to end on sample data in CI.

## Data tests
Schema checks (types, required columns), value constraints (ranges, allowed categories, uniqueness, null rates), freshness and volume checks, distribution checks against a reference, and referential integrity between tables. Run them at ingestion and before training (Great Expectations, Pandera, dbt tests, Soda). Bad data is the most common cause of bad models.

## Model tests
- **Quality gates:** minimum metrics on a fixed holdout and on critical slices, no regression versus the production model.
- **Behavioral tests (as in CheckList):** invariance (changing a name shouldn't change sentiment), directional expectations (adding "not" should flip sentiment; a higher income shouldn't lower a credit score when monotonicity is expected), and minimum functionality tests for known cases.
- **Robustness:** noise, typos, perturbations, adversarial examples.
- **Fairness checks** across groups.
- **Calibration** checks if probabilities are consumed downstream.

## Serving tests
Contract tests for the prediction API (input validation, output schema), latency and load tests, tests that online and offline feature computation agree (training-serving skew), and tests that the serialized model loads and produces the same predictions as in training.

## LLM application tests
Golden datasets with expected behaviors, LLM-as-judge rubrics, regression suites run on every prompt or model change, and red-team cases for safety and prompt injection.

## Interview questions
- What would you test in an ML pipeline beyond accuracy?
- Give examples of behavioral tests for a sentiment model.
- How do you catch bad training data before it reaches the model?
