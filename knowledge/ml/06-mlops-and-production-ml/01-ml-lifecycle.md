# MLOps and Production ML: The ML lifecycle and MLOps principles

## Lifecycle
Problem framing → data collection and labeling → exploration and feature engineering → training and experimentation → evaluation → deployment → monitoring → retraining, in a loop. Most effort in real projects goes into data and operations, not model architecture.

## Why ML systems are hard to operate
ML code is a small part of the system; data pipelines, feature computation, serving infrastructure, monitoring and configuration surround it ("hidden technical debt in ML systems"). Models fail silently: they keep returning predictions while quality degrades because the world changed. Behavior depends on data, so versioning code alone isn't enough.

## MLOps principles
- **Reproducibility:** version code, data, features, configuration, and environment; record random seeds and training metadata.
- **Automation:** pipelines for data validation, training, evaluation and deployment (CI/CD/CT, where CT is continuous training).
- **Testing:** unit tests for feature code, data validation, model quality gates, and integration tests for serving.
- **Monitoring:** data quality, drift, model performance and business KPIs.
- **Governance:** model registry with lineage, approvals, model cards, and auditability for regulated domains.

## Maturity levels
Level 0: manual notebooks and hand-deployed models. Level 1: automated training pipelines with continuous training triggered by schedule or data changes. Level 2: CI/CD for the pipelines themselves, with automated testing and deployment of pipeline changes.

## Typical tool stack
Experiment tracking (MLflow, Weights & Biases), orchestration (Airflow, Kubeflow Pipelines, Dagster, Prefect, Vertex AI or SageMaker Pipelines), data versioning (DVC, lakeFS, Delta/Iceberg time travel), feature stores (Feast, Tecton, Databricks), serving (KServe, BentoML, Seldon, Triton, managed endpoints) and monitoring (Evidently, Arize, WhyLabs).

## Interview questions
- What makes operating ML systems different from regular software?
- What does reproducibility require in ML?
- Describe an ML pipeline you would build for weekly retraining.
