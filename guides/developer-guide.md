# @movienighthq/tmdb Developer Guide

## 1. What the SDK is and supported platforms

`@movienighthq/tmdb` is a zero-dependency TypeScript SDK covering the entire TMDB API: **152 v3 operations** and **21 v4 operations** (173 total). It ships both **ESM** (ECMAScript Modules) and **CJS** (CommonJS) bundles with full `.d.ts` type definitions.

The core uses only Web Standard `fetch` and `AbortController` (with `Request`, `Response`, `Headers`, and `URL` in the server proxy). It has no Node.js built-ins.

| Platform | Mode | Notes |
|---|---|---|
| Node.js 18+, Bun, Deno, Cloudflare Workers | Direct | Uses global `fetch` |
| Next.js Server Components / Route Handlers | Direct + Proxy | Pass `next` / `cache` through `RequestOptions`; use `@movienighthq/tmdb/next` for the proxy route |
| Web Browsers | Proxy | Relative `/api/tmdb` or absolute URL; cross-origin requires `cors.origins` |
| React Native | Proxy | Use an absolute `baseUrl` (e.g. `https://api.example.com/api/tmdb`) |
| Electron, Tauri | Proxy | Allow the webview origin in `cors.origins`; Tauri apps can inject Tauri's HTTP `fetch` |

**Security rule:** Never ship your TMDB **Read Access Token** (app token) in browser, mobile, or desktop client builds. Always route client traffic through the server proxy.

---

## 2. Installation and requirements

- **Node.js**: `>= 18`
- **Core & Proxy**: zero runtime dependencies.
- **React hooks** (`@movienighthq/tmdb/react`, `@movienighthq/tmdb/react/queries`): optional peer dependencies `react` (`^18 || ^19`) and `@tanstack/react-query` (`^5`).
- **Next.js adapter** (`@movienighthq/tmdb/next`): optional peer dependency `next` (`>= 13`).

```bash
npm install @movienighthq/tmdb
```

If you use the React hooks:

```bash
npm install @movienighthq/tmdb @tanstack/react-query react
```

### Entry points

| Import | Contents |
|---|---|
| `@movienighthq/tmdb` | `createTMDB`, all v3 & v4 namespaces, `paginate`, `imageUrl`, error classes, types, `ENDPOINT_REGISTRY` |
| `@movienighthq/tmdb/server` | `createTMDBProxy` (`(req: Request) => Promise<Response>`) |
| `@movienighthq/tmdb/next` | `createTMDBRoute` (Next.js App Router `{ GET, POST, PUT, DELETE, OPTIONS }`) |
| `@movienighthq/tmdb/react` | `"use client"` bundle: `TMDBProvider`, `useTMDB`, all 173 operation hooks + infinite hooks |
| `@movienighthq/tmdb/react/queries` | Server-safe factories: `tmdbQueries`, `tmdbMutations`, `tmdbKeys` |

---

## 3. Quick start: direct mode and proxy mode

From [`examples/01-direct-and-proxy.ts`](../examples/01-direct-and-proxy.ts):

```ts
import {
  TMDBAuthError,
  TMDBError,
  TMDBNotFoundError,
  TMDBRateLimitError,
  TMDBTimeoutError,
  createTMDB,
} from "@movienighthq/tmdb";

// Direct mode (server only — never expose your Read Access Token in client code)
export const serverTmdb = createTMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  language: "en-US",
  region: "US",
  timeoutMs: 10_000,
  retry: { attempts: 2, baseDelayMs: 500 },
});

// Proxy mode (safe for browsers, React Native, Electron, and Tauri)
export const clientTmdb = createTMDB({
  baseUrl: "https://example.com/api/tmdb",
  language: "en-US",
  region: "US",
});

export async function fetchMovieSafely(movieId: number) {
  const controller = new AbortController();

  try {
    return await serverTmdb.movies.details(
      movieId,
      { append_to_response: ["credits", "videos"] },
      { signal: controller.signal, timeoutMs: 5_000 },
    );
  } catch (error) {
    if (error instanceof TMDBNotFoundError) {
      return null;
    }
    if (error instanceof TMDBAuthError) {
      throw new Error("Invalid TMDB Read Access Token");
    }
    if (error instanceof TMDBRateLimitError) {
      throw new Error(`Rate limited. Retry after ${error.retryAfterMs ?? 0}ms`);
    }
    if (error instanceof TMDBTimeoutError) {
      throw new Error(`Request timed out after ${error.timeoutMs}ms`);
    }
    if (error instanceof TMDBError) {
      throw new Error(`TMDB error: ${error.message}`);
    }
    throw error;
  }
}
```

