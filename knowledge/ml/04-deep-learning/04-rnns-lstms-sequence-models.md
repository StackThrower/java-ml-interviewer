# Deep Learning: RNNs, LSTMs and sequence modeling

## Recurrent neural networks
An RNN processes a sequence step by step, updating a hidden state h_t = f(W·x_t + U·h_{t−1}). The same weights are reused at every step, so it handles variable-length input. Training uses backpropagation through time, which suffers from vanishing and exploding gradients over long sequences, so plain RNNs struggle with long-range dependencies.

## LSTM and GRU
LSTMs add a cell state with input, forget and output gates that decide what to write, keep and expose; the additive cell update lets gradients flow across many steps. GRUs merge gates into update and reset gates, with fewer parameters and similar performance. Bidirectional variants read the sequence in both directions for tasks where the whole input is available (tagging).

## Sequence-to-sequence
An encoder compresses the input sequence and a decoder generates the output (translation, summarization). A single fixed-size context vector was a bottleneck; the attention mechanism (Bahdanau, 2014) lets the decoder look at all encoder states, which led directly to transformers.

## Why transformers replaced RNNs
RNNs process tokens sequentially, so training can't be parallelized across time steps, and long-range dependencies remain hard. Self-attention connects every position directly and parallelizes over the sequence, at the cost of O(n²) attention computation.

## Where recurrence still matters
State space models (S4, Mamba) and linear-attention or recurrent hybrids revisit recurrence for linear-time inference on long sequences with constant memory per step. Classical RNNs and LSTMs remain useful for small streaming or on-device time-series problems.

## Time series specifics
For forecasting, also consider gradient boosting with lag features, temporal convolutional networks, and transformer-based forecasting models; always validate with time-based splits.

## Interview questions
- Why do vanilla RNNs struggle with long sequences?
- How does an LSTM's forget gate help?
- What limitation of seq2seq did attention solve?
