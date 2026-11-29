# ML Fundamentals: Data splits and cross-validation

## Three splits
The **training** set fits parameters, the **validation** set guides choices (hyperparameters, features, early stopping, model selection), and the **test** set gives a final unbiased estimate, touched once at the end. Reusing the test set for decisions leaks information and inflates reported performance.

## Cross-validation
k-fold CV splits data into k folds, trains on k−1 and validates on the remaining one, rotating through all folds; average the scores and look at their spread. Typical k is 5 or 10. Use it when data is limited. Variants:
- **Stratified k-fold:** preserves class proportions, essential for imbalanced classification.
- **Group k-fold:** keeps all rows of one entity (patient, user, session) in the same fold, preventing leakage between related samples.
- **Time-series split:** train on the past and validate on the future (expanding or sliding window); never shuffle temporal data.
- **Nested CV:** an inner loop tunes hyperparameters and an outer loop estimates performance without optimistic bias.
- **Leave-one-out:** k = n, nearly unbiased but high variance and expensive.

## Split sizes
With small data, 60/20/20 or CV; with millions of examples, a few percent for validation and test is enough to measure precisely. The test set should reflect production distribution (same time period, user mix, and preprocessing).

## Distribution shift
If production data differs from training data (new users, new time period), a random split overestimates performance. Use out-of-time validation, and compare train and production feature distributions. Adversarial validation (train a classifier to distinguish train from test rows) detects shift.

## Interview questions
- Why not tune hyperparameters on the test set?
- How would you validate a model that forecasts next month's demand?
- When do you need group k-fold?
