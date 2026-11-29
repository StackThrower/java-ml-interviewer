# Core Java and OOP: Pass-by-value, static, final and object lifecycle

## Java is always pass-by-value
Primitives are copied. For objects, the reference is copied: the method can mutate the object the reference points to, but reassigning the parameter does not affect the caller's variable. A classic test: a `swap(a, b)` method that reassigns parameters does nothing to the caller.

## final
A `final` variable can be assigned once; a `final` reference can still point to a mutable object. A `final` method can't be overridden, and a `final` class can't be extended. `final` fields get special Java Memory Model guarantees: after the constructor finishes, other threads see their initialized values without synchronization (if `this` didn't escape). Lambdas and anonymous classes can capture only effectively final local variables.

## static
Static fields and methods belong to the class, not instances. Static methods are not polymorphic: they are hidden, not overridden. Static nested classes don't hold a reference to the outer instance; inner (non-static) classes do, which can cause memory leaks when inner instances outlive the outer object. Static initializers run once when the class is initialized, which is thread-safe and the basis for the holder-class lazy singleton.

## Initialization order
Static fields and static blocks run first (in source order, parent before child), then for each instance: parent constructor, instance field initializers and instance blocks, then the constructor body. Calling an overridable method from a constructor is dangerous, because the subclass's fields aren't initialized yet.

## What a strong answer includes
A precise explanation of reference copying, the difference between a final reference and an immutable object, static nested versus inner classes, and initialization order.
