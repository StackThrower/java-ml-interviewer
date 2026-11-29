# ML Fundamentals: Loss functions

## Regression losses
- **Mean squared error (MSE):** penalizes large errors quadratically and is sensitive to outliers. Minimizing it predicts the conditional mean; it corresponds to Gaussian noise maximum likelihood.
- **Mean absolute error (MAE):** robust to outliers; predicts the conditional median; gradient is constant, so optimization near the minimum is less smooth.
- **Huber loss:** quadratic for small errors and linear for large ones, combining both benefits with a threshold δ.
- **Quantile (pinball) loss:** predicts a chosen quantile, used for prediction intervals and asymmetric costs (inventory).
- **Poisson and Tweedie** losses for counts and insurance claims.

## Classification losses
- **Log loss / binary cross-entropy:** −[y log p + (1−y) log(1−p)]. It's the negative log-likelihood of a Bernoulli model, gives calibrated probabilities, and heavily penalizes confident mistakes.
- **Categorical cross-entropy** with softmax for multi-class; numerically stable implementations combine log-softmax and NLL (use logits, not probabilities, as input).
- **Hinge loss** (SVM): max(0, 1 − y·f(x)), focusing on the margin; not probabilistic.
- **Focal loss:** down-weights easy examples, used for extreme class imbalance (object detection).
- **Class weights** scale losses for minority classes.

## Ranking and representation losses
Pairwise (RankNet, BPR) and listwise (LambdaMART, softmax) ranking losses; contrastive and triplet losses for embeddings; InfoNCE for contrastive pretraining (CLIP, sentence embeddings).

## Loss vs metric
The loss is what you optimize (it should be differentiable and well behaved); the metric is what the business cares about (F1, revenue, recall at a fixed precision). They can differ; choose thresholds and models using the metric on validation data.

## Interview questions
- Why use cross-entropy rather than MSE for classification?
- Which loss would you choose with many outliers in the target?
- Why compute cross-entropy from logits?
