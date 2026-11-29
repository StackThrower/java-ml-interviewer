# MLOps and Production ML: Feature stores and training-serving skew

## Training-serving skew
The model sees different feature values in production than in training, silently degrading quality. Causes:
- Features computed by different code paths (Python batch code for training, Java or SQL for serving) that disagree.
- Different data sources or freshness (a nightly snapshot in training versus real-time values online).
- Point-in-time leakage in training data: features computed with information from after the prediction time.
- Preprocessing differences (tokenizer version, normalization statistics, missing value handling).

## Feature stores
A feature store manages feature definitions once and serves them consistently:
- **Offline store** (data warehouse or lake) for generating training sets with point-in-time-correct joins: for each label timestamp, use feature values as of that moment.
- **Online store** (Redis, DynamoDB, Bigtable) for low-latency lookups at inference.
- Materialization jobs keep both in sync; registries document owners and definitions, enabling reuse across teams.
Examples: Feast, Tecton, Databricks, Vertex AI and SageMaker feature stores. They're valuable with many models sharing entity features and real-time needs; small projects may not need one.

## Other ways to prevent skew
Share one feature implementation (a library used in both pipelines), package preprocessing inside the model artifact, log the exact features used at serving time and train future models from those logs, and compare online and offline feature distributions continuously.

## Streaming features
Real-time aggregates (transactions in the last 10 minutes) are computed with stream processors (Flink, Spark Structured Streaming, Kafka Streams) and written to the online store; backfilling them consistently for training is the hard part.

## Interview questions
- What is training-serving skew and how do you detect it?
- What does point-in-time correctness mean?
- When is a feature store worth the complexity?
