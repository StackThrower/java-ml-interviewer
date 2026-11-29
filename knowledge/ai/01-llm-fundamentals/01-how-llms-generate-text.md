# LLM Fundamentals: How LLMs generate text

## Next-token prediction
An LLM is a transformer trained to predict the next token given previous tokens. At inference it repeats a loop: encode the prompt, compute a probability distribution over the vocabulary, pick a token (by sampling or greedily), append it, and continue until a stop condition (end-of-turn token, stop sequence or max tokens). Every answer, including "reasoning", is produced this way, one token at a time.

## What the model "knows"
Knowledge is stored implicitly in the weights from pretraining, frozen at a training cutoff. Anything after the cutoff, private company data, or exact records must be supplied in the prompt (context, retrieval, tools). The model has no memory between requests: conversation history must be resent each call (stateless APIs), which is why long chats cost more over time.

## Base, instruct and reasoning models
Base models only continue text. Instruct or chat models are post-trained to follow instructions, use a chat format (system, user, assistant turns), refuse harmful requests and call tools. Reasoning models are further trained to produce extended thinking before the final answer, improving math, code and multi-step tasks at the cost of more tokens and latency; many APIs let you control the thinking budget or effort.

## Probabilistic outputs
Outputs vary between runs unless sampling is constrained, and even then aren't guaranteed bit-identical. Applications must tolerate variation: validate outputs, use structured outputs for machine-readable responses, and evaluate on many samples rather than one.

## Capabilities and failure modes
Strong at language understanding, summarization, extraction, classification, translation, code generation and flexible reasoning over provided context. Weak or unreliable at exact arithmetic over long numbers, counting characters, recalling precise rare facts, knowing what it doesn't know (hallucination), and resisting adversarial instructions hidden in inputs (prompt injection).

## Interview questions
- Why doesn't an LLM remember previous API calls?
- What's the difference between a base model and an instruct model?
- Why do outputs differ between identical requests?
