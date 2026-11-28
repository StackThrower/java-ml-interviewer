# Java Developer interview notes

## Core Java and OOP

### equals and hashCode
Objects that are equal by `equals` must return the same `hashCode`. Breaking this contract makes objects "disappear" from `HashMap` and `HashSet`, because lookups go to the wrong bucket. A strong answer mentions overriding both together, using the same fields, and keeping those fields immutable while the object is used as a key. Records generate both automatically from their components.

### Immutability
An immutable class is `final` (or has a private constructor), has only `private final` fields, has no setters, and makes defensive copies of mutable inputs and outputs (for example lists and dates). Benefits: thread safety without locks, safe use as map keys, easy caching. `String`, boxed primitives, `LocalDate` and records are examples.

### Composition over inheritance
Inheritance couples a subclass to the parent's implementation details (the fragile base class problem). Composition plus interfaces lets behavior change at runtime and keeps classes small. Good answers bring up the Liskov substitution principle: a subclass must be usable anywhere the parent is expected without breaking callers.

### Exceptions
Checked exceptions (`IOException`) must be declared or handled; unchecked ones (`RuntimeException` subclasses) signal programming errors. Strong answers discuss try-with-resources and `AutoCloseable`, suppressed exceptions, not swallowing exceptions, wrapping with a cause, and not using exceptions for control flow.

### Follow-up questions
- What happens if you mutate a field used in `hashCode` after putting the object in a `HashSet`?
- When would you choose an abstract class over an interface now that interfaces have default methods?
- How does `String` interning and the string pool work?

## Java Collections

### HashMap internals
An array of buckets; the index comes from `hash(key) & (n - 1)`, where `hash` spreads the high bits. Collisions are stored in a linked list that turns into a red-black tree once a bucket has 8 or more entries (and the table has at least 64 buckets), so the worst case becomes O(log n). The default load factor is 0.75; when it is exceeded the table doubles and entries are redistributed. `HashMap` allows one null key and is not thread-safe.

### Choosing a collection
- `ArrayList`: O(1) random access and amortized O(1) append; the usual default list. `LinkedList` is rarely faster in practice because of poor cache locality.
- `ArrayDeque`: the preferred stack or queue; faster than `Stack` and `LinkedList`.
- `TreeMap`: sorted keys, O(log n), with navigation methods (`floorKey`, `headMap`).
- `LinkedHashMap`: insertion or access order; with `removeEldestEntry` it makes a simple LRU cache.
- `EnumMap` / `EnumSet`: very compact and fast for enum keys.

### Concurrent collections
`ConcurrentHashMap` uses CAS and per-bin locking (no global lock), forbids null keys and values, and provides atomic `compute`, `merge` and `putIfAbsent`. `Collections.synchronizedMap` locks the whole map. `CopyOnWriteArrayList` suits read-mostly lists such as listener lists.

### Fail-fast iterators
Modifying a collection structurally while iterating it throws `ConcurrentModificationException` (detected through `modCount`). The fixes are `Iterator.remove`, `removeIf`, or a concurrent collection.

### Follow-up questions
- Why must the bucket array length be a power of two?
- How would you implement an LRU cache in Java?
- What is the difference between `Comparable` and `Comparator`, and why must `compareTo` be consistent with `equals` for a `TreeSet`?

## Java Concurrency

### Java Memory Model and happens-before
Without synchronization one thread may never see another thread's writes, or may see them reordered. Happens-before edges come from: unlocking then locking the same monitor, writing then reading a `volatile` field, `Thread.start`, `Thread.join`, and the actions of `java.util.concurrent` classes. `volatile` gives visibility and ordering but not atomicity, so `count++` on a volatile field is still a race. Use `AtomicInteger`/`LongAdder` or a lock instead.

### synchronized vs ReentrantLock
Both are reentrant and mutually exclusive. `ReentrantLock` adds `tryLock` with a timeout, interruptible locking, fairness, and multiple `Condition`s, but it must be released in `finally`. `ReadWriteLock` and `StampedLock` (optimistic reads) help read-heavy workloads.

### Executors and thread pools
Prefer `ExecutorService` to raw threads. Strong answers cover sizing (about the number of cores for CPU-bound work, more for I/O-bound work), bounded queues and rejection policies, and why `Executors.newFixedThreadPool` uses an unbounded queue that can cause OutOfMemoryError. They also mention shutting pools down and propagating exceptions through `Future.get`.

### CompletableFuture
Composes async work: `thenApply` (map), `thenCompose` (flatMap), `thenCombine`, `allOf`, plus `exceptionally` and `handle` for errors. Without an executor argument it runs on the common ForkJoinPool, which is a bad place for blocking I/O.

