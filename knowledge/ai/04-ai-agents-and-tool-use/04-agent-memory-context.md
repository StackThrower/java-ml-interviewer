# AI Agents and Tool Use: Memory and context management for agents

## Why context management matters
Every tool call and result adds tokens. Long-running agents hit context limits, slow down, cost more, and lose focus when old irrelevant results crowd the context.

## Short-term (working) memory
The current conversation and tool history. Techniques:
- **Compaction/summarization:** periodically replace older turns with a summary of decisions, findings and open tasks.
- **Context editing:** remove or truncate stale tool results (large file contents, old search results) once used.
- **Concise tool outputs:** design tools to return only what's needed, with pagination and filters.
- **Subagents:** delegate exploration to a subagent with its own context and receive a condensed result.

## Long-term memory
Information persisted across sessions: user preferences, project facts, past decisions, learned procedures. Stored in files, databases or vector stores, and retrieved when relevant. A memory tool lets the agent write and read notes explicitly (for example, a progress file or to-do list), which also helps resume work after a context reset.

## What to remember
Store stable, useful facts (preferences, environment details, conventions), not raw transcripts. Record provenance and timestamps; allow users to view and delete memories; avoid storing sensitive data without consent. Stale or wrong memories mislead the agent, so update or expire them.

## Structured state
For long tasks, keep explicit state outside the model: task lists, progress logs, test results, git commits. The agent re-reads them to know where it stands, which is more reliable than relying on conversation memory.

## Retrieval for agents
Just-in-time retrieval (the agent searches or reads files when needed) keeps context small compared with pre-loading everything, at the cost of extra calls.

## Interview questions
- How would you keep a coding agent effective over a 3-hour task?
- Short-term vs long-term memory in agents?
- What are the risks of persistent memory?
