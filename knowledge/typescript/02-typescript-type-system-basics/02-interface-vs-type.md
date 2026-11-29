# TypeScript Type System Basics: interface vs type alias

## What both can do
Both describe object shapes, function signatures, optional (`?`) and `readonly` properties, index signatures, and generics. Classes can `implements` either (as long as the type is an object shape).

## Only interfaces
- **Declaration merging:** two `interface Window { ... }` declarations merge, which is how you augment library types (`declare module "express" { interface Request { user?: User } }`) and globals.
- `extends` for inheritance, with clear error messages for incompatible members, and better caching in the compiler for large hierarchies.

## Only type aliases
- Unions (`type Result = Success | Failure`), intersections, tuples (`[string, number]`), primitives aliases (`type Id = string`).
- Mapped types (`{ [K in keyof T]: ... }`), conditional types, template literal types.
- Aliases for function types and computed types (`ReturnType<typeof fn>`).

## extends vs intersection
`interface B extends A { x: string }` reports a conflict if `A.x` is a number. `type B = A & { x: string }` silently produces `x: never` for conflicting members, which is harder to debug.

## A practical rule
Use interfaces for public, extensible object contracts (and when you need merging), and type aliases for unions, tuples and computed types. Consistency within a codebase matters more than the choice; many teams use `type` everywhere except for augmentation.

## Function types
```ts
type Handler = (req: Request) => Promise<Response>;
interface Handler2 { (req: Request): Promise<Response>; displayName?: string } // call signature plus props
```

## Interview questions
- When must you use an interface?
- What is declaration merging used for?
- What happens with conflicting properties in an intersection?
