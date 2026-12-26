# 09. Testing

Tool: Vitest with mocked `fetch`. Unit tests never call TMDB over the network.

## Test Suites (9 files, 221 tests)
- **Setup** (`tests/setup.test.ts`): package smoke test.
- **Core** (`tests/core.test.ts`): config validation, `language`/`region` defaults, dynamic headers, all error classes, retry rules, `Retry-After`, timeout, `AbortSignal`, and secret sanitization.
- **v3 & v4 Endpoints** (`tests/endpoints-task5.test.ts`, `tests/endpoints-task7.test.ts`, `tests/endpoints-task8.test.ts`): table-driven tests covering all 173 operations (152 v3 + 21 v4) asserting method, path, query, body, token, and no-retry on `write` operations.
- **Helpers & Types** (`tests/task6.test.ts`): `imageUrl`, `paginate`, `append_to_response`, and `expectTypeOf` checks for appended and nullable fields.
- **Proxy & Next.js Adapter** (`tests/proxy.test.ts`): all proxy security rules, CORS, rate limiting, `authorize`, and `createTMDBRoute`.
- **Platform & Bundle Checks** (`tests/platform.test.ts`): ESM and CJS imports from `dist/`, React Native / core bundle constraints (no Node built-ins, `Buffer`, `process.`, `URLSearchParams`, `AbortSignal.timeout`/`any`), and `"use client"` directive preservation.
- **React & TanStack Query** (`tests/react.test.tsx`): registry parity for all 173 hooks/factories, equal server/proxy keys, secret stripping, `staleTime` defaults, `skipToken`, infinite paging, and mutation invalidation / logout cleanup.

## Coverage check (`npm run check:coverage`)
`scripts/check-coverage.ts` downloads `https://developer.themoviedb.org/openapi/tmdb-api.json` and verifies 100% `method + path` parity against `ENDPOINT_REGISTRY` (152/152 v3 operations).
