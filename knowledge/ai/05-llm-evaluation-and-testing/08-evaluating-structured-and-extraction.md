# LLM Evaluation and Testing: Evaluating extraction, classification and structured outputs

## Field-level evaluation
For extraction (invoices, contracts, resumes, forms), compare each predicted field with the ground truth after normalization: trim whitespace, normalize dates, currencies, number formats, casing and synonyms. Report precision, recall and F1 per field, plus document-level exact match (all fields correct). Some fields matter more (amount, date, account number), so weight or report them separately.

## Lists and nested structures
Match predicted list items to expected items (for example, invoice line items) before scoring, using keys or fuzzy matching, then score matched pairs and count missing or extra items.

## Null handling
Track whether the model correctly returns null or "not found" when information is absent, rather than inventing values; hallucinated fields are often worse than missing ones.

## Classification
Confusion matrices per class, macro-F1 for imbalanced categories, and calibration if confidence scores are used for routing to human review. Analyze the most confused class pairs; ambiguous taxonomy definitions often cause errors.

## Schema and validity
Measure the parse success rate and schema compliance (should be near 100% with constrained structured outputs), plus business-rule validity (line items sum to the total, dates are plausible).

## Confidence and routing
Use model-provided confidence, self-consistency across samples, or validation failures to route uncertain cases to humans. Evaluate the routing policy: accuracy of auto-processed documents, and the share sent to humans.

## Comparing approaches
Benchmark LLM extraction against existing OCR/template systems or smaller fine-tuned models on the same dataset, including cost and latency per document.

## Interview questions
- How would you evaluate an LLM that extracts 20 fields from invoices?
- How do you handle date formats when comparing extracted values?
- How would you decide which documents go to manual review?
