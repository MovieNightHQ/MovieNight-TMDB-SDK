<p align="center">
  <img src="public/sdk-logo.png" alt="@movienighthq/tmdb" width="180" />
</p>

# `@movienighthq/tmdb`

Zero-dependency TypeScript SDK for the TMDB API (all **152 v3** and **21 v4** operations), with a Web-Standard server proxy, Next.js App Router adapter, and TanStack Query v5 React hooks.

## Install

- **Core / Server proxy**:
  ```bash
  npm install @movienighthq/tmdb
  ```
- **React hooks (`@movienighthq/tmdb/react`, `@movienighthq/tmdb/react/queries`)**:
  ```bash
  npm install @movienighthq/tmdb @tanstack/react-query react
  ```
- **Next.js App Router adapter (`@movienighthq/tmdb/next`)**:
  ```bash
  npm install @movienighthq/tmdb next
  ```

## Quick Start

```ts
import { createTMDB, imageUrl } from "@movienighthq/tmdb";

// Server (direct mode)
const tmdb = createTMDB({ accessToken: process.env.TMDB_ACCESS_TOKEN! });
const movie = await tmdb.movies.details(550, {
  append_to_response: ["credits", "videos"],
});
const poster = imageUrl(movie.poster_path, "w500");
```

## Documentation

- **[User Guide](guides/user-guide.md)** — Beginner step-by-step setup: TMDB token, Next.js proxy, React hooks, React Native, deployment checklist, attribution, troubleshooting, and FAQ.
- **[Developer Guide](guides/developer-guide.md)** — Full SDK reference: configuration, auth flows, namespaces, errors, retries, pagination, `append_to_response`, image URLs, React hooks, and proxy security.
- **[API Reference](guides/api-reference.md)** — Auto-generated table of all 173 methods, parameters, return types, access classes, and React hooks.

## Dependencies

`@movienighthq/tmdb` has **zero runtime `dependencies`**.

### Peer Dependencies

| Package | Version Range | Optional | Needed By |
|---|---|---|---|
| `@tanstack/react-query` | `^5` | Yes | `@movienighthq/tmdb/react`, `@movienighthq/tmdb/react/queries` |
| `next` | `>=13` | Yes | `@movienighthq/tmdb/next` |
| `react` | `^18 \|\| ^19` | Yes | `@movienighthq/tmdb/react` |

### Dev Dependencies

| Package | Version | Used For |
|---|---|---|
| `@arethetypeswrong/cli` | `^0.17.4` | Checking published TypeScript module resolution |
| `@tanstack/react-query` | `^5.66.0` | Building, type-checking, and testing React queries/hooks |
| `@testing-library/react` | `^16.3.3` | Testing React hooks in Vitest |
| `@types/node` | `^26.6.12` | Type definitions for build config, scripts, and Node tests |
| `@types/react` | `^19.0.10` | React TypeScript definitions for build, typecheck, and tests |
| `jsdom` | `^26.1.0` | DOM test environment for React hook tests |
| `openapi-typescript` | `^7.6.1` | Generating `src/types/generated/v3.d.ts` from TMDB's OpenAPI spec |
| `publint` | `^0.3.12` | Linting `package.json` exports and built distribution files |
| `react` | `^19.0.0` | Building, type-checking, and testing React hooks |
| `tsup` | `^8.4.0` | Bundling ESM, CJS, and `.d.ts`/`.d.cts` outputs |
| `tsx` | `^4.19.3` | Running TypeScript maintenance scripts (`generate`, `check:coverage`) |
| `typescript` | `^5.8.2` | Type-checking (`tsc --noEmit`) |
| `vitest` | `^3.0.8` | Unit test runner |

## Releasing

1. Update `"version"` in `package.json` and add the release notes to [CHANGELOG.md](CHANGELOG.md), then merge to `main`.
2. Create and push a GitHub Release with tag `v<version>` (for example, `v0.1.0`).
3. [`.github/workflows/publish.yml`](.github/workflows/publish.yml) verifies the tag matches `package.json`, runs `npm ci`, `npm run build`, `npm run typecheck`, and `npm test`, and publishes to npm via Trusted Publishing (OIDC) without `NPM_TOKEN`.

## Attribution

> "This product uses the TMDB API but is not endorsed or certified by TMDB."
