# AI Agents and Tool Use: Agent frameworks and build choices

## Options
- **Direct API usage:** write the tool loop yourself with the provider SDK. Maximum control and transparency, minimal dependencies; often enough for one agent with a handful of tools. Some SDKs include tool-runner helpers that handle the loop.
- **Agent SDKs from model providers** (such as the Claude Agent SDK and similar SDKs from other vendors): built-in agent loops, tool execution, context management, subagents, permissions and MCP support.
- **Orchestration frameworks:** LangGraph (graph-based state machines with checkpoints and human-in-the-loop), LlamaIndex (data and RAG focused), CrewAI and AutoGen (multi-agent role patterns), Semantic Kernel (enterprise .NET and Java), and Pydantic AI (typed Python agents).
- **Managed agent platforms** from cloud and model providers, which host the loop and sandboxed environments.

## Choosing
Consider how much control and debuggability you need, the state and persistence model (long-running tasks, resumability), multi-agent support, observability integrations, language ecosystem, lock-in, and how quickly the framework tracks new model features (tool types, caching, thinking). Heavy abstractions can hide prompts and make debugging harder; understand what the framework sends to the model.

## Workflows first
Many "agents" are better built as explicit workflows with LLM steps: routing, chains, parallel calls, and evaluator loops. Add autonomy only where the path genuinely can't be predetermined.

## Production readiness checklist
Tool authorization and input validation, confirmations for risky actions, budgets and limits, tracing and cost tracking, evaluation suite in CI, fallback behavior, prompt and model versioning, and data privacy controls.

## Interview questions
- Would you use a framework or the raw API for your first agent? Why?
- What does LangGraph add over a simple loop?
- What would you check before putting an agent in front of customers?
