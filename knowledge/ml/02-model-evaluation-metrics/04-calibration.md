# Model Evaluation Metrics: Probability calibration

## What calibration means
A calibrated classifier's predicted probabilities match observed frequencies: among cases scored 0.7, about 70% are positive. Ranking metrics like AUC ignore calibration, but it's critical when probabilities feed decisions (expected loss, pricing, risk thresholds, combining models, medical risk scores).

## Measuring
- **Reliability diagram:** bin predictions and plot mean predicted probability versus observed positive rate; the diagonal is perfect.
- **Expected calibration error (ECE):** the weighted average gap between confidence and accuracy across bins (sensitive to the binning choice).
- **Brier score:** mean squared error of probabilities; combines calibration and discrimination.
- **Log loss:** also rewards calibration.

## Typical miscalibration
Naive Bayes and boosted trees often push probabilities toward extremes; random forests are often under-confident near 0 and 1; SVMs output scores, not probabilities; modern deep networks tend to be overconfident. Class weights and resampling deliberately distort probabilities.

## Calibration methods
Fit on a held-out calibration set, never the training data:
- **Platt scaling:** a logistic regression on the model's scores; works well with little data and sigmoid-shaped distortion.
- **Isotonic regression:** a non-parametric monotonic mapping; flexible but needs more data and can overfit.
- **Temperature scaling:** divide neural network logits by a learned temperature T; one parameter, preserves ranking, and is standard for deep classifiers.
scikit-learn's `CalibratedClassifierCV` does Platt or isotonic with cross-validation.

## Calibration and drift
Calibration decays when the base rate shifts in production (for example, the fraud rate doubles). Monitor predicted versus observed rates and recalibrate periodically.

## Interview questions
- Why does a model with high AUC still need calibration?
- Platt scaling vs isotonic regression?
- How would you check whether a fraud model's probabilities are trustworthy?
