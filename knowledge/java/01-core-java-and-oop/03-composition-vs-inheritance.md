# Core Java and OOP: Composition over inheritance and Liskov substitution

## The problem with inheritance
Inheritance exposes a subclass to the parent's implementation details. The classic example: extending `HashSet` and overriding `add` and `addAll` to count insertions double-counts, because `addAll` internally calls `add`. This is the fragile base class problem: a change in the parent's internals can silently break subclasses.

## Composition and delegation
Wrap the object instead and forward calls to it (a decorator or forwarding class). The wrapper depends only on the public interface, so implementation changes in the wrapped class don't break it. Composition also lets behavior be swapped at runtime (the strategy pattern) and keeps class hierarchies shallow.

## When inheritance is fine
Use inheritance for true "is-a" relationships where the subclass honors the parent's contract, inside one package or module you control, or when the parent is explicitly designed and documented for extension (template method pattern). Sealed classes let you allow inheritance only for a known set of subclasses.

## Liskov substitution principle
A subtype must be usable anywhere its parent is expected without surprising callers: it cannot strengthen preconditions, weaken postconditions or break invariants. `Square extends Rectangle` with independent `setWidth`/`setHeight` is the textbook violation. Throwing `UnsupportedOperationException` from an inherited method is a smell of the same kind.

## What a strong answer includes
A concrete example of the fragile base class problem, delegation as the fix, LSP with an example, and the nuance that inheritance is still right for designed-for-extension types.
