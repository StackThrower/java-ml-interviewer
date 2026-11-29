# Modern Java and Streams: How the Stream pipeline works

## Structure
A stream pipeline has a source (collection, array, `Stream.of`, `IntStream.range`, `Files.lines`, generator), zero or more intermediate operations (`filter`, `map`, `flatMap`, `distinct`, `sorted`, `limit`, `skip`, `peek`), and exactly one terminal operation (`collect`, `forEach`, `reduce`, `count`, `findFirst`, `anyMatch`, `toList`).

## Laziness
Intermediate operations only build the pipeline; nothing runs until the terminal operation. Elements then flow through the whole chain one at a time (vertical processing), not stage by stage. This enables short-circuiting: `stream.filter(...).findFirst()` stops at the first match, and `limit` makes infinite streams (`Stream.iterate`, `Stream.generate`) usable.

## Stateless vs stateful operations
`filter` and `map` are stateless. `sorted` and `distinct` are stateful: `sorted` must see all elements before emitting any, which breaks laziness and buffers everything. In parallel streams, stateful operations and `limit` on ordered streams are expensive.

## Single use
A stream can be consumed only once; reusing it throws `IllegalStateException`. Use a `Supplier<Stream<T>>` if you need to rebuild it.

## Primitive streams
`IntStream`, `LongStream` and `DoubleStream` avoid boxing and add `sum`, `average`, `summaryStatistics` and `range`. Convert with `mapToInt` and `boxed()`.

## Side effects
Behavioral parameters should be non-interfering (don't modify the source) and stateless. `peek` exists for debugging; since Java 9, `count()` may skip the pipeline (and `peek`) entirely when the size is known from the source.

## Streams vs loops
Streams are clearer for transformations, filtering and aggregation. Plain loops are often better for early exits with complex state, checked exceptions, or very hot code where the overhead matters.

## Interview questions
- What does "lazy evaluation" mean for streams?
- In what order are `filter` and `map` executed for each element?
