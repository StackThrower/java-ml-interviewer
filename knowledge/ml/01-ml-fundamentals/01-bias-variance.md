# ML Fundamentals: Bias-variance trade-off, underfitting and overfitting

## Decomposition
For squared error, expected test error = bias² + variance + irreducible noise. **Bias** is error from wrong assumptions (a model too simple to capture the pattern). **Variance** is sensitivity to the particular training sample (a model that changes a lot with different data). Noise can't be reduced by any model.

## Diagnosing
- **Underfitting (high bias):** training error is high and validation error is similar. Fixes: a more expressive model, better features, less regularization, training longer.
- **Overfitting (high variance):** training error is low but validation error is much higher. Fixes: more data, data augmentation, regularization (L1/L2, dropout, weight decay), simpler models, early stopping, ensembling (bagging reduces variance), feature selection.
Learning curves (error versus training set size) show which regime you're in: if the curves have converged at a high error, more data won't help; if there's a large gap, more data likely will.

## Model complexity
Classical view: as complexity grows, bias falls and variance rises, giving a U-shaped test error curve. Modern deep learning shows **double descent**: heavily over-parameterized models can generalize well again past the interpolation threshold, helped by implicit regularization from SGD and architecture choices.

## Examples
k-NN with k = 1 has low bias and high variance; large k smooths predictions (higher bias). Deep decision trees overfit; random forests average many trees to cut variance. Linear regression on non-linear data underfits.

## Interview questions
- Your model has 99% training accuracy and 70% validation accuracy. What do you do?
- Does adding more data help a high-bias model?
- How do bagging and boosting relate to bias and variance? (Bagging mainly reduces variance; boosting mainly reduces bias.)
