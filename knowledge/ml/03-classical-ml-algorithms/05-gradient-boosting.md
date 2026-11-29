# Classical ML Algorithms: Gradient boosting (XGBoost, LightGBM, CatBoost)

## Idea
Boosting builds an additive model sequentially: each new weak learner (a shallow tree) fits the negative gradient of the loss with respect to the current predictions (the residuals for squared error). Predictions are the sum of all trees scaled by a learning rate. Boosting mainly reduces bias, unlike bagging.

## Key hyperparameters
- `learning_rate` (shrinkage) and `n_estimators`: smaller rates need more trees but generalize better; use early stopping on a validation set to pick the number of trees.
- Tree complexity: `max_depth` (often 3–8) or `num_leaves` (LightGBM), `min_child_weight` / `min_data_in_leaf`.
- Randomness: row subsampling (`subsample`) and column subsampling (`colsample_bytree`) reduce overfitting and speed training.
- Regularization: L1/L2 on leaf weights (`reg_alpha`, `reg_lambda`), and `gamma` (minimum loss reduction to split).

## Libraries
- **XGBoost:** second-order (Newton) optimization with regularized objective, sparsity-aware split finding, histogram method, GPU support.
- **LightGBM:** histogram-based, leaf-wise growth (faster, can overfit small data; limit `num_leaves`), gradient-based one-side sampling, native categorical support.
- **CatBoost:** ordered boosting and ordered target statistics for categorical features (reduces target leakage), symmetric trees for fast inference, good defaults.
- scikit-learn's `HistGradientBoosting*` is a solid built-in option.

## Why it dominates tabular data
Gradient-boosted trees handle heterogeneous features, missing values, non-linearities and interactions with little preprocessing, and consistently win tabular benchmarks against deep learning at moderate data sizes.

## Pitfalls
Overfitting without early stopping, leakage through target encoding, tuning too many hyperparameters on one validation set, and poor extrapolation. Monotonic constraints can enforce domain knowledge (price up → demand not up).

## Interview questions
- How does boosting differ from bagging?
- What does the learning rate do in gradient boosting?
- Why does LightGBM's leaf-wise growth risk overfitting?
