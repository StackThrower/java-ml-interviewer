# MLOps and Production ML: Scalability, latency and cost of ML systems

## Latency budgets
Break down end-to-end latency: network, feature retrieval, preprocessing, model inference, postprocessing. Feature lookups and remote calls often dominate. Set SLOs on p95/p99, not averages.

## Making inference cheaper and faster
- Model compression: quantization (INT8, FP8, INT4), pruning, knowledge distillation into smaller models.
- Compilation: ONNX Runtime, TensorRT, OpenVINO, `torch.compile`.
- Batching: dynamic batching on servers to increase GPU utilization, trading a little latency for throughput.
- Caching: cache predictions for repeated inputs and embeddings for unchanged documents.
- Cascades: a cheap model handles most requests and escalates uncertain ones to an expensive model.
- Precomputation: batch-score where freshness allows, and serve lookups.
- Right hardware: CPUs for small tree models, GPUs for deep models; spot or preemptible instances for training and batch jobs with checkpointing.

## Scaling serving
Stateless model servers behind load balancers with autoscaling (on request rate, queue depth or GPU utilization), model warm-up to avoid cold-start latency, and separate scaling of feature services. Multi-model serving shares GPUs across small models.

## Training cost
Use smaller experiments first (subsets, smaller models) and scaling curves to predict returns, early stopping and hyperparameter pruning, mixed precision, and efficient data loading. Track cost per experiment.

## LLM cost specifics
Cost scales with input and output tokens: shorten prompts, use prompt caching for repeated prefixes, choose the smallest model that meets quality, cap output length, batch non-urgent work through batch APIs (typically discounted), and route by difficulty.

## Interview questions
- Your model takes 300 ms per request but the SLO is 50 ms. What are your options?
- When does dynamic batching help, and what does it cost?
- How would you reduce the monthly bill of an LLM feature?
