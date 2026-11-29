# Node.js Backend Development: Queues, background jobs and real-time communication

## Why background jobs
Requests should be fast. Slow or unreliable work (emails, PDFs, image processing, third-party sync, LLM calls, webhooks) belongs in a queue processed by workers, with the API returning 202 Accepted plus a job ID.

## Tools
- **BullMQ** (Redis): delayed and repeatable jobs, retries with backoff, priorities, rate limiting, concurrency per worker, and flows (parent/child jobs).
- **Cloud queues:** SQS, Google Pub/Sub, Azure Service Bus.
- **Brokers:** RabbitMQ (routing, acknowledgments), Kafka (high-throughput event streams, replay, consumer groups, ordering per partition), NATS.
- **Durable workflows:** Temporal or Inngest for long-running multi-step processes with state and retries.

## Reliability rules
- Delivery is usually at-least-once, so handlers must be idempotent (dedupe by message ID or use upserts).
- Acknowledge after successful processing, not on receipt.
- Retry with exponential backoff; send poison messages to a dead-letter queue and alert.
- Avoid dual writes ("save to DB, then publish"); the outbox pattern writes events to a table in the same transaction and a relay publishes them.
- Set timeouts and handle graceful shutdown so in-flight jobs finish or get re-queued.

## Real-time updates
- **WebSockets** (`ws`, Socket.IO) for bidirectional, low-latency communication: chat, collaboration, live dashboards. Scaling across instances requires a pub/sub backplane (Redis adapter) and sticky sessions or a dedicated gateway.
- **Server-sent events** for one-way server-to-client streams over HTTP, which is simpler, works with HTTP/2, and auto-reconnects; well suited to notifications and LLM token streaming.
- **Webhooks** for server-to-server notifications: sign payloads (HMAC), retry with backoff, and let receivers verify signatures and dedupe.

## Interview questions
- How do you guarantee an event is published when the database transaction commits?
- How do you scale WebSockets across multiple Node instances?
- SSE vs WebSockets?
