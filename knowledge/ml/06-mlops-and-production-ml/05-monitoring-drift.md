# MLOps and Production ML: Monitoring and data drift

## What to monitor
- **Service health:** latency percentiles, throughput, error rates, resource use.
- **Data quality:** schema changes, missing values, out-of-range values, sudden category changes, upstream pipeline failures (often the most common production issue).
- **Data drift (covariate shift):** input feature distributions change versus training (new customer segments, seasonality, a changed upstream app).
- **Prediction drift:** distribution of model outputs changes (fraction flagged as fraud doubles).
- **Concept drift:** the relationship between inputs and the target changes (fraudsters adapt, user preferences shift), so the same inputs should now get different predictions.
- **Model performance:** accuracy, precision, recall or business KPIs once ground-truth labels arrive.

## Detecting drift
Statistical comparisons between a reference window (training or a stable period) and recent data: Population Stability Index (PSI; above about 0.2 is commonly treated as significant), Kolmogorov-Smirnov test for continuous features, chi-squared for categorical, Jensen-Shannon or Wasserstein distances, and domain-classifier approaches. With huge samples, tests flag tiny irrelevant differences, so focus on effect size and important features.

## Delayed labels
Ground truth often arrives late (loan defaults months later, chargebacks weeks later). Use proxy metrics meanwhile (prediction drift, user feedback, early indicators), and backfill true performance when labels arrive.

## Responding
Alert with clear thresholds and owners, investigate root causes (data bug versus real-world change), fix upstream pipelines, retrain on recent data, recalibrate thresholds, or roll back. Not all drift hurts performance; retraining on every alert wastes effort.

## Tools
Evidently, WhyLabs, Arize, Fiddler, cloud monitoring services, or custom dashboards with Prometheus and Grafana.

## Interview questions
- Data drift vs concept drift?
- How do you monitor a model whose labels arrive three months later?
- What is PSI?
