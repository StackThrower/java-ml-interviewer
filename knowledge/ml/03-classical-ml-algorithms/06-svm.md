# Classical ML Algorithms: Support vector machines

## Maximum margin
A linear SVM finds the hyperplane that separates classes with the largest margin. Only the points on or inside the margin (support vectors) determine the boundary. The soft-margin formulation allows violations, minimizing ‖w‖² + C·Σ hinge losses. Large C fits training data tightly (low bias, high variance); small C allows more violations and a wider margin (more regularization).

## The kernel trick
SVMs depend on data only through dot products, so a kernel K(x, x′) computes dot products in a high-dimensional feature space without constructing it. Common kernels: linear, polynomial, and RBF (Gaussian), K = exp(−γ‖x − x′‖²). For RBF, large γ creates very local, wiggly boundaries (overfitting) and small γ creates smooth ones. Tune C and γ together with a grid or random search on a log scale.

## Practical considerations
- Scale features; SVMs are distance-based.
- Kernel SVM training scales between O(n²) and O(n³), which is impractical beyond about 100k samples; use linear SVMs (`LinearSVC`, SGD with hinge loss) or approximate kernels (random Fourier features, Nyström) for large data.
- SVMs output decision scores, not probabilities; calibrate (Platt scaling) if needed.
- Multi-class is handled by one-vs-one or one-vs-rest.

## Variants
Support vector regression uses an ε-insensitive tube; one-class SVM does novelty detection.

## Where they fit today
Strong on small-to-medium, high-dimensional problems (text classification, bioinformatics) with clear margins. On large tabular datasets, gradient boosting usually wins; on images and text at scale, neural networks dominate.

## Interview questions
- What are support vectors?
- What does the C parameter control?
- Explain the kernel trick.
- Why don't SVMs scale to millions of rows?
