# ML Fundamentals: Regularization

## Purpose
Regularization constrains a model to reduce variance and improve generalization, trading a little bias for a larger reduction in variance.

## L2 (ridge, weight decay)
Adds λ·Σw² to the loss. It shrinks weights smoothly toward zero without making them exactly zero, handles correlated features gracefully by spreading weight among them, and corresponds to a Gaussian prior on weights (MAP estimation). In neural networks, weight decay with AdamW is decoupled from the gradient update, which matters for adaptive optimizers.

## L1 (lasso)
Adds λ·Σ|w|. Its corners at zero produce sparse solutions, performing feature selection. With correlated features it tends to pick one arbitrarily. It corresponds to a Laplace prior.

## Elastic net
Combines L1 and L2: sparsity plus stability with correlated features.

## Practical points
- Scale features before applying L1 or L2, since penalties depend on coefficient magnitude.
- Choose λ by cross-validation (`RidgeCV`, `LassoCV`, `LogisticRegression(C=...)` where C = 1/λ).
- Don't regularize the intercept.

## Other regularizers
- **Early stopping:** stop when validation loss stops improving.
- **Dropout:** randomly zero activations during training, an implicit ensemble.
- **Data augmentation:** more varied training examples.
- **Label smoothing:** soften one-hot targets to prevent overconfidence.
- **Tree constraints:** max depth, min samples per leaf, learning rate (shrinkage), subsampling in gradient boosting.
- **Batch normalization** has a mild regularizing effect; **noise injection** too.

## Interview questions
- Why does L1 produce sparse weights and L2 doesn't?
- Why must features be scaled before ridge regression?
- What regularization would you use for a deep network that overfits?
