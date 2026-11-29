# LLM Fundamentals: Sampling parameters and determinism

## Temperature
Scales the logits before sampling. Low values (0–0.3) make outputs focused and repeatable, which suits extraction, classification, code and factual Q&A. Higher values (0.7–1.0) give more varied outputs for brainstorming and creative writing, with more risk of errors.

## Top-p and top-k
Top-p (nucleus sampling) restricts choices to the smallest set of tokens whose cumulative probability reaches p; top-k restricts to the k most likely tokens. Usually adjust temperature or top-p, not both. Some current models, especially reasoning models, fix or restrict these parameters, so check the model's documentation.

## Max tokens
Caps output length (and cost). Too low truncates answers; set it from the expected output size plus headroom, and check the stop reason.

## Stop sequences
Strings that end generation, useful for simple delimited formats.

## Determinism
Temperature 0 makes outputs mostly but not perfectly deterministic: GPU parallelism, batching with other requests and model updates can change results. For reproducibility, pin exact model versions (dated or snapshot identifiers rather than aliases), log full prompts and parameters, and evaluate distributions of outputs rather than single samples. Caching responses for identical requests gives real determinism where needed.

## Self-consistency
For tasks with a verifiable answer, sample several responses at moderate temperature and take the majority or verify each; this trades cost for accuracy.

## Interview questions
- What temperature would you use for JSON extraction and why?
- Why might two calls at temperature 0 differ?
- How do you make an LLM feature reproducible for audits?
