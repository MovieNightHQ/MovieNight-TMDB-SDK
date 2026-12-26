# Contributing to `@movienighthq/tmdb`

Thank you for contributing!

## Setup

```bash
npm install
```

## Useful Scripts

- `npm run build` — Build ESM, CJS, and TypeScript declarations into `dist/`
- `npm run typecheck` — Type-check `src/`, `scripts/`, and `tests/`
- `npx tsc -p tsconfig.examples.json --noEmit` — Type-check `examples/` against `dist/`
- `npm test` — Run all Vitest unit tests (mocked `fetch`, no live TMDB calls)
- `npm run check:coverage` — Verify 100% v3 endpoint parity against TMDB's OpenAPI spec
- `npm run generate` — Regenerate `src/types/generated/v3.d.ts` from TMDB's OpenAPI spec
- `npx publint --strict` — Validate `package.json` exports and built files

## Guidelines

- Keep zero runtime dependencies in `package.json`.
- Never commit real TMDB tokens, `session_id` values, or `.env` files.
- Never import Node.js built-ins in `src/` (core and proxy use Web Standard APIs only).
- Ensure `npm run build`, `npm run typecheck`, `npm test`, and `npx publint --strict` pass before opening a pull request.
