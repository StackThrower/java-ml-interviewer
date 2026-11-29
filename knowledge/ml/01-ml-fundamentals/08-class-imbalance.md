# ML Fundamentals: Handling imbalanced data

## Why it's hard
With 1% positives (fraud, rare disease, defects), a model predicting "negative" always gets 99% accuracy. Models also see few positive examples to learn from, and default thresholds of 0.5 are rarely appropriate.

## Use the right metrics
Precision, recall, F1 or Fβ, PR-AUC (average precision), recall at a fixed precision or false positive rate, and cost-based metrics. ROC-AUC can look optimistic when negatives dominate, because the false positive rate stays small even with many false positives.

## Techniques
- **Threshold tuning:** often the simplest and most effective; pick the threshold on validation data that optimizes the business metric or meets a precision constraint.
- **Class weights:** weight the loss by inverse class frequency (`class_weight="balanced"`, `scale_pos_weight` in XGBoost).
- **Resampling:** undersample the majority class (fast, loses information), oversample the minority (risk of overfitting duplicates), or synthesize examples with SMOTE and variants. Resample only the training folds, never validation or test data.
- **Algorithms:** gradient boosting handles imbalance reasonably with weights; anomaly detection (isolation forest, autoencoders) suits extremely rare or unlabeled positives; focal loss for deep learning.
- **More positive data:** active learning, better labeling, or data augmentation.

## Calibration after resampling
Oversampling and class weights distort predicted probabilities. If probabilities matter (risk scoring, expected cost), recalibrate on untouched validation data (Platt scaling or isotonic regression) or correct with the known prior ratio.

## Stratification
Use stratified splits and stratified cross-validation so each fold contains positives.

## Interview questions
- Why is accuracy misleading for fraud detection?
- Where in the pipeline should you apply SMOTE?
- ROC-AUC vs PR-AUC for a 0.1% positive rate?
