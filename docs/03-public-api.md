# 03. Public API

## Create a client
```ts
// Direct mode (server only)
const tmdb = createTMDB({ accessToken: process.env.TMDB_ACCESS_TOKEN! });

// Proxy mode (web, mobile, desktop)
const tmdb = createTMDB({ baseUrl: "/api/tmdb" });
```

```ts
interface TMDBConfig {
  accessToken?: string;            // app Read Access Token
  baseUrl?: string;                // default "https://api.themoviedb.org"
  language?: string;               // e.g. "ar-EG"
  region?: string;                 // e.g. "EG"
  timeoutMs?: number;              // default 10000
  retry?: { attempts?: number; baseDelayMs?: number }; // defaults: 2 retries, 500ms
  fetch?: typeof fetch;            // injectable
  headers?: Record<string, string> | (() => Promise<Record<string, string>>);
}
```
- Creating a client with neither `accessToken` nor `baseUrl` throws.
- `language` and `region` are added only to operations that support them (`supportsLanguage` / `supportsRegion` in the registry). A per-call value overrides the client default.
- The final URL is `baseUrl` (trailing slashes removed) + TMDB path, e.g. `/3/movie/550`. Relative `baseUrl` values such as `/api/tmdb` work in browsers.
- The client exposes `config: { readonly language?: string; readonly region?: string }`.

## Calling
```ts
await tmdb.movies.details(550);
await tmdb.movies.popular({ page: 2 });
await tmdb.tvEpisodes.details(1399, 1, 1);
await tmdb.lists.addMovie(listId, { session_id, media_id: 550 });
```

```ts
interface RequestOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  retry?: false | { attempts?: number; baseDelayMs?: number };
  accessToken?: string;            // user token for this call (v4 user operations)
  headers?: Record<string, string>;
  next?: unknown;
  cache?: RequestCache;            // passed through to fetch
}
```

## Errors
Every failure rejects with a subclass of `TMDBError`:

| Class | When |
|---|---|
| `TMDBHttpError` | Non-2xx response. Has `status`, `statusCode` (TMDB `status_code`), `message` (TMDB `status_message`) |
| `TMDBAuthError` | Extends `TMDBHttpError`, HTTP 401 |
| `TMDBNotFoundError` | Extends `TMDBHttpError`, HTTP 404 |
| `TMDBRateLimitError` | Extends `TMDBHttpError`, HTTP 429. Has `retryAfterMs` when `Retry-After` is present |
| `TMDBNetworkError` | `fetch` failed |
| `TMDBTimeoutError` | Request exceeded `timeoutMs` |
| `TMDBParseError` | Response body is not valid JSON |

Caller `AbortSignal` aborts rethrow `signal.reason` unchanged. Errors never include tokens or `session_id`.

## Retry
- Applies only to `GET` operations with `access: "public"` or `access: "user"`.
- Retries on `TMDBNetworkError`, `TMDBTimeoutError`, and HTTP `429`, `500`, `502`, `503`, `504`.
- Honours `Retry-After` on 429; otherwise uses exponential backoff with jitter.
- Never retries `write` operations, including `GET` write operations (`auth.createRequestToken`, `auth.createGuestSession`, `v4.lists.clear`).

## Pagination
```ts
for await (const movie of paginate((page) => tmdb.search.movies({ query: "batman", page }), { maxPages: 5 })) {}
```
`paginate` yields items from `results` one page at a time, stopping at `total_pages`, `maxPages`, empty `results`, or page 500.

## `append_to_response`
Supported on `movies.details`, `tv.details`, `tvSeasons.details`, `tvEpisodes.details`, and `people.details`.
```ts
const m = await tmdb.movies.details(550, { append_to_response: ["credits", "videos"] });
m.credits.cast; // typed
m.videos.results;
```
- Accepts an array of literal keys and joins them with commas.
- Returns the base details type intersected with the exact appended types (including slash keys like `"watch/providers"`).
- Unknown keys are rejected by TypeScript at compile time.

## Images
```ts
imageUrl(movie.poster_path, "w500"); // string | null
```
Base URL: `https://image.tmdb.org/t/p/`. Returns `null` when `path` is `null`, `undefined`, or `""`.

| Kind | Sizes |
|---|---|
| `backdrop` | `w300`, `w780`, `w1280`, `original` |
| `logo` | `w45`, `w92`, `w154`, `w185`, `w300`, `w500`, `original` |
| `poster` | `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original` |
| `profile` | `w45`, `w185`, `h632`, `original` |
| `still` | `w92`, `w185`, `w300`, `original` |

Use `tmdb.configuration.details()` to fetch live image configuration from TMDB.
