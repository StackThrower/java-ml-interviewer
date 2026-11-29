# JavaScript Fundamentals and the Event Loop: ES modules and CommonJS

## CommonJS
Node's original module system: `require()` loads synchronously at runtime and `module.exports` defines the API. Modules are cached after the first load. Because `require` is a function call, it can be conditional or dynamic, which makes static analysis and tree shaking hard.

## ES modules (ESM)
The standard: `import` / `export`, statically analyzable, asynchronous loading, strict mode by default, top-level `await`, and live bindings (importers see updated values of exported `let` variables). Default exports versus named exports: named exports improve refactoring and tree shaking. Dynamic `import()` returns a promise and enables code splitting and lazy loading.

## Node interop
Node treats `.mjs` and files in packages with `"type": "module"` as ESM, and `.cjs` as CommonJS. ESM can import CommonJS (as a default export, with best-effort named exports). Requiring ESM from CommonJS used to be impossible, but `require(esm)` is supported in modern Node (enabled by default since Node 22.12/20.19) for modules without top-level await. ESM has no `__dirname`; use `import.meta.dirname` / `import.meta.filename` (Node 20.11+) or `fileURLToPath(import.meta.url)`.

## package.json exports
The `exports` field defines a package's public entry points and conditional exports (`import`, `require`, `types`, `browser`, `node`), and blocks deep imports into internals. Dual packages that ship both formats risk the "dual package hazard" (two copies of state).

## TypeScript configuration
`"module": "NodeNext"` and `"moduleResolution": "NodeNext"` for Node projects (requires explicit file extensions in relative imports, written as `.js` even in `.ts` files); `"moduleResolution": "bundler"` for apps built with Vite or webpack. `verbatimModuleSyntax` keeps `import type` explicit so type-only imports are erased predictably.

## Tree shaking
Bundlers remove unused exports from ESM. Side-effectful modules (`"sideEffects": false` in package.json declares none) and CommonJS limit it.

## Interview questions
- What are the main differences between CommonJS and ESM?
- What does the `exports` field do?
- Why must relative imports end with `.js` under `NodeNext`?
