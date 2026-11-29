# ML Fundamentals: Data leakage

## What it is
Leakage happens when information unavailable at prediction time sneaks into training, producing excellent offline metrics and poor production performance. It is one of the most common reasons models fail after deployment.

## Common forms
- **Target leakage:** features derived from the label or recorded after the event. Example: predicting churn using "account closed date", or predicting disease using a treatment given after diagnosis.
- **Train-test contamination:** fitting preprocessing (scalers, imputers, PCA, target encoders, feature selection) on the full dataset before splitting, so statistics from validation data influence training.
- **Temporal leakage:** random splits on time-dependent data, so the model trains on the future; also aggregates such as "user's average spend" computed over the full history including future rows.
- **Group leakage:** the same patient, user or product appears in both train and test (near-duplicate images, multiple rows per customer).
- **Duplicate leakage:** duplicated records across splits, common in scraped or augmented data.
- **Benchmark contamination (LLMs):** test questions present in pretraining data.

## Prevention
Split first, then fit all preprocessing on training data only, ideally inside a pipeline (`sklearn.pipeline.Pipeline`, `ColumnTransformer`) so cross-validation refits it per fold. Build features with point-in-time correctness (feature stores with "as of" joins). Use group and time-aware splits. Ask of each feature: "Would I know this value at the moment of prediction?"

## Red flags
Suspiciously high accuracy, one feature with overwhelming importance, or a big gap between offline and online metrics.

## Interview questions
- Your fraud model has 0.99 AUC offline but performs badly in production. What do you check?
- Why should a scaler be fit inside the cross-validation loop?
- Give an example of target leakage.
