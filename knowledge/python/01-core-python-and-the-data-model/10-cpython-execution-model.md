# Core Python and the Data Model: How CPython executes code

## Compilation to bytecode
CPython parses source to an AST, compiles it to bytecode, and caches it in `__pycache__/*.pyc`. The interpreter loop executes bytecode instructions on a stack-based virtual machine. `dis.dis(func)` shows the bytecode, which is useful to explain performance differences.

## Specializing interpreter (3.11+)
PEP 659 made the interpreter adapt: instructions are quickened into type-specialized versions after warming up (for example, `BINARY_OP_ADD_INT`, attribute loads with cached offsets). Together with cheaper frames and zero-cost exception handling, 3.11 was about 25% faster than 3.10 on average. 3.13 added an experimental JIT (copy-and-patch) and an experimental free-threaded build without the GIL (PEP 703); in 3.14 the free-threaded build is officially supported (PEP 779).

## Name resolution: LEGB
Names are resolved Local → Enclosing (closures) → Global (module) → Built-in. Assigning to a name anywhere in a function makes it local for the whole function, which causes `UnboundLocalError` if it's read first. `global` and `nonlocal` change this. Local variable access is faster than global lookups, which is why hot loops sometimes cache globals in locals.

## Modules and imports
Importing runs the module's top-level code once, then caches it in `sys.modules`. `if __name__ == "__main__":` guards script-only code. Circular imports fail when a module uses a name from a partially initialized module; fix by restructuring or importing inside functions. The import system searches `sys.path` using finders and loaders.

## Performance basics
Function calls and attribute lookups are relatively expensive. Prefer built-ins and comprehensions (implemented in C), `str.join` over repeated `+=`, `set` and `dict` for membership, and `collections.deque` for queues. Profile with `cProfile`, `py-spy` (sampling, attachable to running processes) or `scalene` before optimizing; move hot numeric code to NumPy, Cython or Rust extensions.

## Interview questions
- What is a `.pyc` file?
- Why does `UnboundLocalError` happen?
- What changed in Python 3.11 and 3.13 for performance?
