# Modern Java and Streams: Collectors in depth

## Basic collectors
`toList()`, `toSet()`, `toCollection(TreeSet::new)`, `joining(", ", "[", "]")`, `counting()`, `summingInt`, `averagingDouble`, `summarizingInt`, `minBy` / `maxBy` (which return `Optional`).

## toMap pitfalls
`Collectors.toMap(keyFn, valueFn)` throws `IllegalStateException` on duplicate keys, and `NullPointerException` if a value is null (it uses `merge` internally). Provide a merge function for duplicates: `toMap(User::email, u -> u, (a, b) -> a)`, and a map supplier to control the type: `toMap(k, v, merge, LinkedHashMap::new)`.

## groupingBy
`groupingBy(classifier)` returns `Map<K, List<T>>`. Downstream collectors refine each group:
```java
Map<Dept, Long> counts = emps.stream().collect(groupingBy(Emp::dept, counting()));
Map<Dept, Double> avg = emps.stream().collect(groupingBy(Emp::dept, averagingDouble(Emp::salary)));
Map<Dept, Set<String>> names = emps.stream().collect(groupingBy(Emp::dept, TreeMap::new, mapping(Emp::name, toSet())));
```
Other downstream collectors: `filtering`, `flatMapping` (Java 9), `reducing`, `collectingAndThen` (for example `collectingAndThen(toList(), List::copyOf)`), and nested `groupingBy` for multi-level grouping.

## partitioningBy
Splits into a `Map<Boolean, List<T>>` with both keys always present, even if a partition is empty.

## teeing (Java 12)
Combines two collectors in one pass: `teeing(counting(), summingDouble(Order::total), (n, sum) -> sum / n)`.

## Custom collectors
`Collector.of(supplier, accumulator, combiner, finisher, characteristics)`. The combiner matters for parallel streams.

## Interview questions
- Group orders by customer and compute the total amount per customer.
- What happens with duplicate keys in `toMap`?
- `groupingBy` vs `partitioningBy`?
