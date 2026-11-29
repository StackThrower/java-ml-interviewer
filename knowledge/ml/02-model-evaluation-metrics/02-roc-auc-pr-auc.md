# Model Evaluation Metrics: ROC-AUC and PR-AUC

## ROC curve
Plots the true positive rate (recall) against the false positive rate (FP / (FP + TN)) across all thresholds. The diagonal is a random classifier; the top-left corner is perfect.

## ROC-AUC
The area under the ROC curve equals the probability that a randomly chosen positive is scored higher than a randomly chosen negative. It's threshold-independent and invariant to monotonic transformations of scores, so it measures ranking quality, not calibration. 0.5 means random, 1.0 perfect.

## Precision-recall curve and PR-AUC
Plots precision against recall across thresholds. Its area (often computed as average precision) focuses on the positive class. A random classifier's PR-AUC equals the positive rate, so a PR-AUC of 0.3 with a 1% base rate is a strong result.

## Which to use
With heavy imbalance, ROC-AUC can look excellent while precision is poor, because the FPR denominator (all negatives) is huge: 1,000 false positives among a million negatives is only 0.1% FPR. PR-AUC exposes this, so prefer PR-AUC or precision at a fixed recall for rare-event problems (fraud, anomaly detection, retrieval). ROC-AUC is fine when classes are reasonably balanced or when both classes matter equally.

## Partial and operating-point metrics
Business decisions happen at one threshold, so also report metrics at the operating point: recall at 1% FPR, precision at top-k, or partial AUC over the relevant FPR range.

## Multi-class
One-vs-rest ROC-AUC averaged macro or weighted.

## Pitfalls
Comparing AUCs on different test sets, ignoring confidence intervals (bootstrap them), and optimizing AUC when the real need is calibrated probabilities.

## Interview questions
- What does an AUC of 0.8 mean probabilistically?
- Why can ROC-AUC be misleading for fraud detection?
- What is the PR-AUC of a random classifier?
