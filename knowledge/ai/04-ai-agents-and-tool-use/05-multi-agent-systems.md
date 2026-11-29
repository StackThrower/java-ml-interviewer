# AI Agents and Tool Use: Multi-agent systems

## Why multiple agents
Splitting work across agents can parallelize independent subtasks (research several topics at once), keep each agent's context focused, and let specialized prompts or tools handle different roles. An orchestrator (lead agent) plans, delegates to worker subagents, and synthesizes their condensed results.

## Common topologies
- **Orchestrator-workers:** a lead spawns subagents dynamically for subtasks.
- **Pipeline:** agents hand results along a fixed sequence (researcher → writer → reviewer).
- **Evaluator loops:** a critic agent reviews and requests revisions.
- **Debate or ensemble:** several agents propose answers and a judge selects or merges.

## Costs and risks
Multi-agent systems use many more tokens than single agents (each subagent has its own context and calls), add latency, and introduce coordination failures: duplicated work, conflicting assumptions, lost information in handoffs, and errors that compound. They pay off for broad, parallelizable, high-value tasks (deep research), not for tightly coupled tasks where every step depends on shared context (many coding tasks).

## Design guidelines
- Give subagents clear, self-contained instructions: objective, scope boundaries, output format, and which tools to use.
- Ask for condensed results with sources, not raw dumps.
- Limit the number of subagents and their budgets by task complexity.
- Share state explicitly (files, task boards) rather than assuming agents know what others did.
- Trace the whole tree of calls for debugging and evaluate end-to-end outcomes.

## Single agent first
Start with one well-equipped agent; add more agents only when evaluations show a clear benefit in quality or speed that justifies the cost.

## Interview questions
- When is a multi-agent design worth it?
- What goes wrong in handoffs between agents?
- How would you design a research system that reads 100 sources?