---

## 4. Configuration

`createTMDB(config)` throws if neither `accessToken` nor `baseUrl` is provided, or if no `fetch` implementation is available.

| Option | Type | Default | Description |
|---|---|---|---|
| `accessToken` | `string` | `undefined` | TMDB Read Access Token (Bearer) for direct server calls |
| `baseUrl` | `string` | `"https://api.themoviedb.org"` | Base URL (trailing slashes stripped). Use `/api/tmdb` or `https://...` in proxy mode |
| `language` | `string` | `undefined` | Default `language` query param (applied only to endpoints that support it; per-call wins) |
| `region` | `string` | `undefined` | Default `region` query param (applied only to endpoints that support it; per-call wins) |
| `timeoutMs` | `number` | `10000` | Request timeout in milliseconds |
| `retry` | `{ attempts?: number; baseDelayMs?: number }` | `{ attempts: 2, baseDelayMs: 500 }` | Retry policy for retryable `GET` operations |
| `fetch` | `typeof fetch` | `globalThis.fetch` | Custom `fetch` implementation (for tests or Tauri HTTP plugin) |
| `headers` | `Record<string, string> \| (() => Promise<Record<string, string>>)` | `undefined` | Extra headers (or async header factory) attached to every request |

The returned client exposes `tmdb.config` (`{ readonly language?: string; readonly region?: string }`).

Per-call `RequestOptions` (passed as the final argument to any method):

| Option | Type | Description |
|---|---|---|
| `signal` | `AbortSignal` | Cancels the request; aborts rethrow `signal.reason` unchanged |
| `timeoutMs` | `number` | Overrides `config.timeoutMs` for this call |
| `retry` | `false \| RetryConfig` | Disables or overrides retries for this call |
| `accessToken` | `string` | User v4 token for this call (sent as `Bearer` in direct mode, `x-tmdb-user-token` in proxy mode) |
| `headers` | `Record<string, string>` | Per-request headers |
| `next` | `unknown` | Passed through to `fetch` (Next.js App Router cache/revalidate options) |
| `cache` | `RequestCache` | Passed through to `fetch` |

---

## 5. Authentication

TMDB uses:
- **App Read Access Token**: identifies your app (`Authorization: Bearer <token>`), works for both v3 and v4, **server only**.
- **v4 User Access Token**: identifies a signed-in user for v4 endpoints; passed via `RequestOptions.accessToken`.
- **v3 `session_id`**: identifies a signed-in user for v3 `account` and `lists` endpoints; passed in the params object.
- **v3 `guest_session_id`**: temporary guest session for rating movies, TV shows, and episodes.

From [`examples/02-auth-flows.ts`](../examples/02-auth-flows.ts):

```ts
import { createTMDB } from "@movienighthq/tmdb";

const tmdb = createTMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
});

// 1. v4 user login (preferred)
export async function startV4Login(redirectTo: string) {
  const { request_token } = await tmdb.v4.auth.createRequestToken({
    redirect_to: redirectTo,
  });
  const approveUrl = `https://www.themoviedb.org/auth/access?request_token=${request_token}`;
  return { request_token, approveUrl };
}

export async function finishV4Login(approvedRequestToken: string) {
  const { access_token, account_id } = await tmdb.v4.auth.createAccessToken({
    request_token: approvedRequestToken,
  });

  // Optional: convert the v4 user token into a v3 session_id for v3 account endpoints
  const { session_id } = await tmdb.auth.createSessionFromV4Token({
    access_token,
  });

  return { access_token, account_id, session_id };
}

// 2. v3 user login
export async function startV3Login(redirectTo: string) {
  const { request_token } = await tmdb.auth.createRequestToken();
  const approveUrl = `https://www.themoviedb.org/authenticate/${request_token}?redirect_to=${encodeURIComponent(redirectTo)}`;
  return { request_token, approveUrl };
}

export async function finishV3Login(approvedRequestToken: string) {
  const { session_id } = await tmdb.auth.createSession({
    request_token: approvedRequestToken,
  });
  return session_id;
}

// 3. Guest session (for rating without an account)
export async function createGuestSession() {
  const { guest_session_id } = await tmdb.auth.createGuestSession();
  return guest_session_id;
}

