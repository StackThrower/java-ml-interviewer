# JavaScript Fundamentals and the Event Loop: How `this` is determined

## Rules in order of precedence
1. **new binding:** `new Foo()` sets `this` to the newly created object.
2. **Explicit binding:** `fn.call(obj, a, b)`, `fn.apply(obj, [a, b])`, or `fn.bind(obj)` (which returns a permanently bound function).
3. **Implicit binding:** `obj.method()` sets `this` to `obj`, the object before the dot at call time.
4. **Default binding:** a plain call `fn()` gives `undefined` in strict mode (modules and classes are strict) or the global object in sloppy mode.

## Losing this
```js
class Timer {
  seconds = 0;
  tick() { this.seconds++; }
}
const t = new Timer();
setInterval(t.tick, 1000); // TypeError: this is undefined
```
Passing `t.tick` detaches the method from its object. Fixes: `setInterval(() => t.tick(), 1000)`, `t.tick.bind(t)`, or define the method as an arrow function class field (`tick = () => { this.seconds++; }`), which creates one function per instance.

## Arrow functions
Arrow functions don't have their own `this` (or `arguments`, `super`, `new.target`); they use the `this` of the surrounding scope at creation time. `call`, `apply` and `bind` can't change it. That makes them ideal for callbacks inside methods and unsuitable as object methods that need the object as `this`, or as constructors.

## Event handlers
In DOM listeners declared with `function`, `this` is the element (`event.currentTarget`). With arrow functions it's the outer `this`. In React function components, `this` isn't used at all.

## TypeScript help
TypeScript can declare a `this` parameter (`function f(this: Window) {}`) and with `noImplicitThis` flags unsafe uses.

## Interview questions
- Why does a method lose `this` when passed as a callback?
- What does `bind` return and can you re-bind it?
- When should you not use an arrow function?
