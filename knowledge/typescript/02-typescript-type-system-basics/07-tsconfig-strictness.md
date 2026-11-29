# TypeScript Type System Basics: tsconfig and strict mode

## strict
`"strict": true` enables a family of checks: `strictNullChecks` (null and undefined aren't assignable to other types), `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization` (class fields must be initialized), `noImplicitThis`, `alwaysStrict`, and `useUnknownInCatchVariables`. New projects should always enable it.

## Extra safety flags
- `noUncheckedIndexedAccess`: `arr[i]` and `record[key]` include `undefined`, which catches out-of-bounds bugs.
- `exactOptionalPropertyTypes`: `x?: string` means "absent", not "may be explicitly `undefined`".
- `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noImplicitOverride` (requires the `override` keyword).
- `noUnusedLocals`, `noUnusedParameters` (or leave to the linter).

## Module and target settings
`target` controls emitted syntax (ES2022+ for modern Node). `module`/`moduleResolution`: `NodeNext` for Node, `bundler` for Vite or webpack apps. `lib` controls available built-in types (`DOM`, `ES2023`). `isolatedModules` and `verbatimModuleSyntax` ensure each file can be compiled alone, which is required by esbuild, SWC and Babel. `erasableSyntaxOnly` (5.8) forbids syntax that needs code generation (enums, namespaces, parameter properties), matching Node's built-in type stripping.

## Project structure
`skipLibCheck: true` speeds builds by not checking `.d.ts` files in `node_modules`. Project references (`composite`, `references`, `tsc -b`) split monorepos into incrementally built packages. `declaration` and `declarationMap` emit types for libraries. `paths` aliases need matching configuration in the bundler or runtime.

## Migrating a JavaScript codebase
Start with `allowJs` and `checkJs` (or JSDoc types), convert files incrementally, enable `strict` per project or use `// @ts-expect-error` with explanations, and ratchet up strictness over time.

## Compiler vs build tools
`tsc` both type-checks and emits. Many builds use esbuild, SWC or Vite to strip types quickly and run `tsc --noEmit` separately in CI for type checking.

## Interview questions
- What does `strict` include?
- Why enable `noUncheckedIndexedAccess`?
- Why do fast transpilers need `isolatedModules`?
