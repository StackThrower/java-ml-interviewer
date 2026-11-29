# React with TypeScript: Performance optimization

## Measure first
Use the React DevTools Profiler (which components render, why, and how long) and the browser Performance panel. Look at Core Web Vitals, especially INP (interaction latency) and LCP.

## Avoiding unnecessary renders
- `React.memo(Component)` skips re-rendering when props are shallowly equal. It only helps if the props are stable.
- `useMemo` caches expensive computations and keeps object or array props stable; `useCallback` keeps function identities stable for memoized children or effect dependencies.
- Move state down into the component that needs it, or pass components as `children` so a parent's state change doesn't re-render them.
- Split contexts and use selector-based stores.
React Compiler automates most memoization; in codebases without it, apply memoization where the profiler shows a problem, since memoizing everything adds overhead and complexity.

## Large lists
Virtualize long lists with TanStack Virtual or react-window so only visible rows are rendered. Use stable keys and paginate or infinite-scroll data.

## Responsiveness
`useTransition` and `useDeferredValue` keep typing responsive while expensive results render. Debounce expensive side effects, and move heavy computation into Web Workers.

## Bundle size and loading
Code-split routes and heavy components with `React.lazy` + `Suspense` (or framework route splitting), analyze bundles (`vite-bundle-visualizer`), tree-shake imports, lazy-load below-the-fold images, and avoid large dependencies for small tasks (date libraries, lodash as a whole).

## Server rendering
SSR or static generation improves first paint and SEO; React Server Components (Next.js App Router) render on the server and ship no JavaScript for non-interactive parts, with streaming via Suspense. Hydration cost is the trade-off; keep client components small.

## Interview questions
- When does `React.memo` not help?
- `useMemo` vs `useCallback`?
- How would you render a list of 50,000 rows?
