# Testing various package-local import shorthand methods

This repo is a substrate for testing various methods for providing package-local import path shorthands, in a TS context, viz. most DX vectors:

- TS Language Server
- Type-checking (e.g. `tsc` CLI)
- Linting (ESLint + TypeScript-ESLint + eslint-plugin-import)
- Transpiling (tsc)
- Testing (Vitest)
- Bundling local package (Vite, Webpack)
- Bundling with such a package as node_modules dependency (Vite, Webpack)

It also explores what kind of path suffix shorthands are possible (e.g. do we need extensions in the paths? In the aliases? Can we use Node-style resolution over directories and `index` files?)

This has a `main` branch using plain relative paths assuming Node-style / `tsc` `bundler` mode resolution is available, which works across the board.

- `package-a` is the "core package" possibly using import shorthands.
- `package-b` acts as a consumer of package A, which is particularly important when bundling package A as a dependency.

You'll then find variations of import path shorthand strategies within package A in dedicated branches:

- `ts-paths` uses TS Config `paths` aliases
- `esm-src` uses native ESM `imports` aliases within `package.json`, that target the source code (`src/`, which is included in the packaged version too for nicer Go-To-Definition by consumers)
- `esm-dist` uses native ESM `imports` alaises within `package.json`, that target the transpiled code (`dist/`, so that would require that the package is indeed built, even within a monorepo, for some of the tooling to work on the consumer side, say in package B).

## Current key takeaways

- Plain relative paths always work (and if you `tsc-alias` before shipping your package, they can even leverage Node-style resolution ergonomics whilst retaining ESM semantics)
- TS Config `paths` aliases can also work across the board at the cost of considerable tooling setup within the package, and possibly within consumer code in the same monorepo.
- ESM `imports` aliases, alas, would need dynamic rewriting pre-shipping to work efficiently in a monorepo situation (but if you're just using unshipped packages that all end up bundled together instead of published to a registry, they work fine OOB).
