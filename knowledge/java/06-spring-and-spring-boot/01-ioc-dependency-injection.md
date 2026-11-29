# Spring and Spring Boot: IoC container and dependency injection

## Inversion of control
Objects don't create their dependencies; the container (`ApplicationContext`) creates beans, wires them together and manages their lifecycle. Code depends on interfaces, which makes it testable and loosely coupled.

## Defining beans
Component scanning picks up `@Component`, `@Service`, `@Repository` (adds persistence exception translation) and `@Controller`/`@RestController`. `@Bean` methods in `@Configuration` classes define beans explicitly, which is useful for third-party classes. `@Configuration` classes are CGLIB-proxied so calling one `@Bean` method from another returns the singleton rather than a new instance (unless `proxyBeanMethods = false`).

## Injection styles
Constructor injection is recommended: dependencies are explicit, fields can be `final`, objects are never half-built, and tests can call the constructor directly. With a single constructor, `@Autowired` is optional. Setter injection suits optional dependencies. Field injection is discouraged because it hides dependencies and requires reflection in tests.

## Resolving ambiguity
With several beans of the same type: `@Primary`, `@Qualifier("name")`, or inject `List<PaymentProvider>` / `Map<String, PaymentProvider>` to get all implementations (a clean strategy pattern). `ObjectProvider<T>` gives lazy or optional access.

## Circular dependencies
Constructor injection cycles fail at startup, and Spring Boot 2.6+ forbids circular references by default. Fix the design (extract a third component, use events) rather than enabling `spring.main.allow-circular-references`; `@Lazy` is a workaround.

## Interview questions
- Why is constructor injection preferred?
- How does Spring choose between two beans of the same type?
- What's the difference between `@Component` and `@Bean`?
