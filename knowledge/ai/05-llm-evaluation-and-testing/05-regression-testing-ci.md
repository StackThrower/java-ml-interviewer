# LLM Evaluation and Testing: Regression testing and evals in CI

## What triggers a regression run
Prompt edits, model version changes (including provider updates), retrieval changes (chunking, embedding model, top-k, reranker), tool definition changes, and parameter changes (temperature, max tokens).

## Pipeline
1. Run the application on the eval dataset (in parallel, with caching for unchanged inputs).
2. Score with deterministic checks and judges.
3. Compare against the baseline (the production version) per metric and per slice.
4. Fail the build or flag the change if key metrics drop beyond a threshold or any critical test fails.
5. Publish a report with diffs of changed outputs for human review.

## Handling non-determinism
Run each case several times or at low temperature, use pass rates rather than single outcomes, set tolerances for small fluctuations, and focus on statistically meaningful changes. Mark known-flaky cases and investigate them rather than ignoring them.

## Test tiers
- **Smoke tests:** a handful of critical cases on every commit (fast, cheap).
- **Full regression suite:** on pull requests that change prompts or models.
- **Extended and adversarial suites:** nightly or before releases.

## Unit tests around the LLM
Test the deterministic parts with ordinary unit tests: prompt template rendering, parsing and validation of outputs, tool implementations, retrieval filters, and error handling. Mock the model for logic tests; use real calls for quality tests.

## Tooling
Promptfoo, DeepEval, OpenAI Evals-style harnesses, Braintrust, LangSmith and Langfuse datasets, or a custom pytest/Vitest suite with judges. Store results to see trends over time.

## Interview questions
- How do you prevent a prompt change from breaking production?
- How do you handle flaky LLM tests in CI?
- What would you unit-test in an LLM application without calling the model?
