# Modern Java and Streams: var, text blocks and other language conveniences

## Local variable type inference (Java 10)
`var list = new ArrayList<String>();` infers the type from the initializer. It's only for local variables (including for-loop variables and, since Java 11, lambda parameters, which allows annotations). It isn't allowed for fields, method parameters or return types, and needs an initializer. It is still statically typed. Use it when the type is obvious from the right-hand side; avoid it when it hides important information (`var result = service.process();`). Watch out: `var x = new ArrayList<>();` infers `ArrayList<Object>`.

## Text blocks (Java 15)
Triple-quoted multi-line strings for JSON, SQL and HTML. Indentation is stripped based on the least-indented line (including the closing delimiter). `\` at line end joins lines, and `\s` preserves a trailing space. Combine with `formatted(...)`.

## Helpful NullPointerExceptions (Java 14+)
Messages name exactly what was null: "Cannot invoke String.length() because the return value of User.getName() is null".

## Other notable additions
- `switch` expressions and arrow labels (Java 14).
- `Stream.toList()`, `String::stripIndent`, `mapMulti` (Java 16).
- `java.net.http.HttpClient` (Java 11) with HTTP/2 and async support.
- Single-file source launch: `java Hello.java` (Java 11); multi-file programs (Java 22).
- Unnamed variables and patterns `_` (Java 22).
- Markdown documentation comments with `///` (Java 23).
- Simplified main: instance `main` methods and compact source files, finalized in Java 25 (JEP 512).
- Flexible constructor bodies: statements before `super(...)` (finalized in Java 25).

## Interview questions
- Where can't you use `var`? Does it make Java dynamically typed?
- What problem do text blocks solve?
