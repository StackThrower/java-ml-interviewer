# Prompt Engineering and Structured Outputs: Getting reliable JSON and structured outputs

## Levels of reliability
1. **Prompt-only:** "Respond with JSON in this format..." works most of the time but can produce invalid JSON, extra prose, or missing fields.
2. **Prefill or delimiters:** starting the response with `{` or asking for output in tags improves consistency.
3. **Tool or function calling:** define a tool whose input schema is the desired output and have the model "call" it; arguments come back as structured data.
4. **Native structured outputs (constrained decoding):** the API enforces a JSON schema during generation, so the response always parses and matches the schema (required fields, enums, types).

## Schema design
Keep schemas simple and flat where possible, use enums for categories, make optional fields nullable explicitly, describe each field in its `description`, and add a field for uncertainty or "not found" rather than forcing guesses. Field order matters: properties are generated in order, so put reasoning or evidence fields before the final decision when you want the model to justify first.

## Validation still matters
A schema guarantees shape, not truth. Validate semantics in code (dates in range, totals add up, IDs exist), and retry or escalate on failure. Libraries like Pydantic or zod define the schema once for both the API request and validation, and SDKs can parse responses into typed objects.

## Common pitfalls
Truncated output when max tokens is too low (check the stop reason), overly complex nested schemas that hurt quality, unsupported schema features in a provider's constrained mode, and streaming partial JSON that must be parsed incrementally.

## When not to use JSON
For long-form writing, ask for prose; forcing content into JSON strings with escapes can degrade quality.

## Interview questions
- How would you guarantee a model always returns valid JSON?
- Why put a "reasoning" field before the "answer" field?
- Does schema-constrained output guarantee correct data?
