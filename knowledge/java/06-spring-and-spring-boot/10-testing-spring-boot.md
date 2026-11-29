# Spring and Spring Boot: Testing Spring Boot applications

## Test pyramid in Spring
Most tests should be plain unit tests with constructor-injected mocks (JUnit 5 + Mockito, no Spring context, which is fast). Then slice tests for one layer, then a smaller number of full integration tests.

## Slice tests
- `@WebMvcTest(OrderController.class)`: only the MVC layer with `MockMvc`; dependencies are mocked with `@MockitoBean` (replacing the deprecated `@MockBean` in Boot 3.4+).
- `@DataJpaTest`: JPA repositories with an embedded or Testcontainers database; each test is transactional and rolled back.
- `@JsonTest`, `@RestClientTest`, `@WebFluxTest`.
Slices load a fraction of the context, so they're much faster than `@SpringBootTest`.

## Full integration tests
`@SpringBootTest(webEnvironment = RANDOM_PORT)` starts the whole app; call it with `TestRestTemplate`, `WebTestClient`, or `RestTestClient` (Spring Framework 7). Spring caches application contexts between tests with identical configuration, so avoid changing `@MockitoBean`s and properties from test to test, which forces new contexts and slows the suite.

## Testcontainers
Run real PostgreSQL, Kafka or Redis in Docker for tests instead of H2, which differs in SQL dialect and behavior. Boot 3.1+ supports `@ServiceConnection` to wire container connection details automatically, and Testcontainers can also back local development (`spring-boot-testcontainers`).

## Other tools
`MockMvc` with `jsonPath` assertions, WireMock for external HTTP APIs, AssertJ for fluent assertions, `@Sql` for test data, Awaitility for async behavior, and `@DirtiesContext` only as a last resort. Spring Cloud Contract or Pact for consumer-driven contract tests between services.

## What to test
Business logic in unit tests, query correctness against a real database, serialization and validation at the web layer, security rules (`@WithMockUser`, `jwt()` request post-processors), and one happy-path end-to-end flow.

## Interview questions
- `@WebMvcTest` vs `@SpringBootTest`?
- Why prefer Testcontainers over H2?
- Why might a Spring test suite be slow?
