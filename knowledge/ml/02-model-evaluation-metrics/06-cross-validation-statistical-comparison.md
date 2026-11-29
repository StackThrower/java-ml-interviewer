# Model Evaluation Metrics: Comparing models reliably

## Variance of estimates
A metric on a finite test set is an estimate with uncertainty. With 1,000 test examples and 85% accuracy, the 95% confidence interval is roughly ±2.2 percentage points, so a 1-point improvement may be noise.

## Confidence intervals
- **Bootstrap:** resample the test set with replacement many times, recompute the metric, and take percentiles. Works for any metric (AUC, F1, NDCG).
- **Cross-validation spread:** report mean ± standard deviation across folds, keeping in mind that folds aren't independent.
- **Analytical intervals** for proportions (Wilson interval).

## Paired comparisons
Compare models on the same examples: McNemar's test for paired classification outcomes, paired bootstrap of the metric difference, or the 5×2 cross-validation paired t-test. Paired tests are more powerful because they cancel per-example difficulty.

## Multiple comparisons and overfitting the validation set
Trying hundreds of models or hyperparameter settings on one validation set eventually finds one that looks good by chance. Keep a final untouched test set, use nested cross-validation, and be skeptical of tiny wins. Public leaderboards suffer from the same issue.

## Slicing
Aggregate metrics hide problems. Evaluate by segments: user cohorts, regions, device types, new versus returning users, rare classes, and sensitive groups for fairness. A model can improve overall while degrading an important segment.

## Error analysis
Read misclassified examples, cluster errors, and categorize causes (label noise, missing features, ambiguous cases, distribution shift). This usually yields bigger gains than more hyperparameter tuning.

## Interview questions
- Model B beats A by 0.5% accuracy. Is B better?
- How do you compute a confidence interval for AUC?
- Why evaluate on data slices?
