# TypeScript Type System Basics: Structural typing and type erasure

## Shapes, not names
TypeScript checks compatibility by structure: a value is assignable to a type if it has at least the required members with compatible types. Two interfaces with identical shapes are interchangeable even if unrelated. This matches how JavaScript is used (duck typing) but differs from nominal systems like Java or C#.
```ts
interface Point { x: number; y: number }
const p = { x: 1, y: 2, label: "a" };
const q: Point = p; // OK: extra properties are fine for non-fresh objects
```

## Excess property checks
Fresh object literals assigned directly to a typed target are checked for extra properties: `const q: Point = { x: 1, y: 2, label: "a" }` is an error. This catches typos in options objects. Assigning through an intermediate variable bypasses it.

## Type erasure
Types are removed during compilation; the emitted JavaScript has no type information. Consequences: no runtime checks from types alone (data from `fetch` or `JSON.parse` is not validated), you can't `instanceof` an interface, and generics have no runtime existence. Validate external data with schema libraries (zod, valibot, ArkType) that also infer TypeScript types. Node 22.6+ can run `.ts` files by stripping types (enabled by default in Node 23.6+), which only works for erasable syntax.

## Branded (nominal-like) types
When two values share a shape but mustn't be mixed (user IDs vs order IDs), add a brand:
```ts
type UserId = string & { readonly __brand: "UserId" };
const asUserId = (s: string) => s as UserId;
```

## Soundness trade-offs
TypeScript is intentionally not fully sound: `any`, type assertions, array covariance, method parameter bivariance, and unchecked index access (without `noUncheckedIndexedAccess`) can let wrong types through. Knowing these holes is a sign of experience.

## Interview questions
- What is structural typing and how does it differ from nominal typing?
- Why doesn't TypeScript validate API responses?
- How would you prevent mixing up two string ID types?
