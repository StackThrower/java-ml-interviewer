# LLM Fundamentals: Chat APIs, roles and conversation state

## Message structure
Chat APIs take a list of messages with roles: a system prompt (instructions, persona, rules, context that applies to the whole conversation), alternating user and assistant turns, and tool-use / tool-result blocks for agents. Content can include text, images and documents. The API returns the next assistant message plus metadata (usage tokens, stop reason).

## System prompts
Put durable instructions there: role, task, constraints, output format, tone, and safety rules. Keep stable content at the start so prompt caching can reuse it. The system prompt guides behavior strongly but isn't a security boundary against a determined user or injected content.

## Conversation state
APIs are stateless: the client resends the full history every call. For long conversations, manage history by truncating old turns, summarizing them, or storing facts in external memory and retrieving them. Keep assistant messages as they were generated (including tool calls) to keep the model consistent.

## Prefilling and stop sequences
Some APIs let you start the assistant's response yourself (prefill), steering format; stop sequences end generation at specific strings. Structured output features are more reliable for strict formats.

## Stop reasons
Check why generation ended: natural end of turn, max tokens reached (output was truncated, so continue or raise the limit), stop sequence, tool use requested (execute the tool and send back results), or a refusal. Handling these correctly is essential in production loops.

## Streaming
Server-sent events deliver tokens as they're produced, so the UI shows text immediately. Handle partial JSON carefully when streaming structured outputs, and handle mid-stream errors.

## SDKs
Official SDKs handle authentication, retries with backoff, timeouts, streaming helpers and typed responses; prefer them over raw HTTP for production code.

## Interview questions
- What belongs in the system prompt versus the user message?
- How do you handle a response cut off by max tokens?
- How would you manage a conversation that exceeds the context window?
