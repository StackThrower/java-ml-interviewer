# Model Evaluation Metrics: Confusion matrix, precision, recall and F1

## Confusion matrix
For binary classification: true positives (TP), false positives (FP), true negatives (TN), false negatives (FN). Every threshold-based metric derives from these four counts, so always look at the matrix, not just one number.

## Core metrics
- **Accuracy** = (TP + TN) / total. Misleading with imbalanced classes.
- **Precision** = TP / (TP + FP): of the items flagged, how many are right? Prioritize when false positives are costly (spam filters blocking real email, fraud alerts that annoy customers).
- **Recall (sensitivity, TPR)** = TP / (TP + FN): of the real positives, how many did we catch? Prioritize when misses are costly (cancer screening, safety).
- **Specificity (TNR)** = TN / (TN + FP).
- **F1** = 2PR / (P + R), the harmonic mean, which is low if either is low. **Fβ** weights recall β times as much as precision (F2 for recall-heavy problems).

## Threshold trade-off
Raising the threshold usually increases precision and lowers recall. Choose the threshold on validation data from business constraints ("at least 90% precision", or minimize expected cost = c_FP·FP + c_FN·FN), not by defaulting to 0.5.

## Multi-class averaging
- **Macro:** average per-class metrics equally, which highlights performance on rare classes.
- **Micro:** pool counts across classes (equals accuracy for single-label multi-class).
- **Weighted:** average weighted by class support.
Report per-class metrics for imbalanced problems.

## Other useful metrics
Matthews correlation coefficient (MCC) is balanced even under heavy imbalance; Cohen's kappa adjusts for chance agreement; balanced accuracy averages recall over classes.

## Interview questions
- A model flags 100 transactions, 80 are fraud, and 200 fraud cases exist in total. What are precision and recall? (0.8 and 0.4.)
- When would you favor recall over precision?
- Macro vs micro F1?
