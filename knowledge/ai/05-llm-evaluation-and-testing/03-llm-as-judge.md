# LLM Evaluation and Testing: LLM-as-a-judge

## How it works
A grader model receives the input, the output to evaluate, optional reference material, and a rubric, and returns a score or verdict (ideally structured: score plus reasoning). Variants: single-output scoring on a scale, binary pass/fail per criterion, and pairwise comparison (which output is better).

## Writing good judge prompts
- Specific, observable criteria ("Does the answer state the refund window from the policy? yes/no") beat vague ones ("Is it helpful? 1–10").
- Prefer binary or low-cardinality scales with clear definitions for each level.
- Evaluate one criterion per judge call when precision matters.
- Ask for reasoning before the verdict.
- Provide reference answers or source documents for correctness and faithfulness checks.

## Known biases
Position bias (preferring the first or second option in pairwise comparisons; mitigate by swapping order and averaging), verbosity bias (longer looks better), self-preference (favoring outputs from the same model family), sensitivity to formatting, and leniency. Judges can also be fooled by confident but wrong answers without references.

## Calibration
Label a sample with humans and measure agreement with the judge (accuracy, Cohen's kappa, correlation). Iterate on the rubric until agreement is acceptable, and re-check when changing judge models. Use a capable model as judge, often stronger than the model under test.

## Cost and speed
Judging every case on every change can be expensive; use cheaper deterministic checks first, sample for judge evaluation, and cache verdicts for unchanged outputs.

## Where it shines
Open-ended responses (summaries, support answers, explanations), RAG faithfulness, tone and policy adherence, and agent final responses.

## Interview questions
- How do you know your LLM judge is reliable?
- What biases do LLM judges have and how do you reduce them?
- Pairwise vs absolute scoring?
