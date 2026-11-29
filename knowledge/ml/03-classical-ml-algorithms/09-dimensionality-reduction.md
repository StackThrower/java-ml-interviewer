# Classical ML Algorithms: Dimensionality reduction (PCA, t-SNE, UMAP)

## PCA
Principal component analysis finds orthogonal directions of maximum variance, the eigenvectors of the covariance matrix (computed with SVD of the centered data). Projecting onto the top k components gives the best rank-k linear approximation in squared error. Standardize features first unless they share units. Choose k by explained variance (for example, 95%) or downstream performance.

Uses: compression, noise reduction, speeding up models, visualizing data, and removing multicollinearity. Limits: linear only, components can be hard to interpret, and maximum-variance directions aren't necessarily the most predictive (supervised alternatives like LDA or PLS consider the target).

## Kernel PCA, truncated SVD and others
Kernel PCA captures non-linear structure. Truncated SVD works directly on sparse matrices (latent semantic analysis on TF-IDF). Non-negative matrix factorization gives additive, interpretable parts (topics). Autoencoders learn non-linear compressions with neural networks.

## t-SNE
Preserves local neighborhoods for 2D or 3D visualization by matching pairwise similarity distributions (with a heavy-tailed Student-t distribution in low dimensions). Results depend on perplexity and random seed; global distances and cluster sizes aren't meaningful; it's slow and not suitable as a general feature transform for new data.

## UMAP
Builds a neighborhood graph and optimizes a low-dimensional layout. Faster than t-SNE, preserves more global structure, supports transforming new points, and can be used as a preprocessing step for clustering (UMAP followed by HDBSCAN is common for embeddings). Key parameters: `n_neighbors` (local versus global) and `min_dist`.

## Feature selection vs extraction
Selection keeps original features (filter methods like mutual information, wrapper methods like recursive feature elimination, embedded methods like L1 and tree importance), preserving interpretability. Extraction (PCA) creates new combined features.

## Interview questions
- How does PCA work, and why scale data first?
- Can you use t-SNE output as features for a classifier?
- PCA vs UMAP for visualizing embeddings?
