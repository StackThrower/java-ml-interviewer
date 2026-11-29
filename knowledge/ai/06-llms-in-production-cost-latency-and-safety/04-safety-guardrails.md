# LLMs in Production: Cost, Latency and Safety — Content safety and guardrails

## Layers of protection
1. **Model-level safety:** provider models are trained to refuse harmful requests; choose models and settings appropriate for your audience.
2. **System prompt policies:** define allowed scope, tone, prohibited topics and how to decline.
3. **Input screening:** classify user input for abuse, jailbreak attempts, prompt injection, self-harm signals or off-topic requests; block, route, or respond with safe templates.
4. **Output screening:** check responses for harmful content, PII, policy violations, or unsupported claims before showing or acting on them.
5. **Application controls:** authentication, rate limiting, abuse monitoring, user reporting, and human review queues.

## Tools
Moderation APIs and classifiers, open safety models (such as Llama Guard-style classifiers), PII detectors (for example, Presidio), custom classifiers built with a fast LLM, and guardrail frameworks (NeMo Guardrails, Guardrails AI) that validate structure and policy.

## Domain-specific risks
Medical, legal and financial advice need disclaimers, grounding in approved sources, and escalation to professionals. Children's products need stricter filtering. Brand risk: off-brand statements, competitor discussions, or commitments the company can't honor (refund promises); restrict with policies and approved knowledge.

## Balancing helpfulness
Over-filtering frustrates users and blocks legitimate requests. Measure false positive rates, tune thresholds, and provide helpful refusals with alternatives.

## Latency and cost of guardrails
Classifier calls add latency; run input checks in parallel with generation where possible (cancel if flagged), use small fast models, and apply heavier checks only to risky categories.

## Incident response
Log flagged events, define severity levels, have a process to patch prompts or filters quickly, and add incidents to the red-team regression set.

## Interview questions
- What guardrails would you put around a public-facing chatbot?
- How do you run safety checks without doubling latency?
- How do you avoid over-refusal?
