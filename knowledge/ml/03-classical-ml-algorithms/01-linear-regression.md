# Classical ML Algorithms: Linear regression

## Model
ŷ = w·x + b, fit by minimizing squared error. The closed-form solution is the normal equation w = (XᵀX)⁻¹Xᵀy (computed in practice with QR or SVD for numerical stability), or iteratively with gradient descent for very large data.

## Assumptions (for inference, not just prediction)
Linearity of the relationship, independent errors, constant error variance (homoscedasticity), normally distributed errors (for exact confidence intervals and tests), and no perfect multicollinearity. Violations show up in residual plots: curves suggest missing non-linearity, funnels suggest heteroscedasticity (try log-transforming the target or robust standard errors).

## Interpreting coefficients
A coefficient is the expected change in the target for a one-unit change in the feature, holding others constant. Interpretations break down with multicollinearity (coefficients become unstable and can flip sign; check variance inflation factors) and aren't causal without a causal design. Standardize features to compare coefficient magnitudes.

## Non-linearity with linear models
Add polynomial features, splines, interactions or log transforms; the model stays linear in its parameters.

## Regularized variants
Ridge (L2) for multicollinearity and stability, Lasso (L1) for sparse feature selection, Elastic Net for both. Choose the penalty by cross-validation and scale features first.

## Robustness
Squared error is sensitive to outliers; Huber regression, RANSAC or quantile regression are more robust.

## Strengths and weaknesses
Fast, interpretable, a strong baseline, and works with little data. It can't capture complex interactions without feature engineering, and extrapolation beyond the training range is risky.

## Interview questions
- What does multicollinearity do to coefficients?
- How would you model a non-linear relationship with linear regression?
- How do you check the assumptions of linear regression?