// 4. Logout
export async function logoutAll(v4AccessToken: string, v3SessionId: string) {
  await tmdb.v4.auth.logout({ access_token: v4AccessToken });
  await tmdb.auth.deleteSession({ session_id: v3SessionId });
}
```

---

## 6. Namespaces and common use cases

The client exposes 25 v3 namespaces and 3 v4 namespaces under `tmdb.v4`:

- **Catalogue & Discovery**: `movies`, `tv`, `tvSeasons`, `tvEpisodes`, `tvEpisodeGroups`, `people`, `collections`, `companies`, `networks`, `keywords`, `reviews`, `credits`, `trending`, `discover`, `search`, `find`, `changes`, `watchProviders`, `genres`, `certifications`, `configuration`
- **User & Auth (v3)**: `auth`, `account`, `guestSessions`, `lists`
- **API v4**: `v4.auth`, `v4.account`, `v4.lists`

From [`examples/03-namespaces-and-helpers.ts`](../examples/03-namespaces-and-helpers.ts):

```ts
import { createTMDB, imageUrl, paginate } from "@movienighthq/tmdb";

const tmdb = createTMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  language: "en-US",
  region: "US",
});

export async function runCommonQueries(
  accountId: number,
  sessionId: string,
  v4AccountObjectId: string,
  v4UserToken: string,
) {
  // Movies with typed append_to_response
  const movie = await tmdb.movies.details(550, {
    append_to_response: ["credits", "videos", "watch/providers"],
  });
  const poster = imageUrl(movie.poster_path, "w500");
  const castCount = movie.credits.cast?.length ?? 0;
  const trailerCount = movie.videos.results?.length ?? 0;

  // TV & Episodes
  const show = await tmdb.tv.details(1399, { append_to_response: ["credits"] });
  const episode = await tmdb.tvEpisodes.details(1399, 1, 1);

  // People & Search & Discover
  const person = await tmdb.people.details(287, {
    append_to_response: ["movie_credits"],
  });
  const searchResults = await tmdb.search.movies({ query: "Inception", page: 1 });
  const discovered = await tmdb.discover.movie({
    "vote_average.gte": 8,
    sort_by: "popularity.desc",
  });

  // Pagination helper (stops at total_pages, maxPages, or page 500)
  const collectedTitles: string[] = [];
  for await (const item of paginate(
    (page) => tmdb.search.movies({ query: "Batman", page }),
    { maxPages: 2 },
  )) {
    if (item.title) collectedTitles.push(item.title);
  }

  // Account, Ratings, and v4 Lists
  await tmdb.movies.rate(550, { value: 8.5, session_id: sessionId });
  await tmdb.account.setFavorite(accountId, {
    media_type: "movie",
    media_id: 550,
    favorite: true,
    session_id: sessionId,
  });

  const v4Lists = await tmdb.v4.account.lists(
    v4AccountObjectId,
    { page: 1 },
    { accessToken: v4UserToken },
  );

  return {
    poster,
    castCount,
    trailerCount,
    showName: show.name,
    episodeName: episode.name,
    personName: person.name,
    searchCount: searchResults.results?.length ?? 0,
    discoveredCount: discovered.results?.length ?? 0,
    collectedTitles,
    v4ListsCount: v4Lists.results.length,
  };
}
```

---

## 7. Errors, retries, timeouts, and cancellation

Every failure rejects with a subclass of `TMDBError`:

| Error Class | When | Extra Properties |
|---|---|---|
| `TMDBHttpError` | Any non-2xx response | `status: number`, `statusCode: number \| undefined`, `message: string` |
| `TMDBAuthError` | HTTP `401` (extends `TMDBHttpError`) | `status: 401` |
| `TMDBNotFoundError` | HTTP `404` (extends `TMDBHttpError`) | `status: 404` |
| `TMDBRateLimitError` | HTTP `429` (extends `TMDBHttpError`) | `retryAfterMs: number \| undefined` |
| `TMDBNetworkError` | `fetch` rejected (network failure) | `cause` |
| `TMDBTimeoutError` | Request exceeded `timeoutMs` | `timeoutMs: number` |
| `TMDBParseError` | Response body was not valid JSON | `cause` |

### Retry rules
- **Only `GET` operations with `access: "public"` or `access: "user"`** are retried.
- **`write` operations are never retried automatically**, including `GET` write operations (`auth.createRequestToken`, `auth.createGuestSession`, `v4.lists.clear`).
- Retries trigger on `TMDBNetworkError`, `TMDBTimeoutError`, and HTTP `429`, `500`, `502`, `503`, `504`.
- On `429`, `Retry-After` is honoured when present; otherwise exponential backoff with jitter (`baseDelayMs * 2^attempt * (0.5..1.0)`) is used.
- Caller `AbortSignal` aborts immediately (including during backoff sleep) and rethrows `signal.reason` unchanged.

---

## 8. Pagination, `append_to_response`, and image URLs

### `paginate(fetchPage, options?)`
An `AsyncGenerator` that requests one page at a time, yields items from `results`, and stops when `page >= total_pages`, `maxPages` is reached, `results` is empty, or `page === 500`.

### `append_to_response`
Supported on `movies.details`, `tv.details`, `tvSeasons.details`, `tvEpisodes.details`, and `people.details`. Pass an array of literal keys (e.g. `["credits", "videos", "watch/providers"]`). The SDK joins them with commas and returns the base response type intersected with the exact appended sub-resource types (including slash keys like `"watch/providers"`). Unknown keys are rejected at compile time.

### `imageUrl(path, size)`
Returns `"https://image.tmdb.org/t/p/" + size + path`, or `null` when `path` is `null`, `undefined`, or `""`.

Supported sizes:
- **backdrop**: `w300`, `w780`, `w1280`, `original`
- **logo**: `w45`, `w92`, `w154`, `w185`, `w300`, `w500`, `original`
- **poster**: `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original`
- **profile**: `w45`, `w185`, `h632`, `original`
- **still**: `w92`, `w185`, `w300`, `original`

---

## 9. React hooks with TanStack Query v5

- **`@movienighthq/tmdb/react`**: `"use client"` entry point exporting `TMDBProvider`, `useTMDB`, and all 173 operation hooks (plus `*Infinite` hooks for paginated endpoints).
- **`@movienighthq/tmdb/react/queries`**: server-safe entry point exporting `tmdbQueries`, `tmdbMutations`, and `tmdbKeys`.

### Key design rules
- **Query keys**: `["tmdb", userKey ?? "public", namespace, method, pathParams, params, { language, region }]`.
  - `baseUrl` is excluded so direct server clients and proxy browser clients produce identical keys for SSR hydration.
  - Secrets (`session_id`, `guest_session_id`, `accessToken`, `request_token`, `password`, `username`) are stripped from keys.
  - `user` queries require `userKey` in params.
- **Defaults**: `retry: false` (because the SDK handles retries), `staleTime` = 5 minutes for `public`, 24 hours for `configuration`/`genres`/`certifications`, 0 for `user`.
- **`skipToken`**: when a required path parameter (e.g. `movieId`) is `undefined`, hooks automatically skip execution.
- **Invalidation**: mutations automatically invalidate related queries under the same `userKey` (favorites, watchlist, ratings, `accountStates`, lists) and `auth.deleteSession` / `v4.auth.logout` remove all queries under `userKey`.

From [`examples/05-react-hooks.tsx`](../examples/05-react-hooks.tsx):

```tsx
import {
  HydrationBoundary,
  QueryClient,
  QueryClientProvider,
  dehydrate,
} from "@tanstack/react-query";
import { createTMDB, imageUrl } from "@movienighthq/tmdb";
import {
  TMDBProvider,
  useMoviesDetails,
  useMoviesRate,
  useSearchMoviesInfinite,
} from "@movienighthq/tmdb/react";
import { tmdbQueries } from "@movienighthq/tmdb/react/queries";
import { useState, type ReactNode } from "react";

