# Node.js Backend Development: Express, Fastify, NestJS and other frameworks

## Express
Minimal and ubiquitous. Middleware functions `(req, res, next)` run in order; routers group routes; error middleware has four arguments. Express 5 (stable since 2024) adds native async error handling and updated path matching. It doesn't include validation, schemas or DI, so you assemble your stack.

## Fastify
Focused on performance and schemas: routes declare JSON Schemas (often via TypeBox or zod type providers) for validation and fast serialization, giving types and docs from one definition. Encapsulated plugins (`fastify.register`) scope decorators and hooks; lifecycle hooks (`onRequest`, `preHandler`, `onSend`) replace generic middleware. Logging with pino is built in.

## NestJS
An opinionated framework inspired by Angular: modules, controllers, providers, dependency injection via decorators, guards (auth), pipes (validation and transformation), interceptors (logging, caching, response mapping), and exception filters. It runs on Express or Fastify adapters. It suits large teams that want a consistent architecture; the cost is more abstraction and decorator magic.

## Hono and edge frameworks
Hono, itty-router and Elysia (Bun) are small, Web-standard (`Request`/`Response`) frameworks that run on Node, Bun, Deno, Cloudflare Workers and other edge runtimes.

## Middleware order matters
Typically: request ID and logging → security headers (helmet) → CORS → body parsing with size limits → rate limiting → authentication → routes → 404 handler → error handler. Authentication before routing ensures protected routes can't be reached accidentally.

## Choosing
Express for familiarity and the ecosystem, Fastify for performance and schema-first APIs, NestJS for large structured codebases, Hono for portability across runtimes and edge deployments.

## Interview questions
- How does Express middleware work and how is error middleware different?
- What does Fastify gain from route schemas?
- What do guards, pipes and interceptors do in NestJS?
