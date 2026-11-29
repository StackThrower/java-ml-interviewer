# LLM Evaluation and Testing: Metrics for LLM applications

## Task-specific quality
- **Classification and extraction:** accuracy, precision, recall, F1 per field or class, exact match on normalized values.
- **Question answering:** correctness against references (semantic match or judge), completeness of required facts.
- **RAG:** retrieval recall@k, faithfulness (claims supported by context), answer relevance, citation accuracy.
- **Summarization:** factual consistency with the source, coverage of key points, conciseness.
- **Code generation:** tests passed (pass@k), compile and lint success.
- **Conversation:** goal completion, turns to resolution, escalation rate.

## Format and behavior
Schema validity, adherence to length and style rules, language correctness, refusal appropriateness (refusing harmful requests without over-refusing benign ones), and consistency across runs.

## Safety
Rates of harmful content, PII leakage, successful prompt injections in red-team sets, and policy violations.

## Operational metrics
Latency (time to first token, total time, p95), tokens and cost per request or per task, error rates (API failures, parsing failures, timeouts), cache hit rates.

## User-facing signals
Thumbs up/down, regeneration rate, edits to drafts, copy/accept rates for suggestions, follow-up clarifications, abandonment, and retention. These are noisy and biased (few users rate) but reflect real value.

## Avoiding misleading metrics
BLEU and ROUGE correlate poorly with quality for open-ended generation. Averages hide failures in important segments; report by category. A single composite score can mask trade-offs, so keep a small dashboard of key metrics with thresholds.

## Interview questions
- Which metrics would you use for an invoice extraction pipeline?
- How do you measure whether a model over-refuses?
- Which operational metrics matter for a chat assistant?
