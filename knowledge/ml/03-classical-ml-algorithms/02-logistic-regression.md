# Classical ML Algorithms: Logistic regression

## Model
p(y = 1 | x) = σ(w·x + b), where σ(z) = 1 / (1 + e^−z). The linear part models the log-odds: log(p / (1 − p)) = w·x + b, so the decision boundary is linear. It's trained by minimizing log loss (maximum likelihood), a convex problem with no closed form, solved with L-BFGS, Newton methods, coordinate descent (liblinear) or SGD.

## Interpreting coefficients
A one-unit increase in feature j multiplies the odds by e^(w_j). For example, w = 0.7 means the odds roughly double. As with linear regression, scaling and correlated features affect interpretation.

## Regularization
Usually regularized by default (scikit-learn uses L2 with `C = 1/λ`). Without regularization, perfectly separable data makes weights grow without bound. L1 gives sparse models.

## Multi-class
Multinomial (softmax) regression fits all classes jointly; one-vs-rest trains a binary model per class.

## Probabilities
Logistic regression tends to be well calibrated when the model is correctly specified, which makes it popular for credit scoring and risk models where probabilities and explainability matter. Class weights or resampling distort calibration.

## Strengths and weaknesses
Fast, interpretable, robust baseline, works well with high-dimensional sparse features (text with TF-IDF). It needs feature engineering for non-linear relationships (interactions, splines, binning), and is sensitive to outliers in features and to unscaled inputs during optimization.

## Interview questions
- Why is it called regression if it's used for classification?
- How do you interpret a logistic regression coefficient?
- What happens with perfectly separable data?
- Why is log loss used instead of MSE?
