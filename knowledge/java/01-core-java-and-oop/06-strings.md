# Core Java and OOP: Strings, the string pool and StringBuilder

## Immutability and the pool
`String` is immutable and final. String literals are interned in the string pool (on the heap since Java 7), so `"a" == "a"` is true while `new String("a") == "a"` is false. `intern()` returns the pooled instance. Always compare content with `equals`; `==` compares references.

## Compact strings
Since Java 9 a `String` stores its characters in a `byte[]` with a coder flag: Latin-1 strings use one byte per character, others use UTF-16. This roughly halves memory for mostly-ASCII text. G1 can also deduplicate identical string arrays (`-XX:+UseStringDeduplication`).

## Concatenation
`a + b` in a single expression is compiled to `invokedynamic` with `StringConcatFactory` (Java 9+), which is efficient. Concatenating in a loop still creates a new string on every iteration, so use `StringBuilder` (not synchronized) instead of the legacy `StringBuffer` (synchronized). `String.join` and `Collectors.joining` handle delimiters.

## Useful modern methods
`isBlank`, `strip` (Unicode-aware, unlike `trim`), `lines`, `repeat` (Java 11), text blocks with `"""` (Java 15), `formatted` (Java 15), and `chars()` / `codePoints()` for character streams. `length()` counts UTF-16 code units, not visible characters, so emoji can count as 2.

## Why String is immutable
Security (class names, file paths, URLs can't be changed after validation), safe sharing through the pool, thread safety, and cached `hashCode`, which makes strings fast map keys.

## What a strong answer includes
The pool and `==` pitfall, why immutability matters, `StringBuilder` in loops, and awareness of compact strings.
