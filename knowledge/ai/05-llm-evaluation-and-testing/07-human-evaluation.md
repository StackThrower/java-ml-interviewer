# LLM Evaluation and Testing: Human evaluation

## When humans are needed
For subjective or expert judgments (medical, legal, financial accuracy; brand tone; helpfulness), for creating gold labels to calibrate automated judges, for high-stakes launches, and for periodic audits of production quality.

## Designing a human eval
- Define clear criteria and scales with anchored examples for each score.
- Prefer pairwise comparisons ("Which response is better?") or binary checks; they're more reliable than 1–10 ratings.
- Blind raters to which system produced each output and randomize order.
- Use domain experts for specialized content; crowd workers for general fluency and preference.
- Collect reasons along with scores to guide improvements.

## Reliability
Measure inter-annotator agreement (Cohen's or Fleiss' kappa, Krippendorff's alpha). Low agreement means the criteria are ambiguous or the task is inherently subjective; refine guidelines and train raters. Include gold questions to monitor rater quality.

## Sample sizes
Determine how many comparisons are needed to detect the expected difference with confidence; pairwise win rates need enough samples for confidence intervals to separate from 50%.

## Cost management
Use humans where they add the most value: calibrate LLM judges on a few hundred examples, then rely on judges for routine runs; review a rotating sample of production traffic; and focus experts on cases flagged as uncertain or risky.

## Feedback from real users
In-product ratings, comments and edits are a form of human evaluation at scale, but they're biased toward extreme experiences and certain user types; combine them with structured reviews.

## Interview questions
- How would you design a human evaluation comparing two summarization models?
- Why prefer pairwise comparisons over absolute ratings?
- What does low inter-annotator agreement tell you?
