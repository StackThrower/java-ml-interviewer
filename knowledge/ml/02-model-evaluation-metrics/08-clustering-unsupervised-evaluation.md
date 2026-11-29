# Model Evaluation Metrics: Evaluating clustering and unsupervised models

## Internal metrics (no labels)
- **Silhouette score:** for each point, (b − a) / max(a, b), where a is the mean distance to its own cluster and b to the nearest other cluster. Ranges from −1 to 1; higher means well-separated clusters. Biased toward convex clusters.
- **Davies-Bouldin index:** average similarity between each cluster and its most similar one; lower is better.
- **Calinski-Harabasz index:** ratio of between-cluster to within-cluster dispersion; higher is better.
- **Inertia (within-cluster sum of squares):** decreases with more clusters; the elbow method looks for diminishing returns.

## External metrics (with ground-truth labels)
Adjusted Rand Index (agreement between partitions corrected for chance), normalized mutual information, homogeneity, completeness and V-measure, and purity.

## Choosing k
Combine the elbow method, silhouette analysis, the gap statistic, information criteria (BIC/AIC for Gaussian mixtures) and, most importantly, whether clusters are interpretable and useful for the business task (segments that marketing can act on).

## Stability
Re-run clustering with different seeds and bootstrap samples; unstable clusters are probably artifacts. Check sensitivity to scaling and feature choice, since distance-based methods depend heavily on both.

## Dimensionality reduction
PCA: explained variance ratio per component. t-SNE and UMAP visualizations are for exploration only; distances between clusters and cluster sizes in these plots aren't meaningful, and results depend on hyperparameters (perplexity, n_neighbors).

## Anomaly detection
With some labels, use precision at k or PR-AUC on known anomalies; without labels, inspect top-scored items with domain experts and track alert precision over time.

## Downstream evaluation
Often the best test is extrinsic: do embeddings or clusters improve a downstream model, search relevance, or campaign results?

## Interview questions
- How do you choose the number of clusters?
- What does a silhouette score of 0.1 suggest?
- Can you compare distances between clusters in a t-SNE plot?
