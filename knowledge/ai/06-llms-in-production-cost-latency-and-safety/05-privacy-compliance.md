# LLMs in Production: Cost, Latency and Safety — Privacy, data protection and compliance

## Data flows to map
What user data enters prompts (messages, uploaded files, retrieved documents, CRM records), where it goes (model provider, vector database, logs, observability tools, evaluation datasets), how long it's kept, and who can access it.

## Provider terms
Check whether the provider uses API data for training (enterprise APIs typically don't by default), data retention periods, zero-data-retention options, regional data residency, certifications (SOC 2, ISO 27001), and business associate agreements for health data. Cloud-hosted model offerings can keep data within existing cloud agreements.

## Minimization and redaction
Send only the data needed for the task; mask or pseudonymize personal identifiers (names, emails, account numbers) before sending and re-insert them afterwards when possible; strip secrets and credentials; avoid logging full prompts with sensitive content or redact them.

## Regulations
GDPR (lawful basis, purpose limitation, data subject rights including access and deletion, cross-border transfer rules), CCPA, HIPAA for US health data, sector rules in finance, and the EU AI Act (risk-based obligations: transparency for chatbots and generated content, stricter requirements for high-risk systems such as hiring or credit scoring). Document processing activities and run data protection impact assessments for risky uses.

## Deletion and retention
Support deleting user data across logs, caches, vector indexes (remove chunks and embeddings) and evaluation sets. Fine-tuned models trained on personal data are hard to "unlearn"; prefer retrieval for personal or changing data.

## Security
Encrypt in transit and at rest, enforce access control on prompts and traces, manage API keys in secret stores with rotation, and isolate tenants' data in multi-tenant systems.

## Transparency
Tell users when they interact with AI, what data is used, and how to opt out where required.

## Interview questions
- How would you send customer support tickets to an LLM while protecting personal data?
- What does the EU AI Act require for a customer-facing chatbot?
- How do you handle a deletion request for data that's in a RAG index?
