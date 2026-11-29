# React with TypeScript: Testing React components

## Testing Library philosophy
React Testing Library tests components the way users use them: query by role, label and text, interact, and assert on visible results, not on internal state or implementation details.
```tsx
test("shows an error for an invalid email", async () => {
  const user = userEvent.setup();
  render(<SignupForm onSubmit={vi.fn()} />);
  await user.type(screen.getByLabelText(/email/i), "not-an-email");
  await user.click(screen.getByRole("button", { name: /sign up/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent(/valid email/i);
});
```

## Queries
Prefer `getByRole` (with accessible names), then `getByLabelText`, `getByPlaceholderText` and `getByText`; `getByTestId` is a last resort. `getBy*` throws if missing, `queryBy*` returns null (for asserting absence), and `findBy*` waits asynchronously. Using role queries also checks accessibility.

## User interactions and async
`@testing-library/user-event` simulates realistic event sequences (typing triggers keydown, input, keyup). Await interactions and use `findBy*` or `waitFor` for async updates. "Not wrapped in act(...)" warnings usually mean a state update happened after the test finished; await the resulting UI change.

## Mocking network and providers
Mock Service Worker (MSW) handles API calls at the network layer, so components use their real data-fetching code. Wrap components in the providers they need (QueryClient with retries disabled, router, theme) via a custom `render` helper.

## Hooks
`renderHook` from Testing Library tests custom hooks directly, which is useful for complex logic; simpler hooks are better tested through components.

## Tooling
Vitest with jsdom or happy-dom for fast component tests, Playwright or Cypress for end-to-end tests in real browsers, Storybook with interaction and visual regression tests for design systems, and `vitest-axe` / `jest-axe` for automated accessibility checks.

## What to test
User-visible behavior, edge cases (empty, loading, error), accessibility, and critical flows end to end. Avoid snapshot tests of large trees, which break on every markup change and rarely catch real bugs.

## Interview questions
- Why query by role instead of test ID or class name?
- How do you test a component that fetches data?
- What does the act warning mean?
