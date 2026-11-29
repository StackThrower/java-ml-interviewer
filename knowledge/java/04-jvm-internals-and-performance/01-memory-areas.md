# JVM Internals and Performance: Runtime memory areas

## Heap
Shared by all threads and holds all objects and arrays. Most collectors divide it into a young generation (eden plus two survivor spaces) and an old generation. Sized with `-Xms` (initial) and `-Xmx` (maximum). Exhaustion gives `OutOfMemoryError: Java heap space`; spending almost all time in GC gives `GC overhead limit exceeded`.

## Thread stacks
Each thread has a stack of frames holding local variables, operand stacks and return addresses. Size is set with `-Xss` (often 1 MB default for platform threads). Deep or infinite recursion gives `StackOverflowError`. Primitive locals and references live in frames; the objects they point to live on the heap (unless escape analysis eliminates the allocation).

## Metaspace
Class metadata (method bytecode, constant pools, field layouts) lives in native memory since Java 8, replacing PermGen. It grows by default; cap it with `-XX:MaxMetaspaceSize`. `OutOfMemoryError: Metaspace` usually indicates a classloader leak or heavy dynamic class generation (proxies, scripting).

## Code cache and other native memory
The JIT stores compiled machine code in the code cache (`-XX:ReservedCodeCacheSize`); if it fills, compilation stops and performance drops. Direct `ByteBuffer`s (`-XX:MaxDirectMemorySize`), thread stacks, GC structures and JNI allocations are also native memory. Native Memory Tracking (`-XX:NativeMemoryTracking=summary`, then `jcmd <pid> VM.native_memory`) shows the breakdown. This matters in containers, where the process RSS is far more than `-Xmx`.

## Interview questions
- Where do static fields live? (In the heap, with the class's `java.lang.Class` mirror, since Java 8.)
- Why does a container get OOM-killed when the heap is well below its limit?
- What changed with PermGen in Java 8?
