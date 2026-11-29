# Deep Learning: Neural network fundamentals and backpropagation

## Building blocks
A feed-forward network stacks layers that compute h = f(Wx + b), where f is a non-linear activation. Without non-linearities, any stack of layers collapses into one linear transformation. The universal approximation theorem says one wide hidden layer can approximate any continuous function, but deep networks learn hierarchical features far more efficiently.

## Activations
- **ReLU** max(0, x): cheap, avoids saturation for positive inputs; units can "die" if they always output 0. Leaky ReLU and ELU keep a small gradient for negatives.
- **GELU** and **SiLU/Swish:** smooth variants used in transformers; gated versions (SwiGLU) are standard in modern LLM feed-forward blocks.
- **Sigmoid** and **tanh:** saturate and cause vanishing gradients in deep stacks; sigmoid remains common for binary outputs and gates.
- **Softmax** turns logits into a probability distribution for multi-class outputs.

## Backpropagation
The chain rule applied through the computation graph: a forward pass computes activations and the loss; a backward pass propagates gradients from the loss to every parameter, reusing intermediate values. Frameworks (PyTorch autograd, JAX) build the graph and compute gradients automatically. Memory grows with stored activations, which is why activation checkpointing (recomputing activations during the backward pass) trades compute for memory.

## Training loop
For each mini-batch: forward pass, compute loss, `optimizer.zero_grad()`, `loss.backward()`, optional gradient clipping, `optimizer.step()`, and learning rate scheduler step. Switch to `model.eval()` and `torch.no_grad()` for validation so dropout and batch norm behave correctly and no gradients are stored.

## Initialization
Weights must break symmetry and keep activation variance stable across layers: Xavier/Glorot for tanh-like activations, He/Kaiming for ReLU. Bad initialization causes vanishing or exploding activations from the start.

## Interview questions
- Why do neural networks need non-linear activations?
- Explain backpropagation in your own words.
- What is a dying ReLU?
- Why call `model.eval()` during validation?