// Browser proxy client (no app token!)
const browserTmdb = createTMDB({
  baseUrl: "/api/tmdb",
  language: "en-US",
  region: "US",
});

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TMDBProvider client={browserTmdb}>{children}</TMDBProvider>
    </QueryClientProvider>
  );
}

export function MovieDetailCard({ movieId }: { movieId: number }) {
  const { data, isLoading, error } = useMoviesDetails(movieId, {
    append_to_response: ["credits"],
  });
  const rateMovie = useMoviesRate();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return null;

  const poster = imageUrl(data.poster_path, "w500");

  return (
    <div>
      <h1>{data.title}</h1>
      {poster ? <img src={poster} alt={data.title ?? "Poster"} /> : null}
      <button
        type="button"
        onClick={() =>
          rateMovie.mutate({
            movieId,
            value: 8,
            session_id: "USER_SESSION_ID",
            userKey: "user-123",
          })
        }
      >
        Rate 8/10
      </button>
    </div>
  );
}

export function InfiniteMovieSearch({ query }: { query: string }) {
  const search = useSearchMoviesInfinite(
    { query },
    { enabled: query.trim().length > 1 },
  );

  return (
    <div>
      {search.data?.pages.flatMap((p) => p.results ?? []).map((movie) => (
        <div key={movie.id}>{movie.title}</div>
      ))}
      {search.hasNextPage ? (
        <button type="button" onClick={() => search.fetchNextPage()}>
          Load more
        </button>
      ) : null}
    </div>
  );
}

