---
name: vp-local
description: This repo's Vite+ setup, on top of the shared `vp` skill - the library build (`vp pack`), the `exports` of the npm package, a release, Node and pnpm pinned for Vite+, and the lockfile. Use before touching packages/lib/package.json, a vite.config.ts, pnpm-workspace.yaml or pnpm-lock.yaml, and before a release.
paths:
  - "**/package.json"
  - "**/vite.config.ts"
  - "pnpm-workspace.yaml"
  - "pnpm-lock.yaml"
---

# Vite+ in unary-js

The shared `vp` skill is written for an app (`dev`, `build`, `preview`, a port). This repo has
no app: `packages/lib` is a library. Ignore those rows; what replaces them is here.

## The workspace

| Package                     | `ready`                                                  | Notes                                                                |
| --------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------- |
| root                        | `vp -C packages/lib pack && vp check && vp run -r ready` | versions, the library build, format, lint, types, then each package  |
| `packages/lib`              | `vp pack && vp test`                                     | builds `dist/`, tests the sources                                    |
| `packages/unary-hackerrank` | `vp test`                                                | depends on `unary-js` (`workspace:*`): runs after it, on its `dist/` |
| `packages/maieutics`        | `vp test`                                                | no dependency on the library; `discover` is not in the gate          |

## The library build

- The root `ready` builds the library **before** `vp check`: `packages/unary-hackerrank` imports
  `unary-js` through its `exports`, that is `packages/lib/dist`. Without `dist/` (a clean clone,
  CI), the type check cannot resolve the import and every use of it fails with
  `typescript(no-unsafe-call): Unsafe call of a(n) error type typed value` (135 errors on the
  first CI run, 2026-10-10, while the gate was green on a machine that had a `dist/`).
- So a green gate is only proven from a clean tree: `rm -r packages/lib/dist` first when the
  gate or a package's `exports` changed.

- `vp -C packages/lib pack` reads the `pack` block of `packages/lib/vite.config.ts`: one entry
  (`src/index.ts`), ESM only, declarations. Output: `dist/index.mjs`, `dist/index.d.mts`.
- Declarations are written by Oxc, which needs `isolatedDeclarations` (on in
  `packages/lib/tsconfig.json`): every export carries an explicit type. Without it:
  `error: TypeScript is not installed. Please install the typescript package ... or enable
  isolatedDeclarations`. The fix is never to install `typescript`.
- An export without a type fails the build, not `vp check`:
  `TS9010: Variable must have an explicit type annotation with --isolatedDeclarations`.
  Write the signature on the `export const`.
- `package.json` `exports` points to those two files; `files` is `["dist"]`; `sideEffects` is
  `false`. A new entry point is a new `exports` key and a new `pack.entry`.

## A release

Only when the owner asks. Nothing here publishes on its own.

1. `vp run ready` green, on a clean tree.
2. Version in `packages/lib/package.json`, its section in `packages/lib/CHANGELOG.md` dated.
3. `vp -C packages/lib pm pack`: the tarball holds `dist/`, `README.md`, `LICENSE`,
   `package.json`, and no `catalog:` is left in its `package.json` (pnpm resolves them when
   packing; `npm publish` from the folder would not).
4. Try the tarball in an empty folder outside the repo: extract it into
   `node_modules/unary-js`, `import` it from a `.mjs` file, check that nothing is logged.
5. `vp -C packages/lib pm publish`, then the tag `v<version>` and the push.

## pnpm and the lockfile

- Node and pnpm are pinned once, in `devEngines` of the root `package.json`, by
  `vp env pin node@<version> pnpm@<version>`. CI's `setup-vp` reads the same pins.
- `pmOnFail: ignore` and `runtimeOnFail: ignore` in `pnpm-workspace.yaml`: pnpm neither
  switches its own version nor manages Node, so the lockfile has no `node@runtime` entry.
- `vp env current` shows both, with `Source devEngines.*`. Any other source (a version manager's
  shim ahead of `~/.vite-plus/bin`) is what `vp env doctor` flags.
- Bump: `vp env pin pnpm@<version>` with a version 3 days old, `vp install`, and commit
  `package.json` and `pnpm-lock.yaml` together.

## Dependencies

- The whole toolchain is three catalog entries in `pnpm-workspace.yaml`: `vite-plus`, `vite`
  (an alias of `@voidzero-dev/vite-plus-core`, same version) and `@types/node`. Vitest, Oxlint,
  Oxfmt and tsdown come with `vite-plus`. Bump `vite-plus` and `vite` together.
- Before a bump: `vp pm view <pkg> --json` and read `time`: the version must be 3 days old
  (`minimumReleaseAge`). `vp pm view <pkg> time.modified` is refused (`Unexpected argument`).
- The library has no runtime dependency. Keep it so.
- CI actions are pinned by commit SHA with the tag in a comment. For an annotated tag,
  `gh api repos/<owner>/<repo>/git/ref/tags/<tag>` gives the tag object, not the commit: follow
  it with `gh api repos/<owner>/<repo>/git/tags/<sha>`.

## Lint rules that shaped the code

- `max-params` is 1 everywhere, tests included: `test.each` rows are objects
  (`({ fn }) => ...`), and `Array.from({ length }, (_, i) => i)` is written
  `[...Array.from({ length }).keys()]`. The one disable is the entry point of
  `1-compare_the_triplets.ts`, whose two parameters are HackerRank's.
- `max-lines` (300) and `max-lines-per-function` (50): large test data lives in JSON files
  beside the test (`matrix-7.json`), imported `with { type: "json" }`.
- `import/max-dependencies` (10): the reason `toFixed` has its own module, `format_misc.ts`.
- `vitest/no-conditional-in-test`: a recursive function with a ternary is defined at module
  level, outside `test(...)`.
- `unicorn/no-useless-undefined` rejects a literal `undefined` argument: test `isUndefined`
  with `head<string>([])`.
- `typescript/no-confusing-void-expression` on `expect(head([]))`: an empty literal is
  `never[]`, so give the type, `head<string>([])`.
