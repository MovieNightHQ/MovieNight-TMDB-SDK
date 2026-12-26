# 10. Build and Release

- TypeScript: `strict`, `noUncheckedIndexedAccess`.
- Bundler: `tsup` generating ESM (`.js`), CJS (`.cjs`), and declarations (`.d.ts`, `.d.cts`), preserving `"use client";` on `dist/react/index.{js,cjs}`.
- `package.json`:
  - `name`: `"@movienighthq/tmdb"`
  - `exports`: `.`, `./server`, `./next`, `./react`, `./react/queries` (with separate `import.types` and `require.types`)
  - `sideEffects: false`, `engines.node: ">=18"`, `files: ["dist"]`
  - Zero runtime `dependencies`; `react`, `@tanstack/react-query`, and `next` as optional `peerDependencies`
  - `publishConfig.access: "public"`
- Scripts:
  - `npm run build` — build ESM, CJS, and `.d.ts`/`.d.cts`
  - `npm test` — run Vitest suite
  - `npm run typecheck` — run `tsc --noEmit`
  - `npm run generate` — regenerate `src/types/generated/v3.d.ts` from TMDB's OpenAPI spec
  - `npm run check:coverage` — verify 100% v3 endpoint parity against TMDB's OpenAPI spec
- Package lint: `npx publint --strict` passes cleanly.
