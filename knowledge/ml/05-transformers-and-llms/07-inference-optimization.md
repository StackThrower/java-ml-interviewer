# Transformers and LLMs: Inference optimization and serving

## Two phases
**Prefill** processes the whole prompt in parallel (compute-bound) and determines time to first token. **Decode** generates one token at a time, reading all weights and the KV cache each step (memory-bandwidth-bound), determining tokens per second.

## KV cache
Keys and values for past tokens are cached so each new token only computes its own attention. The cache grows with sequence length × layers × heads × batch, often dominating GPU memory. Multi-query and grouped-query attention (shared K/V heads), multi-head latent attention, sliding-window layers and cache quantization shrink it. PagedAttention (vLLM) manages the cache in blocks like virtual memory, reducing fragmentation and allowing more concurrent requests.

## Batching
Continuous (in-flight) batching adds and removes requests at every decoding step instead of waiting for a whole batch to finish, greatly improving GPU utilization and throughput. Prefix caching reuses KV for shared prompt prefixes (system prompts, documents), cutting cost and latency.

## Quantization
Store weights in INT8, INT4 or FP8 instead of 16-bit: GPTQ and AWQ (weight-only post-training quantization), GGUF formats for CPU and local inference (llama.cpp), and FP8 on modern GPUs. Memory and bandwidth drop with small quality loss, though aggressive 4-bit quantization can hurt reasoning-heavy tasks; evaluate on your own tasks.

## Other techniques
Speculative decoding, FlashAttention kernels, tensor parallelism across GPUs for large models, distillation into smaller models, and model routing (send easy requests to small models).

## Serving stacks
vLLM, SGLang, TensorRT-LLM, Hugging Face TGI, llama.cpp and Ollama for local use, or managed APIs. Key metrics: time to first token, inter-token latency, throughput (tokens per second per GPU), cost per million tokens, and tail latency under load.

## Interview questions
- Why is LLM decoding memory-bandwidth-bound?
- What is continuous batching?
- How does the KV cache grow and how can you reduce it?
- What are the trade-offs of 4-bit quantization?
