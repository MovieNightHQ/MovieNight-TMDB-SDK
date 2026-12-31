![@movienighthq/tmdb](https://raw.githubusercontent.com/MovieNightHQ/MovieNight-TMDB-SDK/main/public/sdk-banner.jpg)

# `@movienighthq/tmdb`

[![npm version](https://img.shields.io/npm/v/@movienighthq/tmdb?color=dc2626&label=npm)](https://www.npmjs.com/package/@movienighthq/tmdb)
[![License: MIT](https://img.shields.io/badge/license-MIT-zinc)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-emerald)](package.json)
[![Docs Portal](https://img.shields.io/badge/docs-movienight--sdk--docs.pages.dev-dc2626)](https://movienight-sdk-docs.pages.dev)

Zero-dependency TypeScript SDK for the TMDB API (all **152 v3** and **21 v4** operations), built by **[MovieNightHQ](https://github.com/MovieNightHQ)** with a Web-Standard server proxy, Next.js App Router adapter, and TanStack Query v5 React hooks.

- **Interactive Docs & Live Playground:** [movienight-sdk-docs.pages.dev](https://movienight-sdk-docs.pages.dev)
- **API & Hooks Explorer (173 Endpoints):** [movienight-sdk-docs.pages.dev/explorer](https://movienight-sdk-docs.pages.dev/explorer)
- **Community & Support:** [Discord](https://discord.gg/EwZxHW2Jyh) • [GitHub Issues](https://github.com/MovieNightHQ/MovieNight-TMDB-SDK/issues)

---

## Features

- **173 Spec-Verified Endpoints:** All 152 TMDB v3 endpoints generated from TMDB's OpenAPI schema plus all 21 v4 auth, account, and list operations.
- **Typed `append_to_response`:** Pass `append_to_response: ["credits", "videos", "watch/providers"]` and get full TypeScript inference on the merged response—including slash keys.
- **Zero Runtime Dependencies:** Built purely on Web Standards (`fetch`, `AbortController`, `Request`, `Response`)—works in Node.js 18+, Next.js, Vite, React Native, Cloudflare Workers, Bun, and Deno.
- **Hardened Server Proxy & Next.js Adapter:** Keep `TMDB_ACCESS_TOKEN` off the browser/mobile client with allow-lists, `authorize()`, CORS, rate limiting, and caching.
- **TanStack Query v5 Integration:** 173 hooks + 58 infinite-scroll hooks, `skipToken` support, secret-free query keys, automatic mutation invalidation, and SSR-safe query factories.
- **Built-in Resilience & Helpers:** Automatic retries with `Retry-After` on safe `GET` requests, `AbortController` timeouts, typed `TMDBError` classes, `paginate()` async generator, and null-safe `imageUrl()`.

---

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

---

## Entry Points

| Import Path | Purpose |
|---|---|
| `@movienighthq/tmdb` | Core client (`createTMDB`), namespaces, `paginate`, `imageUrl`, and `TMDBError` classes |
| `@movienighthq/tmdb/server` | Web-Standard `createTMDBProxy` handler for Node, Cloudflare Workers, Bun, or Deno |
| `@movienighthq/tmdb/next` | Next.js App Router `createTMDBRoute` handler (`GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`) |
| `@movienighthq/tmdb/react` | `TMDBProvider`, `useTMDB`, and 173 + 58 TanStack Query v5 React hooks |
| `@movienighthq/tmdb/react/queries` | SSR-safe `tmdbQueries`, `tmdbMutations`, and `tmdbKeys` factories |

---

## Quick Start

### 1. Server / Direct Mode

```ts
import { createTMDB, imageUrl } from "@movienighthq/tmdb";

const tmdb = createTMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
  language: "en-US",
  region: "US",
});

const movie = await tmdb.movies.details(550, {
  append_to_response: ["credits", "videos"],
});

const cast = movie.credits.cast; // fully typed
const poster = imageUrl(movie.poster_path, "w500"); // string | null
```

### 2. Next.js App Router Proxy (`/next`)

Never expose `TMDB_ACCESS_TOKEN` to the browser. Mount the built-in proxy route in `app/api/tmdb/[...path]/route.ts`:

```ts
import { createTMDBRoute } from "@movienighthq/tmdb/next";

export const { GET, POST, PUT, DELETE, OPTIONS } = createTMDBRoute({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
  basePath: "/api/tmdb",
  cache: { ttlSeconds: 300 },
});
```

Then point your browser or React Native client to the proxy:

```ts
import { createTMDB } from "@movienighthq/tmdb";

export const tmdb = createTMDB({ baseUrl: "/api/tmdb" });
```

### 3. React + TanStack Query v5 (`/react`)

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TMDBProvider, useMoviesDetails, useMoviesPopularInfinite } from "@movienighthq/tmdb/react";

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TMDBProvider client={{ baseUrl: "/api/tmdb" }}>
        <MovieView id={550} />
      </TMDBProvider>
    </QueryClientProvider>
  );
}

function MovieView({ id }: { id: number }) {
  const { data, isLoading } = useMoviesDetails(id, {
    append_to_response: ["credits"],
  });
  if (isLoading || !data) return <p>Loading...</p>;
  return <h1>{data.title}</h1>;
}
```

### 4. Next.js SSR Prefetch (`/react/queries`)

```tsx
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { createTMDB } from "@movienighthq/tmdb";
import { tmdbQueries } from "@movienighthq/tmdb/react/queries";

const serverTmdb = createTMDB({ accessToken: process.env.TMDB_ACCESS_TOKEN! });

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(tmdbQueries(serverTmdb).movies.details(Number(id)));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* Client components using useMoviesDetails(Number(id)) hydrate immediately */}
    </HydrationBoundary>
  );
}
```

---

## Usage Patterns

| Pattern | Import From | Best For |
|---|---|---|
| **SDK Call** | `@movienighthq/tmdb` | Servers, Next.js Server Components, scripts, or plain React `useEffect` |
| **React Hook** | `@movienighthq/tmdb/react` | Pre-built TanStack Query v5 `useQuery` / `useMutation` hooks (173 ops) |
| **Infinite Hook** | `@movienighthq/tmdb/react` | Pre-built `useInfiniteQuery` hooks for the 58 paginated endpoints |
| **Query Factory** | `@movienighthq/tmdb/react/queries` | Next.js SSR (`prefetchQuery`), `useSuspenseQuery`, and `useQueries` |

---

## Helpers & Error Handling

### Pagination (`paginate`)

Async generator that yields items across pages and stops cleanly at `total_pages`, `maxPages`, or TMDB's 500-page limit:

```ts
import { paginate } from "@movienighthq/tmdb";

for await (const movie of paginate(
  (page) => tmdb.search.movies({ query: "batman", page }),
  { maxPages: 3 },
)) {
  console.log(movie.title);
}
```

### Typed Errors

Every failed request throws a specific `TMDBError` subclass so you can handle failures cleanly:

- `TMDBAuthError` (401)
- `TMDBNotFoundError` (404)
- `TMDBRateLimitError` (429 — exposes `retryAfterMs`)
- `TMDBTimeoutError`, `TMDBNetworkError`, `TMDBParseError`

---

## Documentation

- **[Interactive Docs Portal](https://movienight-sdk-docs.pages.dev)** — Guides, live TMDB playground, `imageUrl()` tester, and `paginate()` simulator.
- **[User Guide](guides/user-guide.md)** — Beginner step-by-step setup: TMDB token, Next.js proxy, React hooks, React Native, deployment checklist, attribution, troubleshooting, and FAQ.
- **[Developer Guide](guides/developer-guide.md)** — Full SDK reference: configuration, auth flows, namespaces, errors, retries, pagination, `append_to_response`, image URLs, React hooks, and proxy security.
- **[API Reference](guides/api-reference.md)** — Auto-generated table of all 173 methods, parameters, return types, access classes, and React hooks.

---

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

---

## Releasing

1. Update `"version"` in `package.json` and add the release notes to [CHANGELOG.md](CHANGELOG.md), then merge to `main`.
2. Create and push a GitHub Release with tag `v<version>` (for example, `v0.1.0`).
3. [`.github/workflows/publish.yml`](.github/workflows/publish.yml) verifies the tag matches `package.json`, runs `npm ci`, `npm run build`, `npm run typecheck`, and `npm test`, and publishes to npm via Trusted Publishing (OIDC) without `NPM_TOKEN`.

---

## Community & License

- **Discord:** [Join MovieNightHQ](https://discord.gg/EwZxHW2Jyh)
- **License:** [MIT](LICENSE) © 2026 MovieNightHQ

## Attribution

> "This product uses the TMDB API but is not endorsed or certified by TMDB."
