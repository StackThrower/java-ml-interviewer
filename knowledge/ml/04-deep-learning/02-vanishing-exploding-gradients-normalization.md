# Deep Learning: Vanishing and exploding gradients, normalization and residual connections

## The problem
Backpropagation multiplies many Jacobians. If their magnitudes are below 1, gradients shrink exponentially toward the early layers (vanishing), so those layers barely learn; above 1, they blow up (exploding), producing NaN losses. Saturating activations (sigmoid, tanh), deep plain networks and long RNN sequences are classic causes.

## Remedies
- **ReLU-family activations** don't saturate for positive inputs.
- **Careful initialization** (He, Xavier).
- **Residual connections:** y = x + F(x) gives gradients a direct path through identity connections, enabling networks with hundreds of layers (ResNet) and making transformers trainable.
- **Normalization layers** stabilize activation distributions.
- **Gradient clipping** by global norm (for example, max norm 1.0) prevents explosions, standard in RNN and transformer training.
- **Gated architectures** (LSTM, GRU) for recurrent networks.
- **Learning rate warm-up** avoids huge early updates.

## Batch normalization
Normalizes each feature over the mini-batch, then applies a learned scale and shift. It speeds up training, allows higher learning rates, and regularizes slightly. At inference it uses running averages of mean and variance. Weaknesses: depends on batch size (bad with tiny batches), behaves differently in training and evaluation (a common bug when forgetting `model.eval()`), and is awkward for sequences.

## Layer normalization and RMSNorm
LayerNorm normalizes across features within each example, independent of batch size, which makes it the standard for transformers. RMSNorm drops mean-centering and only rescales by the root mean square; it's cheaper and used in most modern LLMs. Pre-norm placement (normalize before attention and MLP sublayers) trains more stably than post-norm for deep transformers.

## Other normalizations
Group normalization (for small batches in vision) and weight normalization.

## Interview questions
- Why do residual connections help deep networks train?
- Batch norm vs layer norm: why do transformers use layer norm?
- Your loss becomes NaN after a few hundred steps. What do you check?
