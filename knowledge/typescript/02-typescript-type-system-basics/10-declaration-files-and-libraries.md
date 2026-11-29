# TypeScript Type System Basics: Declaration files and typing third-party code

## .d.ts files
Declaration files contain only types, describing JavaScript that exists elsewhere. Libraries ship their own (`"types"` in package.json, or `types` conditions in `exports`), or the community provides them via DefinitelyTyped (`npm i -D @types/lodash`). `skipLibCheck` skips checking them for speed.

## Declaring untyped modules
```ts
// types/legacy-lib.d.ts
declare module "legacy-lib" {
  export function compute(input: string): number;
}
declare module "*.svg" { const url: string; export default url; }
```
A bare `declare module "x";` types everything as `any`, a quick escape hatch.

## Global and module augmentation
Add properties to existing types through declaration merging:
```ts
declare global { interface Window { analytics: Analytics } }
declare module "express-serve-static-core" { interface Request { user?: AuthUser } }
```
The file must be a module (contain an `import` or `export {}`) for `declare global` to work, and it must be included by `tsconfig`.

## Ambient declarations
`declare const __APP_VERSION__: string;` for values injected by bundlers. `/// <reference types="vite/client" />` pulls in environment types for tools.

## Publishing a typed library
Emit declarations with `declaration: true` (or tools like tsup, `tsc -b`, API Extractor), point `exports` conditions to the right `.d.ts` files for ESM and CommonJS, and test types with `tsd`, `expect-type` or `@arethetypeswrong/cli` to check resolution problems.

## JSDoc types
JavaScript files can be type-checked with `checkJs` and JSDoc annotations (`/** @param {string} name */`), which some projects use to avoid a build step while keeping type safety.

## Interview questions
- How do you add a custom property to Express's `Request` type?
- What do you do when a dependency has no types?
- What is DefinitelyTyped?
