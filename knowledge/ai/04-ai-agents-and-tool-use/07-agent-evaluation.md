# AI Agents and Tool Use: Evaluating agents

## Why it's harder
Agents take many steps with branching paths; the same goal can be reached in different ways, and outcomes depend on environment state. Evaluate both what they achieved and how.

## Outcome metrics
Task success rate on realistic tasks with verifiable end states (tests pass, the database contains the right record, the ticket was resolved), measured over several runs because results vary. Benchmarks such as SWE-bench (fixing real GitHub issues), τ-bench (customer-service tasks with tools and policies), and web-browsing benchmarks illustrate this approach.

## Process metrics
Number of steps and tool calls, tokens and cost per task, latency, tool error rates, unnecessary or repeated calls, policy violations (actions without required confirmation), and how often the agent asks for clarification appropriately.

## Building an evaluation harness
Create reproducible environments (sandboxed repos, mock APIs, seeded databases), define tasks with clear success checks, run agents end to end, and record full traces. Use LLM judges for qualities that are hard to check automatically (helpfulness of final responses, adherence to instructions), calibrated against human review.

## Tool-level tests
Test each tool independently, and test whether the model selects the right tool with correct arguments for a set of prompts (tool-selection accuracy).

## Regression and robustness
Run the suite on every change to prompts, tools, models or orchestration. Include adversarial cases (prompt injection in tool results), ambiguous requests, failing tools (timeouts, errors) and long tasks to check recovery.

## Production monitoring
Track success signals (user acceptance, task completion), escalations, aborted runs, cost per task, and sample traces for human review.

## Interview questions
- How would you evaluate a coding agent?
- Why run each evaluation task several times?
- What process metrics matter besides success rate?
