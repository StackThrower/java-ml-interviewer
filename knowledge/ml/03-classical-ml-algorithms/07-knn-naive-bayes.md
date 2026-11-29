# Classical ML Algorithms: k-nearest neighbors and Naive Bayes

## k-NN
A lazy, non-parametric method: store the training data and predict by majority vote (classification) or average (regression) of the k closest points. No training cost, but prediction requires searching the data.

Key choices: k (small k means low bias and high variance; choose by cross-validation, an odd k avoids ties in binary problems), the distance metric (Euclidean, Manhattan, cosine for text and embeddings), and distance weighting. Features must be scaled, or large-range features dominate distances.

Weaknesses: the curse of dimensionality (in high dimensions all points become nearly equidistant), slow prediction on large datasets (mitigated with KD-trees or ball trees in low dimensions, and approximate nearest neighbor indexes such as HNSW for embeddings), and sensitivity to irrelevant features. The same nearest-neighbor idea underlies vector search in RAG systems.

## Naive Bayes
Applies Bayes' theorem assuming features are conditionally independent given the class: P(y | x) ∝ P(y) Πᵢ P(xᵢ | y). Variants:
- **Multinomial NB:** word counts for text classification.
- **Bernoulli NB:** binary word presence.
- **Gaussian NB:** continuous features assumed normal within each class.
- **Complement NB:** better for imbalanced text.
Laplace (additive) smoothing prevents zero probabilities for unseen words. Computations use log probabilities to avoid underflow.

Strengths: extremely fast training and prediction, works with little data and many features, a strong baseline for spam filtering and document classification. Weaknesses: the independence assumption is usually false, which makes probabilities poorly calibrated (often extreme), although the ranking of classes is frequently still good.

## Interview questions
- Why does k-NN need feature scaling?
- What is the curse of dimensionality?
- Why is Naive Bayes "naive" and why does it still work for spam?
- What does Laplace smoothing do?
