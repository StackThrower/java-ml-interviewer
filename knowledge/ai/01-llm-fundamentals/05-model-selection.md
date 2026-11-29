# LLM Fundamentals: Choosing a model for a task

## Model tiers
Providers offer families with different size, speed and price: large frontier models for complex reasoning, coding and agentic tasks; mid-size models balancing quality and cost for most production workloads; and small fast models for classification, extraction, routing, autocomplete and high-volume tasks. Within the Claude family, for example, Opus models target the hardest work, Sonnet models balance capability and speed, and Haiku models are fastest and cheapest.

## How to choose
1. Define the task and success criteria, and build a small evaluation set (50–200 realistic examples).
2. Start with a capable model to establish the quality ceiling.
3. Try cheaper, faster models and measure the quality drop.
4. Pick the cheapest model that meets the bar, considering latency SLOs and volume.
5. Re-evaluate when new models are released.

## Other criteria
Context window size and long-context reliability, tool use and structured output support, multimodal input (images, PDFs), languages, reasoning or extended thinking options, data retention and residency terms, deployment options (direct API or cloud marketplaces such as Bedrock and Vertex AI), rate limits, and availability.

## Routing and cascades
Send easy requests to a small model and hard ones to a large model, using a classifier, heuristics (length, task type) or the small model's own confidence. Alternatively, use a large model to plan and small models to execute subtasks. This often cuts cost substantially while keeping quality.

## Open-weight models
Self-hosting open models suits strict data control, offline use or heavy fine-tuning, but requires GPU capacity, serving expertise and safety work; total cost often exceeds API usage at moderate volumes.

## Interview questions
- How would you decide between a large and small model for ticket classification?
- What is model routing?
- What do you re-check before switching to a newer model version?
