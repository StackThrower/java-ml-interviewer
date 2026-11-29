# LLMs in Production: Cost, Latency and Safety — Self-hosting models vs managed APIs

## Managed APIs
Access to the most capable models, no infrastructure to manage, elastic scaling, built-in features (prompt caching, batch processing, tool use, safety systems), and fast access to new models. Trade-offs: per-token costs at high volume, data leaving your environment (mitigated by enterprise terms, zero retention, or cloud-hosted offerings within your cloud account), rate limits, and dependency on provider changes.

## Self-hosting open-weight models
Run models (Llama, Mistral, Qwen, DeepSeek, Gemma families) on your own GPUs or in a private cloud with serving engines such as vLLM, SGLang or TensorRT-LLM. Benefits: full data control, offline or air-gapped operation, fine-tuning freedom, predictable costs at steady high utilization, and no external rate limits. Costs: GPU procurement or rental, MLOps expertise (serving, scaling, monitoring, upgrades), building your own safety layers, and usually lower capability than frontier models.

## Cost comparison
Self-hosting is cheaper only with high, steady utilization. Compute total cost of ownership: GPU hours (including idle capacity for peaks), engineering time, and redundancy for availability. Throughput per GPU depends heavily on batching, quantization, context lengths and the serving engine.

## Hybrid approaches
Use APIs for complex or low-volume tasks and self-hosted small models for high-volume, simple or privacy-critical tasks (classification, embedding, PII redaction); run embedding and reranking models locally while calling APIs for generation; or use cloud marketplaces to get hosted proprietary models inside your cloud boundary.

## Sizing self-hosted deployments
Memory needed ≈ parameters × bytes per parameter (16-bit: 2 bytes; 4-bit: about 0.5 bytes) plus KV cache for concurrent requests and context lengths. Multi-GPU tensor parallelism is required for large models.

## Interview questions
- When does self-hosting an LLM make financial sense?
- What do you lose by moving from an API to a self-hosted open model?
- How much GPU memory does a 70B model need in 4-bit, roughly? (About 35–40 GB for weights, plus KV cache.)
