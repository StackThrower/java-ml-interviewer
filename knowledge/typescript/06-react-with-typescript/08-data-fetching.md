# React with TypeScript: Data fetching and server state

## TanStack Query
```tsx
function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: ({ signal }) => api.getUser(id, { signal }),
    staleTime: 60_000,
  });
}
const { data, isPending, error } = useUser(id);
```
It handles caching by key, deduplication of concurrent requests, background refetching, retries, stale-while-revalidate, pagination and infinite queries, and passes an `AbortSignal` to cancel stale requests. Mutations (`useMutation`) invalidate affected queries (`queryClient.invalidateQueries({ queryKey: ["user", id] })`) or update the cache optimistically with rollback on error.

## Typing API calls
Type the fetcher's return value, ideally validated by a schema so the type is real: `async function getUser(id: string): Promise<User> { return UserSchema.parse(await (await fetch(...)).json()); }`. Generated clients (OpenAPI, GraphQL Codegen, tRPC) remove hand-written types.

## Loading and error states
Model states explicitly: loading skeletons, error messages with retry, empty states. Suspense-based fetching (`useSuspenseQuery`, React 19 `use(promise)`) moves loading states to `<Suspense>` boundaries and errors to error boundaries.

## Waterfalls
Nested components that each fetch after their parent renders create request waterfalls. Fix by hoisting fetches to route loaders, prefetching (`queryClient.prefetchQuery`), fetching in parallel, or rendering on the server.

## Server Components and frameworks
In Next.js App Router, Server Components can `await` data directly on the server, with caching and revalidation handled by the framework; client components handle interactivity. Remix/React Router loaders fetch per route in parallel before rendering.

## Without a library
A `useEffect` fetch needs abort handling, race protection, loading and error state, caching and deduplication yourself, which is why libraries are recommended.

## Interview questions
- What problems does TanStack Query solve?
- How do you implement optimistic updates?
- What is a request waterfall and how do you avoid it?
