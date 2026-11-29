# Spring and Spring Boot: Spring Data JPA and Hibernate performance

## Repositories
`interface OrderRepository extends JpaRepository<Order, Long>` provides CRUD, paging and sorting. Derived queries come from method names (`findByCustomerIdAndStatus`); use `@Query` with JPQL or native SQL for anything complex. Projections (interfaces, records or DTOs) fetch only needed columns. `Specification` or Querydsl handle dynamic filters.

## Persistence context
Within a transaction, the `EntityManager` tracks managed entities (a first-level cache). Changes to managed entities are flushed automatically at commit (dirty checking), so `save()` isn't needed for updates. Entity states: transient, managed, detached, removed.

## The N+1 problem
Loading 100 orders and then accessing each `order.getCustomer()` lazily fires 1 + 100 queries. Detect it with SQL logging or Hibernate statistics. Fixes: `JOIN FETCH` in JPQL, `@EntityGraph(attributePaths = "customer")`, batch fetching (`hibernate.default_batch_fetch_size`), or DTO projections.

## Fetch types
`@ManyToOne` and `@OneToOne` default to EAGER, which is usually a bad idea, so set `fetch = LAZY`. Collections default to LAZY. Accessing a lazy association outside a transaction throws `LazyInitializationException`. Fix with fetch joins or projections, not by enabling Open Session in View (`spring.jpa.open-in-view`, on by default in Boot, which logs a warning), which hides queries in the view layer.

## Other pitfalls
Fetch-joining a collection with pagination paginates in memory (warning HHH90003004); `CascadeType.ALL` on `@ManyToOne` can delete shared parents; `equals`/`hashCode` on entities should use a business key or a stable ID; bulk updates via `@Modifying` queries bypass the persistence context; `IDENTITY` ID generation disables JDBC batch inserts, while `SEQUENCE` allows them.

## Interview questions
- What is the N+1 problem and how do you fix it?
- Why does `LazyInitializationException` happen?
- Why might a `save()` call be unnecessary?
