# Transformers and LLMs: Transformer architecture

## The block
Each transformer layer has a multi-head attention sublayer and a position-wise feed-forward network (MLP, typically expanding to about 4× the model dimension, or SwiGLU variants), each wrapped with a residual connection and normalization. Modern LLMs use pre-norm (normalize before each sublayer) with RMSNorm for stable training of deep stacks. The MLP layers hold most of the parameters and are thought to store much factual knowledge.

## Three families
- **Encoder-only (BERT, RoBERTa, DeBERTa):** bidirectional attention, trained with masked language modeling. Best for understanding tasks: classification, NER, embeddings, reranking.
- **Decoder-only (GPT, Llama, Claude, Mistral):** causal attention, trained on next-token prediction. The dominant architecture for generative LLMs; scales well and handles any task phrased as text continuation.
- **Encoder-decoder (original Transformer, T5, BART):** an encoder reads the input and a decoder generates with cross-attention; strong for translation and summarization.

## Positional information
Attention is permutation-invariant, so position must be injected: sinusoidal or learned absolute embeddings in early models; relative schemes now dominate, especially rotary position embeddings (RoPE), which rotate queries and keys by position-dependent angles, and ALiBi (linear attention biases). RoPE scaling methods (position interpolation, YaRN) extend context windows after training.

## Input and output
Tokens are mapped to embeddings; the final hidden states are projected to vocabulary logits (often with tied input and output embeddings). Softmax gives the next-token distribution.

## Mixture of experts
MoE layers replace the dense MLP with many expert MLPs and a router that sends each token to a few experts (top-k). Total parameters grow while compute per token stays modest. Challenges: load balancing (auxiliary losses), routing instability, and memory to hold all experts.

## Interview questions
- Encoder-only vs decoder-only: which would you use for classification and for chat?
- Why do transformers need positional encodings?
- What does a mixture-of-experts layer change?
