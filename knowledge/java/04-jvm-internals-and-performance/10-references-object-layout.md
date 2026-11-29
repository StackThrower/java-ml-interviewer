# JVM Internals and Performance: Reference types and object layout

## Reference strengths
- **Strong:** a normal reference; the object is never collected while reachable.
- **Soft (`SoftReference`):** cleared only when memory is tight, before an `OutOfMemoryError`. Historically used for memory-sensitive caches, but GC-driven eviction is unpredictable; size-bounded caches (Caffeine) are better.
- **Weak (`WeakReference`):** cleared at the next GC once only weakly reachable. Used by `WeakHashMap` and canonicalizing maps.
- **Phantom (`PhantomReference`):** `get()` always returns null; it's enqueued after the object is finalized, used for post-mortem cleanup. `java.lang.ref.Cleaner` (Java 9) is the modern, safer API. `finalize()` is deprecated for removal: it's slow, unpredictable, and can resurrect objects.
A `ReferenceQueue` notifies you when references are cleared.

## Object layout
On 64-bit HotSpot, an object has a header: a mark word (8 bytes: hash code, lock state, GC age) and a class pointer (4 bytes with compressed class pointers), followed by fields, padded to 8-byte alignment. An empty object is 16 bytes; an `Integer` is 16 bytes; arrays add a 4-byte length. Compact object headers (JEP 450, experimental in JDK 24, product in JDK 25) shrink headers to 8 bytes. JOL (Java Object Layout) prints exact layouts.

## Compressed oops
With heaps under ~32 GB, references are stored as 32-bit offsets scaled by 8. Above that threshold, references become 64-bit, so a 33 GB heap can hold less data than a 31 GB heap.

## Practical impact
Boxing, wrapper-heavy collections and many small objects multiply memory use. Prefer primitive arrays, avoid unnecessary boxing, and consider value-based designs; Project Valhalla's value classes aim to remove this overhead.

## Interview questions
- Soft vs weak references: which fits a cache?
- Why might increasing the heap from 31 GB to 33 GB reduce capacity?
