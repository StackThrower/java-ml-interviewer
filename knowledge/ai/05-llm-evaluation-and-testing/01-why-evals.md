# LLM Evaluation and Testing: Why evaluations are the core of LLM engineering

## The problem
LLM features are probabilistic and sensitive to small prompt, model and data changes. Without measurement, teams "vibe check" a few examples, ship regressions unknowingly, and can't tell whether a change helped. Evaluations (evals) turn quality into numbers you can track.

## Eval-driven development
1. Define success criteria for the feature: accuracy, groundedness, format compliance, tone, safety, latency, cost.
2. Build a test set of realistic inputs with expected outputs or grading rubrics, before heavy prompt work.
3. Establish a baseline with a simple prompt.
4. Iterate on prompts, retrieval, tools or models, measuring every change against the same set.
5. Add failures found in production to the set, so they never regress.

## Types of evals
- **Code-based checks:** exact match, regex, JSON schema validity, numeric tolerance, unit tests for generated code, required citations present. Fast, cheap and deterministic.
- **Model-graded (LLM-as-judge):** rubric scoring or pairwise comparison for open-ended quality.
- **Human evaluation:** expert review for nuanced or high-stakes quality, and to calibrate automated judges.
Use the cheapest method that measures what matters, and combine them.

## Offline vs online
Offline evals run on fixed datasets before release. Online evaluation measures real traffic: user feedback, task completion, A/B tests, sampled human review. Both are needed: offline sets can't cover everything, and online signals arrive late and are noisy.

## Specific over generic
Public benchmarks indicate general capability but rarely predict performance on your task. Your own eval set is the most valuable asset in an LLM project, more durable than any single prompt.

## Interview questions
- How would you start evaluating a new LLM feature?
- Code-based vs model-graded evals: when do you use each?
- Why aren't public benchmarks enough?
