# Prompt Engineering and Structured Outputs: Prompt chaining and task decomposition

## Why chain
One giant prompt asking for many things at once (research, analyze, write, format) tends to drop steps or blur quality. Splitting the work into focused calls, each with a clear input and output, improves accuracy, makes each step testable, and lets you use different models per step.

## Common patterns
- **Sequential chain:** extract → analyze → draft → review. Pass structured outputs (JSON or tagged text) between steps.
- **Map-reduce:** process chunks of a long document in parallel (summaries, extractions), then combine the results.
- **Routing:** a classifier step picks which specialized prompt or model handles the request.
- **Generate and verify:** one call produces, another checks against criteria or sources, and the result is revised if needed (self-correction loop with a stop condition).
- **Parallelization:** independent subtasks or several perspectives run concurrently and are merged.

## Designing chains
Define each step's contract (input fields, output schema), validate outputs between steps, keep intermediate results for debugging, and add fallbacks for failures. Cheaper models can handle simple steps (classification, extraction) while a stronger model handles synthesis.

## Trade-offs
Chains increase total latency and token use, and errors in early steps propagate. Measure whether a chain beats a single well-written prompt on your evaluation set; modern models often handle more in one call than older ones did.

## Workflows vs agents
Chains are deterministic workflows: the code decides the order of steps. Agents let the model choose steps dynamically. Prefer workflows when the steps are known; they're cheaper, faster and easier to test.

## Interview questions
- How would you summarize a 500-page report?
- What are the downsides of prompt chaining?
- Workflow vs agent: how do you decide?
