# Transformers and LLMs: Self-attention

## Scaled dot-product attention
Each token's representation is projected into a query Q, a key K and a value V. Attention computes softmax(QKᵀ / √d_k)·V: every token takes a weighted average of all values, with weights from how well its query matches each key. Dividing by √d_k keeps dot products from growing with dimension, which would saturate the softmax and shrink gradients.

## Multi-head attention
Several heads with separate projections attend in parallel, letting the model capture different relationships at once (syntax, coreference, positional patterns); outputs are concatenated and projected back.

## Masks
Causal (look-ahead) masks prevent decoder tokens from attending to future positions, which is required for autoregressive generation. Padding masks ignore padding tokens in batched sequences.

## Complexity
Attention costs O(n²·d) time and O(n²) memory in sequence length n, which limits context length. Solutions: FlashAttention (exact attention computed in tiles in fast on-chip memory, avoiding materializing the n×n matrix; big speed and memory gains), sparse and sliding-window attention, linear attention approximations, and grouped-query attention to shrink the KV cache.

## Self-attention vs cross-attention
In self-attention, Q, K and V come from the same sequence. In cross-attention, queries come from one sequence (the decoder, or image latents in diffusion) and keys and values from another (the encoder output, or text embeddings).

## Why it works so well
Any two positions interact directly in one layer (short gradient paths for long-range dependencies), computation parallelizes across the sequence, and the mechanism is general enough for text, images, audio and more.

## Interview questions
- Walk through the attention formula and explain the √d_k.
- Why use multiple heads?
- What is the computational complexity of attention, and how do models handle long contexts?
- Self-attention vs cross-attention?
