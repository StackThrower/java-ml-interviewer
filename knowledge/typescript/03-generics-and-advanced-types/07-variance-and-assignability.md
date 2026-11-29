# Generics and Advanced Types: Variance and assignability

## What variance means
Given `Dog extends Animal`, variance describes how a generic type relates: is `Box<Dog>` assignable to `Box<Animal>`?
- **Covariant** (same direction): read-only producers, such as `ReadonlyArray<Dog>` → `ReadonlyArray<Animal>`, and function return types.
- **Contravariant** (opposite direction): consumers, such as function parameters: a `(a: Animal) => void` can be used where `(d: Dog) => void` is expected, not the reverse.
- **Invariant**: both reading and writing, so neither direction is safe in theory.
- **Bivariant**: either direction; unsound, but used by TypeScript for method parameters.

## TypeScript's pragmatism
Arrays are treated covariantly even though they're mutable: `const dogs: Dog[] = []; const animals: Animal[] = dogs; animals.push(cat);` compiles but puts a cat among dogs. Method-shorthand parameters are bivariant (to keep DOM and library types usable), while function-typed properties are contravariant under `strictFunctionTypes`. Prefer `readonly` arrays in parameters to make covariance safe.

## Variance annotations (TS 4.7)
`interface Producer<out T> { get(): T }`, `interface Consumer<in T> { put(v: T): void }`, `interface Cell<in out T>`. They document intent, make checks faster for complex types, and catch accidental variance changes.

## Assignability rules worth knowing
- Optional properties accept missing values; with `exactOptionalPropertyTypes`, explicitly `undefined` values are rejected.
- Functions with fewer parameters are assignable to types expecting more.
- `never` is assignable to everything; everything is assignable to `unknown`.
- `any` is assignable both ways, which is why it's dangerous.
- Literal types are assignable to their base types, not the reverse.

## Interview questions
- Why are function parameters contravariant?
- Is `Dog[]` assignable to `Animal[]` and is that safe?
- What do `in` and `out` annotations do?
