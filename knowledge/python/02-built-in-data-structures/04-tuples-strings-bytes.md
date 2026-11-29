# Built-in Data Structures: Tuples, strings and bytes

## Tuples
Immutable sequences, commonly used as records, function return values, and dict keys. A one-element tuple needs a trailing comma: `(1,)`. Tuple packing and unpacking: `a, b = b, a`, extended unpacking `first, *rest = items`, and nested `(x, y), z = pair, 3`. Tuples are slightly smaller and faster to create than lists, and constant tuples are folded at compile time.

## Strings
`str` is an immutable sequence of Unicode code points. CPython uses a flexible representation (PEP 393): 1, 2 or 4 bytes per character depending on the widest character in the string. Concatenating with `+=` in a loop can be O(n²) (CPython sometimes optimizes it in place, but don't rely on that); use `"".join(parts)`. Useful methods: `split`, `rsplit`, `partition`, `strip`, `removeprefix`/`removesuffix` (3.9), `startswith` with a tuple, `casefold` for case-insensitive comparison, `translate`, `str.format` and f-strings (with `=` for debugging: `f"{x=}"`). f-strings gained nested quotes and multi-line expressions in 3.12 (PEP 701), and template strings (t-strings, PEP 750) arrived in 3.14.

## bytes and bytearray
`bytes` is an immutable sequence of integers 0–255, `bytearray` the mutable version. Convert with `s.encode("utf-8")` and `b.decode("utf-8")`. Always specify encodings for file and network I/O; mixing `str` and `bytes` raises `TypeError` in Python 3. `memoryview` gives zero-copy slices of buffers, useful for large binary data.

## Unicode pitfalls
`len("é")` can be 1 or 2 depending on normalization (precomposed vs combining character), so use `unicodedata.normalize("NFC", s)` before comparing. Emoji with skin-tone modifiers are several code points.

## Interview questions
- Why is building a string with `+=` in a loop slow?
- `str` vs `bytes`: when do you convert?
- How do you swap two variables in Python?
