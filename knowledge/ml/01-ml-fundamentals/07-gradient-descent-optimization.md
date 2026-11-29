# ML Fundamentals: Gradient descent and optimizers

## Gradient descent
Update parameters in the direction that reduces loss: θ ← θ − η∇L(θ). The learning rate η is the most important hyperparameter: too high diverges or oscillates, too low trains slowly or gets stuck.

## Batch sizes
- **Batch GD:** exact gradient over all data, too slow for large datasets.
- **Stochastic GD:** one example at a time, noisy but cheap.
- **Mini-batch:** the standard (32 to thousands of examples), balancing gradient noise and hardware efficiency. Gradient noise helps escape sharp minima and saddle points. Larger batches usually need larger learning rates (linear scaling rule) and warm-up.

## Optimizers
- **Momentum:** accumulates a velocity of past gradients to accelerate in consistent directions and dampen oscillations. Nesterov momentum looks ahead.
- **AdaGrad:** per-parameter learning rates scaled by accumulated squared gradients; good for sparse features but rates decay too much.
- **RMSProp:** an exponential moving average of squared gradients, fixing AdaGrad's decay.
- **Adam:** momentum plus RMSProp with bias correction; robust default for deep learning. **AdamW** decouples weight decay and is standard for transformers.
- Newer optimizers such as Lion and Muon (orthogonalized updates for matrix parameters) are used in some large-scale training.

## Learning rate schedules
Warm-up (linearly increase the rate at the start to stabilize training, especially with Adam and large batches), then decay: step, cosine, linear, or inverse square root. One-cycle schedules and learning-rate range tests help choose values.

## Convex vs non-convex
Linear and logistic regression have convex losses with one global minimum. Neural networks are non-convex, but in high dimensions most critical points are saddle points, and many minima generalize similarly well.

## Second-order methods
Newton's method uses the Hessian for faster convergence but costs O(n²) memory; L-BFGS approximates it and works well for small and medium convex problems (it's a scikit-learn solver for logistic regression).

## Interview questions
- What happens if the learning rate is too high?
- Why is Adam popular and what does AdamW change?
- Why use learning rate warm-up?
