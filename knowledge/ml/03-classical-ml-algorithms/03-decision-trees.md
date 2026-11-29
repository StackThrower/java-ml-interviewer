# Classical ML Algorithms: Decision trees

## How they're built
A tree recursively splits the data on the feature and threshold that best separate the target, greedily, until a stopping rule. Split criteria: Gini impurity or entropy (information gain) for classification, variance reduction (MSE) for regression. Leaves predict the majority class or the mean value.

## Overfitting and control
A fully grown tree memorizes training data (high variance). Control it with `max_depth`, `min_samples_split`, `min_samples_leaf`, `max_leaf_nodes`, or cost-complexity pruning (`ccp_alpha`), tuned by cross-validation.

## Strengths
Interpretable for small trees (rules a human can read), no need for feature scaling, handle non-linear relationships and interactions naturally, work with mixed feature types, and are fast to predict.

## Weaknesses
Unstable (small data changes can produce a very different tree), axis-aligned splits approximate diagonal boundaries poorly, piecewise-constant predictions can't extrapolate, and greedy splitting isn't globally optimal. Impurity-based feature importance is biased toward high-cardinality features; permutation importance or SHAP are more reliable.

## Categorical and missing values
Implementations differ: CART in scikit-learn needs encoded categories (recent versions support missing values in some estimators), while LightGBM, CatBoost and `HistGradientBoosting` handle categories and missing values natively.

## Why they matter
Trees are the building block of random forests and gradient boosting, which are the strongest general-purpose models for tabular data.

## Interview questions
- How does a decision tree choose a split?
- Gini vs entropy?
- Why are single trees unstable, and how do ensembles fix it?
- Can a regression tree predict values outside the training range?
