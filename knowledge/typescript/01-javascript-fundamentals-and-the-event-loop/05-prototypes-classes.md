# JavaScript Fundamentals and the Event Loop: Prototypes and classes

## Prototype chain
Every object has an internal `[[Prototype]]` link (`Object.getPrototypeOf(obj)`, legacy `__proto__`). Property lookup checks the object itself, then walks the chain until it finds the property or reaches `null`. Writes create or update own properties (unless a setter exists up the chain). `Object.create(proto)` creates an object with a given prototype; `Object.create(null)` creates a dictionary with no inherited keys.

## Constructor functions
`function User(name) { this.name = name; }` with methods on `User.prototype` shares one method copy across all instances. `new User("a")` creates an object whose prototype is `User.prototype`, runs the function with `this` bound to it, and returns it.

## Classes are syntax over prototypes
```ts
class Animal {
  #id = crypto.randomUUID();     // truly private field (runtime-enforced)
  static count = 0;
  constructor(public name: string) { Animal.count++; }
  speak() { return `${this.name} makes a sound`; }
}
class Dog extends Animal {
  speak() { return `${super.speak()} — woof`; }
}
```
Methods live on the prototype; fields are created per instance. `extends` sets up two prototype chains (instances and static side). Subclass constructors must call `super()` before using `this`. Class bodies are strict mode and classes aren't hoisted like functions.

## Private fields
`#field` is enforced by the runtime (inaccessible outside the class, even via reflection). TypeScript's `private` is compile-time only; at runtime the property is a normal one. `#x in obj` checks brand membership.

## Own vs inherited
`Object.hasOwn(obj, key)` (preferred over `hasOwnProperty`), `Object.keys` (own enumerable), and `for...in` (includes inherited enumerable properties, so avoid it for objects).

## Interview questions
- How does property lookup work?
- Are JavaScript classes "real" classes?
- `#private` vs TypeScript `private`?
