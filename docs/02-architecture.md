# 02. Architecture

## Principle
The core knows nothing about the host platform. It uses only Web Standard `fetch` and `AbortController` (plus `Request`, `Response`, `Headers`, and `URL` in the server proxy).

## Entry points
| Import | Contents | Dependencies / Globals |
|---|---|---|
| `@movienighthq/tmdb` | client, namespaces, errors, `paginate`, `imageUrl`, types, `ENDPOINT_REGISTRY` | `fetch`, `AbortController` |
| `@movienighthq/tmdb/server` | `createTMDBProxy` | `Request`, `Response`, `Headers`, `URL` |
| `@movienighthq/tmdb/next` | `createTMDBRoute` (Next.js App Router adapter) | `@movienighthq/tmdb/server` |
| `@movienighthq/tmdb/react` | `"use client"` `TMDBProvider`, `useTMDB`, all hooks | `react`, `@tanstack/react-query` |
| `@movienighthq/tmdb/react/queries` | `tmdbQueries`, `tmdbMutations`, `tmdbKeys` | `@tanstack/react-query` |

No entry point imports Node.js built-ins. `react`, `@tanstack/react-query`, and `next` are optional peer dependencies.

## Layout
```
src/
  index.ts
  client.ts            createTMDB
  images.ts            imageUrl
  core/
    request.ts         URL building, headers, fetch, timeout
    errors.ts          TMDBError hierarchy
    retry.ts           backoff and retry rules
    paginate.ts        paginate async generator
  endpoints/
    registry.ts        single source of truth: id, version, method, path, access
    helpers.ts         path parameter interpolation and endpoint calls
    v3/<namespace>.ts
    v4/<namespace>.ts
  types/
    generated/v3.d.ts  generated from TMDB OpenAPI spec
    overrides.ts       nullable field and image path overrides
    append.ts          typed append_to_response maps
    v4.ts              v4 request/response types
  server/proxy.ts      createTMDBProxy
  next/index.ts        createTMDBRoute
  react/{index,provider,queries,mutations,keys,hooks}.ts(x)
scripts/
  generate-types.ts
  generate-react.ts
  generate-docs.ts
  check-coverage.ts
guides/
  user-guide.md
  developer-guide.md
  api-reference.md
examples/
tests/
```

## Request flow
namespace method -> `callEndpoint` -> `request({ method, path, query, body, access, options })` -> build URL -> add headers -> `fetch` -> retry if allowed -> parse JSON -> return, or throw `TMDBError`.

## Endpoint registry
`src/endpoints/registry.ts` (`ENDPOINT_REGISTRY`) is the single source of truth for path, HTTP method, and access class (`public`, `user`, `write`). The client, proxy allow-list, React generators, API reference generator, and coverage check all read from it. Access is never derived from HTTP method because some `GET` endpoints are `write` (e.g. `auth.createRequestToken`, `auth.createGuestSession`, `v4.lists.clear`).

## Naming
TMDB parameter and field names are preserved (`poster_path`, `vote_average.gte`). SDK namespace and method names are `camelCase`.
