# Model Evaluation Metrics: Evaluating generative models and LLMs

## Why it's different
Generative outputs are open-ended; many answers can be correct, and quality has several dimensions (correctness, faithfulness, helpfulness, style, safety). Exact-match metrics rarely capture this.

## Reference-based metrics
- **Exact match and token F1** for short answers (extractive QA).
- **BLEU** (n-gram precision, machine translation) and **ROUGE** (n-gram recall, summarization): cheap but weakly correlated with human judgment for modern models.
- **BERTScore** and embedding similarity: semantic overlap rather than surface overlap.
- **Perplexity:** how well a language model predicts held-out text; useful for comparing language models on the same tokenizer and data, but not a measure of task quality.

## Task-based and execution-based metrics
Code: pass@k on unit tests (HumanEval, SWE-bench style tasks). Math: final-answer accuracy. Structured outputs: schema validity and field-level accuracy. Classification via LLM: standard precision and recall.

## LLM-as-a-judge
A strong model grades outputs against a rubric or compares two outputs pairwise. It scales evaluation but has biases (position, verbosity, self-preference); mitigate with clear rubrics, swapped orderings, reference answers, and calibration against human labels (measure agreement).

## Human evaluation
Still the gold standard for subjective quality: pairwise preferences, Likert ratings with clear guidelines, and inter-annotator agreement checks. Arena-style Elo or Bradley-Terry ratings aggregate pairwise preferences.

## Benchmarks and their limits
MMLU, GPQA, and similar benchmarks measure broad capabilities but saturate and can be contaminated by training data. For products, build a task-specific evaluation set from real user queries, including edge cases and adversarial inputs, and track it with every model or prompt change.

## Image generation
FID (distance between feature distributions of real and generated images), CLIP score (text-image alignment), and human preference studies.

## Interview questions
- Why is BLEU a poor metric for chatbots?
- How would you evaluate a customer-support assistant before launch?
- What are the risks of using an LLM as a judge?
