# Classical ML Algorithms: Choosing models, hyperparameter tuning and interpretability

## Choosing an algorithm for tabular data
Start with a baseline (majority class, mean, simple rules), then logistic or linear regression, then gradient boosting (LightGBM, XGBoost, CatBoost) as the usual strongest option. Consider random forests for robustness with little tuning, k-NN or SVMs for small datasets, and neural networks for very large datasets, unstructured inputs, or when combining tabular data with text and images. Also weigh interpretability, latency, memory and maintenance.

## Hyperparameter tuning
- **Grid search:** exhaustive, wasteful in high dimensions.
- **Random search:** usually better than grid for the same budget, because few hyperparameters matter much.
- **Bayesian optimization:** models the score surface (Optuna's TPE, Gaussian processes) and picks promising settings.
- **Early-stopping-based methods:** successive halving and Hyperband prune bad trials early.
Always tune inside cross-validation or on a validation set, keep the test set untouched, search learning rates and regularization on log scales, and track experiments (MLflow, Weights & Biases).

## Interpretability
- **Global:** coefficients for linear models, permutation importance, partial dependence plots and accumulated local effects (more reliable with correlated features).
- **Local:** SHAP values (Shapley-value attributions; TreeSHAP is exact and fast for tree ensembles) explain individual predictions; LIME fits local surrogate models; counterfactual explanations say what would need to change for a different outcome.
- **Inherently interpretable models:** sparse linear models, small trees, generalized additive models (Explainable Boosting Machines).
Attribution isn't causation: correlated features share or swap credit, and explanations describe the model, not the world.

## Pipelines and reproducibility
Package preprocessing and model in one pipeline, fix random seeds, version data and code, and log parameters and metrics for every experiment.

## Interview questions
- Which model would you try first on a tabular churn dataset and why?
- Why is random search often better than grid search?
- How would you explain a single loan rejection to a customer?
