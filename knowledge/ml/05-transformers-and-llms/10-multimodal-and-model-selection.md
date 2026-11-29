# Transformers and LLMs: Multimodal models and choosing a model

## Multimodal models
Vision-language models encode images with a vision encoder (often a ViT, sometimes CLIP-pretrained) and project image features into the language model's token space, so the LLM reasons over text and images together (document understanding, charts, screenshots, OCR-free extraction). Audio models handle speech recognition and spoken conversation; some models are natively multimodal end to end. Image generation typically uses diffusion or autoregressive image tokens.

## Open-weight vs proprietary models
Proprietary APIs (such as Claude, GPT and Gemini model families) offer top capability, managed scaling and safety features, with data leaving your infrastructure under the provider's terms. Open-weight models (Llama, Mistral, Qwen, DeepSeek, Gemma) can be self-hosted, fine-tuned freely and run offline, but require serving expertise and GPUs. Check licenses for commercial use.

## Selection criteria
- Task quality on your own evaluation set, not just public benchmarks.
- Latency (time to first token, tokens per second) and cost per request.
- Context window size and long-context quality.
- Tool use and structured output reliability for agents.
- Multimodal needs, languages supported, and fine-tuning options.
- Data privacy, residency, and compliance requirements.
- Rate limits, availability and vendor lock-in (abstract the provider behind an interface).

## Size trade-offs
Large models handle complex reasoning and ambiguous instructions; small models are cheaper and faster for classification, extraction, routing and high-volume simple tasks. A common pattern routes requests: a small model handles most traffic and escalates hard cases to a larger model, or a large model's outputs are distilled into a fine-tuned small model.

## Keeping up
Model capabilities change quickly; keep the evaluation suite and a model abstraction layer so you can swap models when better or cheaper ones appear.

## Interview questions
- How do vision-language models connect images to text?
- How would you choose between a hosted API and self-hosting an open model?
- When is a small model the better choice?
