# JVM Internals and Performance: Class loading

## Phases
1. **Loading:** find the bytecode and create a `Class` object.
2. **Linking:** verification (bytecode is safe and well-formed), preparation (static fields get default values), and optionally resolution (symbolic references become direct references, usually lazily).
3. **Initialization:** run static initializers and static field assignments, once, thread-safely, on first active use (creating an instance, calling a static method, accessing a non-constant static field, reflection, or initializing a subclass).

## Classloader hierarchy and delegation
The bootstrap loader loads core JDK modules, the platform loader loads other JDK modules, and the application (system) loader loads the classpath. Loaders delegate to their parent first, which prevents user code from replacing `java.lang.String`. A class's identity is its name plus its defining loader, so the same class loaded by two loaders gives two distinct types, causing `ClassCastException: X cannot be cast to X`.

## Custom classloaders
Application servers, plugin systems, and hot reload (Spring DevTools) use custom loaders, often child-first for isolation. A class can be unloaded only when its loader becomes unreachable.

## Classloader leaks
On redeploy, a static reference from a long-lived loader to an object of the old webapp (a thread, a `ThreadLocal` value, a JDBC driver registration, a shutdown hook) keeps the old loader and all its classes alive, eventually causing `OutOfMemoryError: Metaspace`.

## Errors
`ClassNotFoundException` (checked, from explicit loading like `Class.forName`) vs `NoClassDefFoundError` (class was present at compile time but missing at runtime, or its static initializer failed earlier).

## Interview questions
- What is parent-first delegation and why does it exist?
- `ClassNotFoundException` vs `NoClassDefFoundError`?
- When is a class initialized?