### Virtual threads (Java 21)
Lightweight threads scheduled by the JVM onto a few carrier threads. Blocking I/O unmounts the virtual thread, so you can write simple blocking code and still have millions of concurrent tasks. Don't pool them; use `Executors.newVirtualThreadPerTaskExecutor()`. Pitfalls: pinning while blocking inside `synchronized` (much improved in Java 24) and using `ThreadLocal` for heavy caches.

### Deadlocks
These need mutual exclusion, hold-and-wait, no preemption and circular wait. Prevent them by using a consistent lock ordering, `tryLock` with timeouts, or smaller critical sections. Diagnose them with a thread dump (`jstack`), which reports detected deadlocks.

## JVM Internals and Performance

### Memory areas
Heap (young generation with eden and survivor spaces, plus old generation), metaspace (class metadata, in native memory since Java 8), a stack per thread (frames, local variables), and code cache (JIT output). `StackOverflowError` means deep recursion; `OutOfMemoryError: Java heap space` and `Metaspace` have different causes.

### Garbage collection
Generational hypothesis: most objects die young. G1 is the default: region-based with a pause-time goal (`-XX:MaxGCPauseMillis`). ZGC and Shenandoah are concurrent, low-pause collectors (sub-millisecond pauses with ZGC), useful for large heaps. Parallel GC maximizes throughput for batch work. Strong answers discuss GC logs (`-Xlog:gc*`), allocation rate, and promotion failures.

### Memory leaks in Java
Typical leaks are unbounded static caches or maps, listeners that are never removed, `ThreadLocal`s in pooled threads, and classloader leaks on redeploy. Diagnose with a heap dump (`jcmd <pid> GC.heap_dump`, or `-XX:+HeapDumpOnOutOfMemoryError`) and Eclipse MAT or VisualVM. Look at the dominator tree and paths to GC roots.

### JIT compilation
Code starts interpreted. Hot methods are compiled by C1, then by C2 with profile-guided optimizations: inlining, escape analysis (scalar replacement avoids allocations), and loop unrolling. Benchmarks need warm-up, so use JMH rather than `System.currentTimeMillis` loops.

### Profiling tools
`jcmd`, `jstack`, Java Flight Recorder with JDK Mission Control, async-profiler for flame graphs, and `jstat` for GC.

## Modern Java and Streams

### Streams
Lazy pipelines: intermediate operations (`map`, `filter`, `flatMap`) run only when a terminal operation (`collect`, `reduce`, `forEach`) is called. Collectors: `groupingBy`, `partitioningBy`, `toMap` (which throws on duplicate keys unless given a merge function), `joining`. Parallel streams use the common ForkJoinPool and only pay off for large, CPU-bound, easily splittable data without shared mutable state.

### Optional
Use it as a return type that signals "maybe no value". Don't use it for fields or parameters, and don't call `get()` without checking; prefer `map`, `orElse`, `orElseGet`, `orElseThrow`.

### Records, sealed classes and pattern matching
Records are immutable data carriers with generated constructor, accessors, `equals`, `hashCode` and `toString`; compact constructors validate input. Sealed interfaces restrict which classes may implement them, so a `switch` with pattern matching over them can be exhaustive without a `default`. Record patterns (Java 21) deconstruct records in `instanceof` and `switch`.

### Other modern features
`var` for local type inference, text blocks, switch expressions, `Stream.toList()`, sequenced collections (Java 21), and structured concurrency and scoped values as the newer concurrency APIs.

## Spring and Spring Boot

### Dependency injection and bean lifecycle
The IoC container creates beans and injects dependencies. Constructor injection is preferred: dependencies are explicit, fields can be final, and it's easy to test. Scopes: singleton (default), prototype, request, session. Lifecycle hooks: `@PostConstruct`, `InitializingBean`, `@PreDestroy`. Circular dependencies usually point to a design problem.

### Auto-configuration
Spring Boot auto-configuration classes are conditional (`@ConditionalOnClass`, `@ConditionalOnMissingBean`, `@ConditionalOnProperty`) and listed in `META-INF/spring/...AutoConfiguration.imports`. A bean you define yourself replaces the default one. `--debug` prints the conditions evaluation report.

### Transactions
`@Transactional` works through a proxy, so self-invocation (calling a transactional method from the same class) bypasses it. By default it rolls back only on unchecked exceptions. Propagation (`REQUIRED`, `REQUIRES_NEW`) and isolation levels matter. Keep transactions short and don't call remote services inside them.

### JPA / Hibernate pitfalls
The N+1 select problem (fix it with `JOIN FETCH`, entity graphs, or batch fetching), `LazyInitializationException` outside a session, the open-session-in-view anti-pattern, dirty checking and flush timing, and the first-level cache.

### Production concerns
Actuator health and metrics (Micrometer), externalized configuration and profiles, graceful shutdown, connection pool sizing (HikariCP), and observability with tracing.
