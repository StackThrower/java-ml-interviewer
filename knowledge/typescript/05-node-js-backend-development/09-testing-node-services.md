# Node.js Backend Development: Testing Node.js services

## Test runners
Vitest (fast, ESM and TypeScript out of the box, Jest-compatible API), Jest (mature, widely used; ESM support still needs configuration), and Node's built-in `node:test` with `node --test` (no dependencies, good for libraries).

## Unit tests
Test business logic as plain functions or classes with injected dependencies. Design for testability: pass repositories and clients as parameters (manual DI or a container), so tests use fakes rather than module mocking.

## HTTP-level tests
Supertest drives Express or Koa apps without opening a port: `await request(app).post("/orders").send(body).expect(201)`. Fastify has `app.inject()`. NestJS provides `Test.createTestingModule` with provider overrides. Test status codes, validation errors, auth rules and response shapes.

## Integration tests
Use real dependencies in Docker via Testcontainers (PostgreSQL, Redis, Kafka) or docker-compose in CI. Run migrations once, then isolate tests by truncating tables, wrapping each test in a transaction that's rolled back, or using unique IDs per test. Mock only third-party HTTP APIs with MSW or nock, and assert that the expected requests were made.

## Contract and end-to-end tests
Pact or schema validation against OpenAPI keeps services compatible. A few end-to-end tests cover critical flows against a deployed environment.

## Test quality
Deterministic data (factories with fishery or @faker-js with a fixed seed), fake timers for time-dependent logic, no shared mutable state between tests, and coverage with V8 coverage (`vitest --coverage`). Run tests in parallel but keep database isolation in mind.

## CI pipeline
Install with `npm ci` from the lock file, then lint (ESLint with typescript-eslint), type-check (`tsc --noEmit`), run unit and integration tests, build, and scan dependencies. Cache dependencies between runs.

## Interview questions
- How do you test an Express endpoint without starting a server?
- How do you isolate database state between tests?
- When do you mock and when do you use real dependencies?