// Next.js Server Component prefetch + dehydration
export async function prefetchMoviePage(movieId: number) {
  const serverTmdb = createTMDB({
    accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
    language: "en-US",
    region: "US",
  });
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(tmdbQueries(serverTmdb).movies.details(movieId));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovieDetailCard movieId={movieId} />
    </HydrationBoundary>
  );
}
```

---

## 10. Proxy setup

`createTMDBProxy` (`@movienighthq/tmdb/server`) and `createTMDBRoute` (`@movienighthq/tmdb/next`) keep your Read Access Token on the server.

From [`examples/04-next-proxy-route.ts`](../examples/04-next-proxy-route.ts):

```ts
import { createTMDBRoute } from "@movienighthq/tmdb/next";
import { createTMDBProxy } from "@movienighthq/tmdb/server";

// Minimal Next.js App Router route: app/api/tmdb/[...path]/route.ts
export const { GET, POST, PUT, DELETE, OPTIONS } = createTMDBRoute({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  basePath: "/api/tmdb",
  cors: {
    origins: ["https://movienight.example.com"],
  },
  cache: {
    ttlSeconds: 300,
  },
  rateLimit: async (_req) => {
    // Return false to respond with 429 Too Many Requests
    return true;
  },
});

// Advanced Web-Standard proxy (Hono, Bun, Deno, Cloudflare Workers)
// Exposes user/write operations with a mandatory authorize callback.
export const customProxyHandler = createTMDBProxy({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  basePath: "/api/tmdb",
  allow: [
    "movies.popular",
    "movies.details",
    "search.movies",
    "v4.account.lists",
    "movies.rate",
  ],
  authorize: async (req, operation) => {
    if (operation.access === "public") return true;
    return req.headers.get("x-app-session") !== null;
  },
  cors: {
    origins: ["https://movienight.example.com"],
  },
});
```

### Security protections built into the proxy
1. Matches both HTTP method and path against `ENDPOINT_REGISTRY` (returns `404` otherwise).
2. Decodes pathname once and rejects `..`, `//`, backslashes, encoded slashes (`%2f`/`%5c`), full URLs, and non-numeric IDs.
3. Fixes upstream origin to `https://api.themoviedb.org` with `redirect: "manual"`.
4. Drops client `Authorization`, `Cookie`, and hop-by-hop headers.
5. Uses `x-tmdb-user-token` as upstream `Authorization` only for allowed `user` or `write` operations.
6. Strips `api_key` from query strings.
7. Sets `Cache-Control: no-store` on all `user`, `write`, or session/token-bearing requests, and `public, max-age=<ttlSeconds>` on successful `public` `GET` responses.
8. Enforces a 64 KB request body limit (`413 Payload too large`).
9. Requires `authorize` whenever `allow` includes any `user` or `write` operation (throws at startup otherwise).

---

## 11. Platform notes

- **Web**: Use `baseUrl: "/api/tmdb"` (same-origin) or an absolute proxy URL with `cors.origins` configured.
- **React Native**: Use an absolute `baseUrl` (`https://your-domain.com/api/tmdb`). Wire TanStack Query's `focusManager` to `AppState` and `onlineManager` to your network library in your app. See [`examples/06-react-native-client.ts`](../examples/06-react-native-client.ts).
- **Electron / Tauri**: Add your app's webview origin to `cors.origins`. Tauri apps may pass Tauri's HTTP `fetch` into `createTMDB({ baseUrl, fetch })`.

---

## 12. Full API reference

See the auto-generated [API Reference](./api-reference.md) for every method's parameters, return type, access class, and React hook.
