# AI Agents and Tool Use: Agent loops and architecture

## What makes an agent
An agent is an LLM that runs in a loop, choosing actions (tool calls) based on observations until the goal is reached or a limit hits. The model directs its own process, unlike a workflow where code fixes the sequence of steps.

## Core components
- **Model** with tool-use ability and good instruction following.
- **Tools** for reading (search, databases, files, APIs) and acting (write, send, execute code).
- **Instructions:** goal, constraints, available tools, when to stop, when to ask the user.
- **Memory/context management:** conversation and tool history, summaries, external memory.
- **Control loop:** call model → execute tools → append results → repeat, with limits on iterations, tokens, time and cost.
- **Guardrails:** permission checks, confirmations, sandboxing, output validation.
- **Observability:** traces of every step.

## Patterns
- **ReAct:** interleave reasoning and acting; modern tool-calling models do this natively.
- **Plan and execute:** draft a plan, then execute steps, re-planning when results differ.
- **Reflection:** critique and revise outputs against criteria or test results.
- **Orchestrator-workers:** a lead agent delegates subtasks to subagents with separate contexts, then synthesizes (useful for broad research).
- **Evaluator-optimizer:** one model generates, another evaluates, looping until criteria are met.

## When to use agents
Open-ended tasks with unpredictable steps: coding across a repository, research, troubleshooting, data analysis. For predictable tasks, workflows are cheaper, faster and more reliable. Agents trade cost and latency for flexibility; errors can compound over many steps.

## Stopping conditions
Goal achieved (verified, such as tests passing), max iterations, budget exhausted, needing user input, or repeated failures. Without them, agents loop forever or waste money.

## Interview questions
- What's the difference between an agent and a workflow?
- What components does a production agent need?
- How do you stop an agent from looping forever?
