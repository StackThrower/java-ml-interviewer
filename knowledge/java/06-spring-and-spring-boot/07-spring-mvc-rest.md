# Spring and Spring Boot: Building REST APIs with Spring MVC

## Request flow
`DispatcherServlet` receives the request, a `HandlerMapping` finds the controller method, argument resolvers bind parameters, the method runs, and `HttpMessageConverter`s (Jackson for JSON) serialize the result. Filters (servlet level) run before the `DispatcherServlet`; `HandlerInterceptor`s run around controller methods.

## Controllers
```java
@RestController @RequestMapping("/api/orders")
class OrderController {
  @GetMapping("/{id}") OrderDto get(@PathVariable long id) { ... }
  @PostMapping ResponseEntity<OrderDto> create(@Valid @RequestBody CreateOrder req, UriComponentsBuilder b) {
    var o = service.create(req);
    return ResponseEntity.created(b.path("/api/orders/{id}").build(o.id())).body(o);
  }
}
```
Use `@RequestParam` for query strings, `@RequestHeader` for headers, and `Pageable` for paging. Return DTOs, not JPA entities, to avoid lazy-loading issues, leaking internal fields and tight coupling.

## Validation
Bean Validation annotations (`@NotBlank`, `@Size`, `@Email`, `@Positive`) on request DTOs plus `@Valid`. Failures throw `MethodArgumentNotValidException` (400). `@Validated` on a class enables method-parameter validation.

## Error handling
`@RestControllerAdvice` with `@ExceptionHandler` methods maps exceptions to responses centrally. Spring 6 supports `ProblemDetail` (RFC 9457 `application/problem+json`); enable with `spring.mvc.problemdetails.enabled=true` or extend `ResponseEntityExceptionHandler`. Don't leak stack traces.

## REST design points
Correct status codes (201 with Location, 204, 400 vs 422, 404, 409 for conflicts), idempotent PUT and DELETE, idempotency keys for POST payments, versioning (URL or header), pagination, and ETags for caching or optimistic concurrency.

## WebFlux
Spring WebFlux is the reactive, non-blocking alternative (Netty, `Mono`/`Flux`). With virtual threads, blocking MVC covers most high-concurrency needs more simply; WebFlux remains useful for streaming and backpressure.

## Interview questions
- How do you handle validation errors globally?
- Why not return entities from controllers?
- Filter vs interceptor?
