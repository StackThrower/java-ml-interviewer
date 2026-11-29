# AI Agents and Tool Use: Safety, permissions and guardrails for agents

## Threats
Agents act, so mistakes and attacks have real consequences: deleting data, sending wrong emails, leaking confidential information, spending money, or running harmful code. Main risk sources are model errors, ambiguous instructions, and prompt injection from content the agent reads (web pages, emails, documents, tool results).

## Least privilege
Give each agent only the tools and scopes its task needs: read-only by default, write access only where required, scoped credentials per user or task, and short-lived tokens. Don't expose generic "run any SQL" or "execute shell" tools without sandboxing and allowlists.

## Human in the loop
Require confirmation for irreversible or external actions (payments, deletions, sending messages, publishing, merging code, changing permissions). Present a clear summary of the intended action. For lower-risk actions, allow automatic execution with logs and undo.

## Sandboxing
Run code execution in isolated containers or VMs with resource limits, no access to secrets, restricted file systems and network egress allowlists. Treat generated code as untrusted.

## Injection-aware design
Mark external content as untrusted data, avoid giving agents both access to private data and an unrestricted channel to send data out, sanitize links and images in outputs, and monitor for unusual tool sequences (reading secrets, then making outbound requests).

## Validation and limits
Validate tool arguments in code, cap iterations, tokens, spending and time, rate-limit actions, and stop on repeated errors.

## Auditability
Log every tool call with inputs, outputs, user and timestamps; make actions attributable and reversible where possible. Review traces regularly and red-team with adversarial scenarios.

## Interview questions
- Which actions would you require human approval for in an email agent?
- How do you sandbox a code-executing agent?
- What is the "lethal trifecta" of private data, untrusted content and external communication, and how do you break it?
