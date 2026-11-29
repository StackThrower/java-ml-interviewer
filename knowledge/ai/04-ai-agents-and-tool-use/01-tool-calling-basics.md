# AI Agents and Tool Use: How tool (function) calling works

## The loop
1. The application sends the model a list of tools, each with a name, description and JSON Schema for its input.
2. The model decides whether to answer directly or request a tool call, returning structured arguments (stop reason indicating tool use).
3. The application executes the tool (the model never runs code itself), then sends back the result as a tool-result message linked to the call ID.
4. The model continues: it may call more tools or produce the final answer.
Parallel tool calls let the model request several independent tools in one turn; execute them concurrently and return all results.

## Writing good tool definitions
Descriptions are prompts: explain what the tool does, when to use it and when not to, what each parameter means (formats, units, examples), and what it returns. Use enums and required fields to constrain inputs. Clear, distinct names and descriptions matter more as the number of tools grows. Return concise, informative results (not huge raw dumps), and include helpful error messages the model can act on ("customer_id not found; search by email instead").

## Tool choice
APIs typically let you leave the choice to the model, force any tool use, force a specific tool (useful for structured extraction), or disable tools.

## Validation and safety
Validate arguments server-side against the schema and business rules; the model can produce wrong or malicious arguments, especially under prompt injection. Enforce authorization in the tool implementation using the real user's identity, never trusting identifiers chosen by the model. Require user confirmation for destructive or external actions.

## Server-side and built-in tools
Some providers run tools themselves (web search, code execution, web fetch); results come back in the response. Protocols like MCP standardize how applications expose tools to models.

## Interview questions
- Who executes the function in function calling?
- What makes a good tool description?
- How do you prevent a model from calling a tool with another user's ID?
