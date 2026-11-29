# MLOps and Production ML: Data pipelines and labeling

## Data pipelines
Batch pipelines (Spark, dbt, SQL in a warehouse) and streaming pipelines (Kafka, Flink) produce training data and features. Good practice: idempotent and re-runnable jobs, partitioning by date, schema evolution handling, data contracts with upstream producers (schemas and semantics agreed in advance), lineage tracking (which sources feed which models), and validation at each stage. Orchestrate with Airflow, Dagster or Prefect.

## Labeling
Labels define what the model learns, so their quality caps model quality. Sources: human annotators (in-house experts or vendors), implicit signals (clicks, purchases, which are noisy and biased), business outcomes (chargebacks, defaults), weak supervision (labeling functions combined statistically, such as Snorkel), and LLM-generated labels validated against human samples.

## Label quality
Write clear guidelines with examples and edge cases; measure inter-annotator agreement (Cohen's kappa, Krippendorff's alpha); use gold questions to monitor annotators; adjudicate disagreements; and look for label noise with confident learning (cleanlab) or by reviewing high-loss examples. Ambiguous classes usually mean the taxonomy needs redesign.

## Active learning
Label the most informative examples first: those the model is most uncertain about, most diverse, or where models disagree. It reduces labeling cost substantially, but watch for sampling bias in evaluation sets (keep a random, representative test set).

## Privacy and compliance
Minimize personal data, pseudonymize identifiers, respect consent and retention policies (GDPR right to erasure can require retraining or data removal processes), restrict access, and document data provenance and licenses, especially for scraped or third-party data.

## Synthetic data
Useful for rare cases, privacy, and bootstrapping, but it can encode generator biases and miss real-world complexity; always evaluate on real data.

## Interview questions
- How do you ensure label quality from an external vendor?
- What is active learning?
- What are data contracts and why do ML teams need them?
