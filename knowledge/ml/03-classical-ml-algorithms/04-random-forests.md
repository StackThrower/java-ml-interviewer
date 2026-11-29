# Classical ML Algorithms: Random forests and bagging

## Bagging
Bootstrap aggregating trains many models on bootstrap samples (sampling with replacement) and averages their predictions. Averaging reduces variance, so it works best with low-bias, high-variance base models like deep trees.

## Random forest
Bagging of decision trees plus feature randomness: each split considers only a random subset of features (`max_features`, often √p for classification and p/3 for regression). This decorrelates the trees, so averaging reduces variance more than plain bagging.

## Out-of-bag estimates
Each tree leaves out about 37% of samples (1 − 1/e). Predicting those with the trees that didn't see them gives an out-of-bag error estimate, roughly equivalent to cross-validation for free.

## Hyperparameters
`n_estimators` (more trees rarely hurt; returns diminish), `max_features`, `max_depth` / `min_samples_leaf` (often left large), and `class_weight` for imbalance. Random forests are relatively insensitive to tuning, which makes them strong baselines.

## Feature importance
Mean decrease in impurity is fast but biased toward continuous and high-cardinality features. Permutation importance on validation data and SHAP values are more trustworthy. Correlated features share importance, which can make each look less important.

## Strengths and weaknesses
Robust, little tuning, handles non-linearity and interactions, resistant to overfitting compared with single trees, parallelizes across trees. Weaknesses: large models and slower inference than linear models, poor extrapolation, probabilities that are often not well calibrated, and usually slightly lower accuracy than well-tuned gradient boosting on tabular data.

## Extra Trees
Extremely randomized trees pick random thresholds too, adding variance reduction and speed.

## Interview questions
- Why does a random forest generalize better than one deep tree?
- What does the feature subsampling achieve?
- What is out-of-bag error?
