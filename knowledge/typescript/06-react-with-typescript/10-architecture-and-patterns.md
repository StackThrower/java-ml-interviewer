# React with TypeScript: Component architecture and patterns

## Composition over configuration
Prefer composing small components through `children` and slots over components with dozens of boolean props. Compound components share implicit state via context:
```tsx
<Tabs defaultValue="profile">
  <Tabs.List><Tabs.Trigger value="profile">Profile</Tabs.Trigger></Tabs.List>
  <Tabs.Panel value="profile">...</Tabs.Panel>
</Tabs>
```
Headless libraries (Radix, React Aria, Headless UI) supply accessible behavior while you control markup and styles; shadcn/ui copies such components into your codebase.

## Custom hooks for logic
Extract reusable stateful logic (`useDebounce`, `useMediaQuery`, `useOnlineStatus`, data hooks) into hooks. They replaced most uses of higher-order components and render props, which remain useful in some libraries.

## Container and presentational split
Keep data fetching and state at route or feature level and pass plain data to presentational components that are easy to test and render in Storybook. Server Components naturally take the "container" role in Next.js.

## Folder structure
Organize by feature (`features/checkout/{components,hooks,api,types}.ts`) rather than by file type for large apps, with shared UI primitives in a separate module. Enforce boundaries with lint rules (no deep imports into other features).

## Error boundaries
Class components implementing `componentDidCatch` / `getDerivedStateFromError` (or `react-error-boundary`) catch render errors in their subtree and show fallback UI. They don't catch errors in event handlers or async code; handle those explicitly.

## Accessibility
Semantic HTML first (`button`, `nav`, `label`), keyboard support and visible focus, ARIA only when semantics aren't enough, focus management for dialogs (focus trap, return focus on close), and color contrast. Use linting (`eslint-plugin-jsx-a11y`) and automated checks.

## Type safety across the app
Typed routes (TanStack Router, typed Next.js routes), typed API clients, schema-validated environment variables, discriminated unions for UI states, and strict tsconfig settings.

## Interview questions
- What are compound components and when do you use them?
- What doesn't an error boundary catch?
- How do you structure a large React codebase?
