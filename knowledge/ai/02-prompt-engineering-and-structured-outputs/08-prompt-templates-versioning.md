# Prompt Engineering and Structured Outputs: Prompt templates, versioning and management

## Templates
Production prompts are templates with variables: user input, retrieved context, user profile, date, and configuration. Keep them in files or a prompt registry rather than scattered string concatenation. Escape or delimit inserted content so user input can't break the template structure.

## Versioning
Treat prompts as code: version control, code review, changelogs, and tags tied to deployments. Record the exact prompt version, model ID and parameters with each logged request so you can reproduce and debug outputs.

## Evaluation gates
Every prompt change runs against an evaluation set before release. Compare scores with the current version on overall metrics and on important slices; review a sample of diffs manually. Roll out gradually (A/B or canary) for high-traffic features.

## Model coupling
Prompts tuned for one model may behave differently on another (format adherence, verbosity, refusal behavior). When upgrading models, re-run evaluations and expect to adjust prompts; keep model-specific variants if needed.

## Prompt management tools
Prompt registries in LLM observability platforms (Langfuse, LangSmith, Braintrust, PromptLayer) store versions, link them to traces and evaluations, and allow non-engineers to iterate, though changes should still pass the same evaluation gates.

## Caching-friendly structure
Order template sections from most static (system rules, tool definitions, examples, reference documents) to most dynamic (conversation and the latest user input). Avoid injecting changing values like timestamps at the top, since that breaks prompt cache prefixes.

## Interview questions
- How do you manage prompts across environments and releases?
- What should be logged to reproduce a bad output?
- Why might the same prompt degrade when you switch models?
