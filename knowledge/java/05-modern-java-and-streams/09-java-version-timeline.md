# Modern Java and Streams: Java LTS releases and key features

## Release model
Since Java 10 there's a new feature release every six months (March and September). Long-term support (LTS) releases are 8, 11, 17, 21 and 25 (September 2025); LTS now comes every two years. Many companies upgrade LTS to LTS. Preview features require `--enable-preview` and can still change; incubator modules are even earlier.

## Java 8 (2014)
Lambdas, streams, `Optional`, default methods, `java.time`, `CompletableFuture`, Metaspace replacing PermGen.

## Java 11 (2018)
Module system already in place (Java 9), `var` (10), `HttpClient`, new `String` methods (`isBlank`, `lines`, `strip`, `repeat`), `Files.readString`, single-file launch, ZGC (experimental), removal of Java EE modules (JAXB, JAX-WS) and Nashorn deprecation.

## Java 17 (2021)
Records, sealed classes, pattern matching for `instanceof`, text blocks, switch expressions, helpful NPEs, strong encapsulation of JDK internals (`--illegal-access` removed), new macOS rendering pipeline. Spring Boot 3 requires Java 17 as a minimum.

## Java 21 (2023)
Virtual threads, pattern matching for switch, record patterns, sequenced collections, generational ZGC, key encapsulation mechanism API; structured concurrency and scoped values in preview.

## Java 25 (2025)
Scoped values final, compact source files and instance main methods, flexible constructor bodies, module import declarations, compact object headers as a product feature, the AOT cache improvements from Project Leyden, and Stream Gatherers (final since 24). Virtual threads no longer pin on `synchronized` (since 24).

## Migration tips
Run `jdeps` to find internal API usage, upgrade build plugins and libraries (Lombok, Mockito, ByteBuddy) first, watch for the `javax` → `jakarta` rename if moving to Spring Boot 3, and test with the target GC defaults.

## Interview questions
- What's the most useful feature you've used from Java 17 or 21?
- Why do companies stay on LTS versions?
