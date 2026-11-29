# TypeScript Type System Basics: Narrowing and control-flow analysis

## Built-in narrowing
The compiler tracks types through control flow:
- `typeof x === "string"` for primitives (note `typeof null === "object"`).
- `x instanceof Date` for classes.
- `"swim" in animal` for property presence.
- Equality: `x === null`, `x !== undefined`, comparing to literals.
- Truthiness: `if (user)`, but beware it also removes `0` and `""`.
- `Array.isArray(x)`.
- Assignments and early returns (`if (!user) return;` narrows the rest of the function).

## Discriminated unions
```ts
type Result<T> = { ok: true; value: T } | { ok: false; error: string };
function show(r: Result<number>) {
  if (r.ok) console.log(r.value); else console.error(r.error);
}
```
A shared literal property (the discriminant) lets `if` and `switch` narrow to one variant. This is the idiomatic way to model states (`idle | loading | success | error`), events and API responses.

## User-defined type guards
```ts
function isUser(x: unknown): x is User {
  return typeof x === "object" && x !== null && "id" in x && typeof (x as any).id === "string";
}
```
The compiler trusts the guard, so a wrong implementation creates unsound types. Since TypeScript 5.5, the compiler infers type predicates for simple functions like `arr.filter(x => x !== undefined)`, which now narrows the resulting array type.

## Assertion functions
`function assertIsDefined<T>(v: T): asserts v is NonNullable<T> { if (v == null) throw new Error(); }` narrows after the call returns, useful for invariants.

## Narrowing limits
Narrowing doesn't persist into callbacks for mutable variables (`let`), because they could be reassigned before the callback runs; copy to a `const`. Property narrowing (`obj.prop`) can be reset by intervening function calls in some cases.

## Interview questions
- What is a discriminated union and why is it useful?
- How does a `x is T` guard differ from a boolean function?
- Why might narrowing be lost inside a callback?
