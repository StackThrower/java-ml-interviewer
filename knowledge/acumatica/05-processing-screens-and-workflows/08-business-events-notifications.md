# Processing Screens and Workflows: Business events, notifications and email automation

## Business events
Business events monitor data and trigger subscribers without code:
- **Record-change events:** triggered when records returned by a generic inquiry are inserted, updated or deleted (for example, a sales order's status becomes Back Order).
- **Schedule-based events:** evaluated on a schedule against a generic inquiry (for example, every morning, invoices overdue by 30 days).
Subscribers include email notification templates, mobile push notifications, SMS (if configured), and import scenarios that perform actions, such as creating a follow-up task or changing a record.

## Email notification templates
Templates define recipients, subject and body with placeholders for document fields, attachments (reports such as an invoice PDF), and the sending account. They're used by business events, mailing settings on documents (sending invoices to customers), and actions like Email Sales Order.

## When to use business events vs code
Business events suit administrator-configurable alerts and simple automations that may change frequently. Code (workflow events, event handlers, processing) suits complex logic, guaranteed transactional behavior, or performance-sensitive scenarios. Business events depend on generic inquiries, so well-designed GIs are key.

## Reliability considerations
Notifications are sent asynchronously through email processing; failures are visible in the email activity list. Avoid noisy events (too many notifications); test conditions carefully on realistic data.

## Push notifications to external systems
Separate from business events, push notifications send data changes from generic inquiries or built-in definitions to external destinations (webhooks, message queues, SignalR hubs) for integrations.

## Interview questions
- How would you notify a sales manager when a large order goes on credit hold, without code?
- Business events vs push notifications: what's the difference?
- When would you implement a notification in code instead?
