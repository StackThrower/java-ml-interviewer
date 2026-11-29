# Node.js Backend Development: API design and request validation

## Validate every input
Treat `req.body`, `req.query`, `req.params` and headers as `unknown`. Validate with a schema at the edge and work with typed objects afterwards:
```ts
const CreateOrder = z.object({ sku: z.string().min(1), quantity: z.number().int().positive().max(100) });
app.post("/orders", async (req, res) => {
  const parsed = CreateOrder.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.issues });
  const order = await orders.create(parsed.data);
  res.status(201).location(`/orders/${order.id}`).json(order);
});
```
Query strings arrive as strings, so coerce numbers and booleans explicitly (`z.coerce.number()`). Limit body sizes (`express.json({ limit: "100kb" })`) to prevent memory abuse.

## REST conventions
Nouns for resources, HTTP methods for actions, plural collections (`/orders/{id}`), proper status codes, `Location` headers for created resources, pagination (cursor-based for large or changing data sets), filtering and sorting via query parameters, and consistent error responses. PUT replaces, PATCH partially updates; GET, PUT and DELETE must be idempotent. Use idempotency keys for POST operations like payments.

## Versioning and evolution
Add fields without breaking clients; never change the meaning of existing ones. Version with URL prefixes (`/v1`) or headers when breaking changes are unavoidable, and deprecate with timelines (`Deprecation` and `Sunset` headers).

## Documentation
Generate OpenAPI from schemas (Fastify schemas, zod-to-openapi, NestJS Swagger) or design API-first and generate types and clients from the spec. Keep examples in the spec.

## Alternatives
GraphQL for flexible client-driven queries (watch for N+1 resolvers and query cost), tRPC for full-stack TypeScript monorepos, gRPC for internal service-to-service calls with strict contracts and streaming.

## Interview questions
- Where and how do you validate requests?
- Cursor vs offset pagination?
- How do you make a payment POST safe to retry?
