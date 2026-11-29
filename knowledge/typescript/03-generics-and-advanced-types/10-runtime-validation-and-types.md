# Generics and Advanced Types: Bridging runtime validation and static types

## The gap
Static types describe what you believe; runtime data (HTTP requests, `fetch` responses, environment variables, localStorage, message queues, LLM outputs) may be anything. Casting `await res.json() as User` silences the compiler and moves bugs to production.

## Schema libraries
```ts
import { z } from "zod";
const User = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(["admin", "member"]),
  createdAt: z.coerce.date(),
});
type User = z.infer<typeof User>;
const result = User.safeParse(await res.json());
if (!result.success) throw new ApiError(result.error.issues);
```
One schema yields both the TypeScript type and the validator. Alternatives: valibot (tree-shakable, small bundles), ArkType (TypeScript-like syntax, fast), TypeBox (JSON Schema based, used by Fastify), and io-ts / Effect Schema. Standard Schema is a shared interface many of these implement, so frameworks can accept any of them.

## Where to validate
At trust boundaries: request bodies and query parameters on the server, responses from third-party APIs, configuration on startup (fail fast on missing environment variables), and data read from storage. Inside the application, trust the typed values.

## Type guards vs schemas
Hand-written `isUser` guards are fine for small shapes but drift from the type. Schemas scale better and give detailed error messages.

## Contract sharing
Share schemas between frontend and backend in a monorepo package, generate types from OpenAPI (`openapi-typescript`) or GraphQL schemas, or use tRPC or oRPC for end-to-end type inference.

## Performance considerations
Validation costs CPU on hot paths; compiled validators (TypeBox with Ajv, ArkType) are faster. Validate once at the edge rather than repeatedly.

## Interview questions
- Why is `as User` on a fetch response dangerous?
- Where would you validate data in a Node service?
- How do you keep frontend and backend types in sync?
