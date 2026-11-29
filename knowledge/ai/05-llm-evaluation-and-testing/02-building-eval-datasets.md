# LLM Evaluation and Testing: Building evaluation datasets

## Sources of test cases
- **Production logs:** real user inputs (anonymized), the best reflection of actual usage, including messy and ambiguous queries.
- **Domain experts:** curated cases covering important scenarios and known edge cases.
- **Synthetic generation:** an LLM generates varied inputs from seed examples, personas or documents; good for coverage, but review for realism and diversity.
- **Failure cases:** bugs reported by users or found in testing.
- **Adversarial cases:** prompt injections, jailbreak attempts, off-topic requests, harmful requests.

## Coverage
Represent the distribution of real traffic and deliberately oversample rare but important cases: different user types, languages, input lengths, missing information, unanswerable questions, multi-step requests. Tag cases by category so you can report slice-level scores.

## Labels and expectations
Depending on the task: exact expected outputs (classification, extraction), reference answers (for semantic comparison), lists of required facts or forbidden content, or rubrics describing a good response. Write labeling guidelines and check agreement between labelers.

## Size
Start small (30–100 cases) to iterate quickly, then grow to hundreds or thousands for reliable comparisons. Statistical noise matters: with 100 cases, a difference of a few points may be random. Track confidence intervals.

## Maintenance
Version datasets, keep a held-out set not used for prompt tuning (to avoid overfitting prompts to the eval set), refresh with new production data as usage shifts, and remove outdated cases when product behavior intentionally changes.

## Privacy
Strip personal data from logged examples or get consent; restrict access to eval data that contains sensitive content.

## Interview questions
- How would you build an eval set for a support chatbot in two days?
- Why keep a held-out eval set?
- How do you make synthetic test cases realistic?
