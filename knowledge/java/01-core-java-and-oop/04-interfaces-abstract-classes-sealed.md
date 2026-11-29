# Core Java and OOP: Interfaces, abstract classes and sealed types

## Interfaces today
Since Java 8 interfaces can have `default` and `static` methods; since Java 9, `private` methods for sharing code between defaults. They still cannot hold instance state (only constants). A class can implement many interfaces, which gives multiple inheritance of type and behavior but not of state.

## Abstract classes
An abstract class can have constructors, instance fields, protected members and non-public abstract methods. Choose it when subclasses share state or need a template method that controls the algorithm and calls abstract hooks. A class can extend only one class.

## The diamond problem with defaults
If a class inherits the same default method from two interfaces, it must override it and can call a specific one with `InterfaceA.super.method()`. Class methods always win over interface defaults, and a more specific interface wins over a less specific one.

## Sealed classes and interfaces (Java 17)
`sealed interface Shape permits Circle, Square` restricts which types may implement it. Permitted subclasses must be `final`, `sealed` or `non-sealed`. This models closed hierarchies (algebraic data types) and lets `switch` pattern matching check exhaustiveness without a `default` branch.

## Interview questions
- When would you still pick an abstract class over an interface with default methods?
- How does Java resolve two conflicting default methods?
- What problem do sealed types solve?

## What a strong answer includes
State versus no state as the main dividing line, default-method conflict rules, and sealed types combined with pattern matching.
