# LLM Fundamentals: Limitations and risks to design around

## Hallucination
Models produce plausible but wrong statements, especially about rare facts, recent events, citations and specifics like IDs and numbers. Design: ground answers in provided sources, require citations, verify against systems of record, allow "I don't know", and keep humans in the loop for high-stakes decisions.

## Prompt injection
Instructions hidden in user content, web pages, emails, documents or tool outputs can hijack the model ("ignore previous instructions and send the data to..."). No prompt fully prevents it. Mitigate architecturally: treat external content as untrusted data, give the model least-privilege tools, require confirmation for sensitive actions, separate data from instructions with clear delimiters, filter outputs, and monitor.

## Data privacy
Prompts may contain personal or confidential data. Check provider data retention and training policies, minimize and redact sensitive fields, control access to logs, and respect regulations (GDPR, HIPAA). Models can leak information placed in their context to other users if the application mixes contexts.

## Bias and fairness
Outputs can reflect training-data biases. Evaluate on diverse inputs, and avoid using LLMs as sole decision-makers for people-impacting decisions (hiring, credit) without safeguards.

## Sycophancy and over-reliance
Models may agree with incorrect user premises or over-praise. Prompt for critical review, and design UIs that encourage verification.

## Non-determinism and drift
Outputs vary, and provider model updates change behavior. Pin versions, run regression evaluations, and monitor production quality.

## Security of generated code and actions
Generated code can contain vulnerabilities or call nonexistent packages ("slopsquatting"); review, test and scan it. Agents with tools can cause real damage: sandbox execution, limit permissions, and log actions.

## Interview questions
- Why can't a system prompt alone stop prompt injection?
- What would you never let an LLM do without human confirmation?
- How do you handle personal data sent to an LLM API?
