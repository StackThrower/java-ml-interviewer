# JVM Internals and Performance: JIT compilation and optimizations

## Tiered compilation
Code starts in the interpreter, which collects profiling data (invocation counts, branch frequencies, receiver types). Hot methods are compiled by C1 (fast compile, light optimizations), then by C2 (slower compile, aggressive optimizations using the profile). On-stack replacement (OSR) switches a long-running loop to compiled code mid-execution.

## Key optimizations
- **Inlining:** replaces a call with the callee's body. It's the most important optimization because it enables the others. Small methods (under ~35 bytes of bytecode, or larger if hot) are inlined.
- **Devirtualization:** if profiling sees only one or two receiver types at a call site (monomorphic or bimorphic), virtual calls become direct calls with a type guard. Megamorphic sites (3+ types) stay slow.
- **Escape analysis:** objects that don't escape a method can be scalar-replaced (fields become locals, no heap allocation) and their locks elided.
- Loop unrolling, range-check elimination, dead code elimination, constant folding, and intrinsics (hand-written machine code for `System.arraycopy`, `Math` functions, string methods, CRC32).

## Deoptimization
Optimizations rely on speculative assumptions (only one subclass loaded, a branch never taken). If an assumption breaks, compiled code is thrown away and execution falls back to the interpreter, then recompiles. Visible with `-XX:+PrintCompilation` ("made not entrant").

## Warm-up
Peak performance arrives only after JIT warm-up, which hurts short-lived processes and benchmarks. Mitigations: CDS and the AOT cache (JDK 24, JEP 483) for faster startup, GraalVM native image (AOT-compiled, fast startup, no JIT peak), and CRaC (checkpoint/restore).

## Interview questions
- Why does Java code get faster after running for a while?
- What is escape analysis?
- Why are megamorphic calls slower?
