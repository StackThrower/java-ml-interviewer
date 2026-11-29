# TypeScript Type System Basics: Classes and access modifiers

## Members and modifiers
```ts
class Account {
  readonly id: string;
  private balance = 0;
  protected owner: string;
  static readonly currency = "EUR";
  constructor(id: string, owner: string) { this.id = id; this.owner = owner; }
  deposit(amount: number): void { this.balance += amount; }
}
```
`public` (default), `private` (class only), `protected` (class and subclasses) and `readonly` are compile-time checks only; at runtime the properties are ordinary and accessible. Use ECMAScript `#private` fields for runtime-enforced privacy.

## Parameter properties
`constructor(private readonly repo: UserRepo) {}` declares and assigns a field in one step. It's concise and common in Angular and NestJS, but it isn't erasable syntax (disallowed under `erasableSyntaxOnly`).

## Abstract classes and interfaces
`abstract class Shape { abstract area(): number; describe() { return `Area ${this.area()}`; } }` can hold shared implementation. A class can `implements` several interfaces, which only checks the shape; it doesn't inherit anything.

## Definite assignment
`strictPropertyInitialization` requires fields to be initialized in the constructor. `name!: string` (definite assignment assertion) silences it when a framework initializes the field, which is a sign to double-check.

## override and accessors
`noImplicitOverride` requires `override` on methods that override a base method, catching renamed base methods. Getters and setters (`get total()`) can have different types for get and set since TypeScript 5.1.

## Decorators
TypeScript 5.0 implements standard ECMAScript decorators (stage 3). The older `experimentalDecorators` (used by NestJS, TypeORM and Angular historically) has different semantics, and `emitDecoratorMetadata` works only with the legacy version.

## Classes vs plain objects
Use classes for objects with behavior and invariants, or framework requirements (DI). Use plain objects plus types for data (DTOs, JSON), since they serialize naturally.

## Interview questions
- Is TypeScript's `private` really private?
- What are parameter properties?
- Why enable `noImplicitOverride`?
