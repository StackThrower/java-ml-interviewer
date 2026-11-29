# AI Agents and Tool Use: Model Context Protocol (MCP)

## What MCP is
The Model Context Protocol is an open standard for connecting AI applications (hosts and clients such as chat apps, IDEs and agent frameworks) to external capabilities provided by MCP servers. Instead of writing custom integrations per application, a service exposes one MCP server that any compatible client can use.

## Primitives
- **Tools:** functions the model can call (create a ticket, query a database).
- **Resources:** data the application can read and include as context (files, records).
- **Prompts:** reusable prompt templates offered by the server.
Clients can also offer capabilities to servers, such as sampling (letting a server request a model completion) and elicitation (asking the user for input).

## Transports
Local servers commonly run as subprocesses communicating over stdio; remote servers use HTTP-based transports (streamable HTTP), with OAuth-based authorization for user-specific access. Messages are JSON-RPC.

## Benefits
Reusable integrations across many AI clients, a consistent way to discover tools and schemas at runtime, and separation between the AI application and the systems it connects to.

## Security considerations
An MCP server's tool descriptions and outputs flow into the model's context, so a malicious or compromised server can inject instructions ("tool poisoning"). Install servers only from trusted sources, review permissions, scope credentials minimally, require confirmation for sensitive actions, and watch for tools whose descriptions change after approval. Remote servers must validate tokens and enforce per-user authorization.

## Design tips for servers
Expose a focused set of well-described tools rather than mirroring every API endpoint, return concise results with pagination, provide clear errors, and design for the model's workflow (for example, a search tool plus a get-details tool).

## Interview questions
- What problem does MCP solve?
- Tools vs resources in MCP?
- What security risks come with connecting third-party MCP servers?
