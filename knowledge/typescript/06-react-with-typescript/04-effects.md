# React with TypeScript: useEffect and synchronizing with external systems

## What effects are for
`useEffect` synchronizes a component with something outside React: subscriptions, timers, WebSockets, imperative DOM or third-party widgets, analytics, and (without a data library) fetching. It runs after the commit; its cleanup runs before the next run and on unmount.
```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/users/${id}`, { signal: controller.signal })
    .then(r => r.json()).then(setUser)
    .catch(e => { if (e.name !== "AbortError") setError(e); });
  return () => controller.abort();
}, [id]);
```
The abort in cleanup prevents race conditions when `id` changes quickly.

## Dependencies
List every reactive value used inside the effect (props, state, functions defined in the component). The `react-hooks/exhaustive-deps` lint rule enforces it. Lying about dependencies causes stale closures. Objects and functions created during render change identity each render, causing effects to re-run; move them inside the effect, memoize them, or depend on primitive fields.

## You might not need an effect
- Derived data: compute during render (`const fullName = first + " " + last`), with `useMemo` if expensive, instead of syncing to state in an effect.
- Responding to user events: do it in the event handler, not in an effect watching state.
- Resetting state when a prop changes: use a `key`.
- Data fetching: prefer TanStack Query, SWR, framework loaders, or React Server Components.

## useLayoutEffect
Runs synchronously after DOM mutations and before paint, for measuring layout (tooltip positioning) without flicker. It blocks painting, so use it sparingly.

## Strict Mode double effects
In development, React mounts, unmounts and remounts components to verify cleanups. An effect that breaks under this (double subscriptions, duplicate requests without dedup) has a missing or wrong cleanup.

## useEffectEvent
`useEffectEvent` lets an effect read the latest props or state without re-running when they change (for example, logging with the current theme inside a connection effect).

## Interview questions
- Why does my effect run twice in development?
- How do you avoid race conditions when fetching in an effect?
- When should you not use an effect?
