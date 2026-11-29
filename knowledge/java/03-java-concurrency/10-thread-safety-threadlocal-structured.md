# Java Concurrency: Thread-safety strategies, ThreadLocal, scoped values and structured concurrency

## Strategies for thread safety
In rough order of preference: don't share (confine data to one thread), share only immutable data, use thread-safe library classes (concurrent collections, atomics), and only then guard shared mutable state with locks. Document the guarantee (`@ThreadSafe`, "guarded by lock"). Check-then-act and read-modify-write sequences are the most common races.

## ThreadLocal
Gives each thread its own copy of a value, used for per-request context (security context, transaction, MDC logging) and non-thread-safe objects like the old `SimpleDateFormat`. Pitfalls: in thread pools, values survive across tasks, which leaks data between requests and memory, so always `remove()` in `finally`. Inheritance to child threads requires `InheritableThreadLocal`, which copies values and is costly with many threads.

## Scoped values (Java 25)
`ScopedValue` (JEP 506, final in JDK 25) binds an immutable value for the duration of a call: `ScopedValue.where(USER, user).run(() -> handle())`. The binding is automatically gone when the call returns, child tasks in structured concurrency inherit it cheaply, and it can't be mutated. It is designed for virtual threads.

## Structured concurrency
`StructuredTaskScope` (still a preview API in recent JDKs) treats a group of concurrent subtasks as one unit: fork subtasks, join them, and if one fails the others are cancelled, so no threads leak beyond the scope. Thread dumps show the task hierarchy. It's the modern answer to "call several services in parallel and fail fast".

## Interview questions
- How can `ThreadLocal` leak memory in an application server?
- What problems do scoped values solve compared with `ThreadLocal`?
- How would you make a class thread-safe without locks?
