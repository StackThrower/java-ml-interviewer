# Classical ML Algorithms: Clustering algorithms

## k-means
Alternates assigning points to the nearest centroid and recomputing centroids as cluster means, minimizing within-cluster squared distance. It converges to a local optimum, so use k-means++ initialization and several restarts (`n_init`). Assumes roughly spherical, similarly sized clusters; sensitive to scaling and outliers; k must be chosen (elbow, silhouette). MiniBatchKMeans scales to large data.

## Hierarchical clustering
Agglomerative clustering starts with single points and merges the closest clusters, producing a dendrogram you can cut at any level. Linkage: single (chaining), complete, average, Ward (minimizes variance increase, similar to k-means). It's O(n²) memory or worse, so suited to small and medium data, and useful when hierarchy matters.

## DBSCAN and HDBSCAN
Density-based: points with at least `min_samples` neighbors within radius ε are core points; clusters grow from connected core points, and sparse points are labeled noise. Finds arbitrarily shaped clusters, doesn't need k, and identifies outliers, but a single ε struggles with clusters of different densities. HDBSCAN handles varying density and is often the better default.

## Gaussian mixture models
Model data as a mixture of Gaussians fit with expectation-maximization. They give soft (probabilistic) assignments and elliptical clusters; choose the number of components with BIC.

## Spectral clustering
Uses eigenvectors of a similarity graph's Laplacian, good for non-convex shapes on modest data sizes.

## Practical workflow
Scale features, reduce dimensionality (PCA) for high-dimensional data, cluster embeddings for text and images, validate stability and interpretability with domain experts, and profile clusters by their feature distributions.

## Interview questions
- When does k-means fail?
- How does DBSCAN handle outliers?
- k-means vs Gaussian mixtures?
