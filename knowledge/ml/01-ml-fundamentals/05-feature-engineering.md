# ML Fundamentals: Feature engineering and preprocessing

## Numeric features
Scaling (standardization or min-max) matters for distance-based models (k-NN, SVM, k-means), gradient-based training and regularized linear models; tree models don't need it. Log or Box-Cox transforms tame skewed distributions (income, counts). Binning can capture non-linearity for linear models. Clip or winsorize extreme outliers when they're errors.

## Categorical features
- **One-hot encoding** for low cardinality; drop one level for unregularized linear models to avoid collinearity.
- **Ordinal encoding** when categories have an order, or for tree models.
- **Target (mean) encoding** for high cardinality: replace a category with the mean target, computed out-of-fold with smoothing to avoid leakage.
- **Hashing** for huge or open-ended vocabularies.
- **Learned embeddings** in neural networks.
CatBoost handles categorical features natively with ordered target statistics.

## Missing values
Understand why values are missing (completely at random, at random, or not at random). Options: mean or median imputation, a constant plus a missing-indicator feature (missingness is often informative), model-based imputation, or models that handle missing values natively (XGBoost, LightGBM, HistGradientBoosting).

## Dates, text and interactions
Extract day of week, hour, holidays, time since an event, and cyclical encodings (sin/cos of hour). Text: TF-IDF, n-grams, or embeddings from pretrained models. Interactions and ratios (price per square meter) encode domain knowledge. Aggregations over entity history (transactions in the last 7 days) are powerful but must be point-in-time correct.

## Pipelines
Wrap preprocessing and the model in one pipeline so the same transformations are applied in training, cross-validation and serving, avoiding leakage and train-serving skew.

## Interview questions
- How would you encode a ZIP code feature with 30,000 values?
- Do tree models need feature scaling?
- How do you handle missing values informatively?
