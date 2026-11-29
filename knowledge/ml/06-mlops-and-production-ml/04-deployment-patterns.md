# MLOps and Production ML: Model deployment patterns

## Batch vs online inference
- **Batch:** score large datasets on a schedule (nightly churn scores, weekly recommendations) and write results to a table. Simple, cheap, easy to validate, but predictions can be stale.
- **Online (real time):** a service returns predictions per request with latency SLOs (fraud checks, search ranking). Needs low-latency feature access, autoscaling and high availability.
- **Streaming:** score events as they arrive from a queue (Kafka), between batch and online.
- **Edge / on-device:** run on phones or IoT devices for latency, privacy or offline use, using compressed or quantized models (Core ML, TensorFlow Lite, ONNX Runtime).

## Serving infrastructure
Wrap the model in an API (FastAPI, BentoML) or use model servers (Triton, TorchServe, KServe, vLLM for LLMs) with dynamic batching, GPU sharing, and multiple model versions. Containerize, set health checks, and autoscale on request rate or GPU utilization. Precompute what you can and cache frequent predictions.

## Safe rollout strategies
- **Shadow deployment:** the new model scores live traffic without affecting decisions; compare outputs and latency.
- **Canary release:** route a small percentage of traffic to the new model, watch metrics, then ramp up.
- **A/B test:** randomized split to measure business impact.
- **Blue-green:** switch all traffic between two environments with instant rollback.
- **Champion/challenger:** keep the current model as the benchmark that a new one must beat.
Always keep a fast rollback path to the previous model version and a non-ML fallback (rules or cached defaults) if the model service fails.

## Latency optimization
Smaller or distilled models, quantization, ONNX or TensorRT compilation, batching, feature caching, and avoiding slow feature lookups on the critical path.

## Interview questions
- When would you choose batch scoring over a real-time API?
- How would you roll out a new fraud model safely?
- What is shadow deployment and what does it catch?
