# LLM Fundamentals: Tokens, context windows and pricing

## Tokens
Models read and write tokens, subword units produced by the model's tokenizer. In English, a token is roughly 4 characters or three-quarters of a word on average; code, numbers, non-English languages and unusual strings often use more tokens per word. Images, PDFs and audio are also converted into tokens and count toward limits and cost.

## Context window
The maximum tokens per request, including system prompt, conversation history, tool definitions, retrieved documents and the generated output. Exceeding it causes errors or truncation, so applications must budget tokens: trim or summarize old turns, retrieve only relevant chunks, and reserve room for the response (max output tokens is a separate limit).

## Pricing
APIs typically charge per million input tokens and per million output tokens, with output tokens costing several times more than input. Reasoning or thinking tokens are billed as output. Discounts exist for cached input (prompt caching) and asynchronous batch processing. Estimate cost per request as input_tokens × input_price + output_tokens × output_price, then multiply by expected traffic, and remember that agents make many calls per user task.

## Latency
Latency ≈ time to first token (grows with input length and model size) + output tokens / generation speed. Long outputs dominate latency, so ask for concise responses when appropriate, and stream tokens to users to improve perceived speed.

## Counting accurately
Use the provider's token counting endpoint or tokenizer instead of character heuristics for limits and billing-critical logic; tokenizers differ between model families.

## Rate limits
Providers limit requests per minute and tokens per minute (input and output separately) per organization and model. Handle 429 errors with backoff, spread load, and request higher limits for production.

## Interview questions
- How would you estimate the monthly cost of a summarization feature?
- Why are output tokens more expensive, and how does that change your design?
- What counts toward the context window?
