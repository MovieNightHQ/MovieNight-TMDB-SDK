# 07. Proxy Server

The proxy keeps the app Read Access Token on the server.

```ts
import { createTMDBProxy } from "@movienighthq/tmdb/server";

const handler = createTMDBProxy({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
  basePath: "/api/tmdb",
});
// handler: (req: Request) => Promise<Response>
```

Next.js App Router (`app/api/tmdb/[...path]/route.ts`):
```ts
import { createTMDBRoute } from "@movienighthq/tmdb/next";

export const { GET, POST, PUT, DELETE, OPTIONS } = createTMDBRoute({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
});
```

## Options
| Option | Default | Meaning |
|---|---|---|
| `accessToken` | required | App Read Access Token |
| `basePath` | `"/api/tmdb"` | Route prefix stripped before matching TMDB paths |
| `allow` | all `public` operations | Registry IDs to expose |
| `authorize(req, operation)` | none | Required if `allow` includes any `user` or `write` operation (throws otherwise) |
| `cors.origins` | `[]` | Exact allowed origins |
| `cache.ttlSeconds` | `300` | Sets `Cache-Control: public, max-age=<ttl>` on successful `public` `GET` responses |
| `rateLimit(req)` | none | Return `false` to respond with `429` |
| `fetch` | `globalThis.fetch` | Injectable `fetch` |

## Security rules
1. Matches both HTTP method and path against `ENDPOINT_REGISTRY`; anything else returns `404`.
2. Decodes pathname once and rejects `..`, `//`, backslashes, encoded slashes (`%2f`/`%5c`), full URLs, and non-numeric IDs.
3. Fixes upstream host to `https://api.themoviedb.org` with `redirect: "manual"`.
4. Drops client `Authorization`, `Cookie`, and hop-by-hop headers.
5. Forwards `x-tmdb-user-token` as upstream `Authorization` only for allowed `user` or `write` operations.
6. Strips `api_key` from query strings.
7. Sets `Cache-Control: no-store` on `user`/`write` responses and any request with `session_id`, `guest_session_id`, or `x-tmdb-user-token`.
8. Never logs query strings or tokens.
9. Enforces a 64 KB request body limit (`413 Payload too large`).

In proxy mode, `RequestOptions.accessToken` is automatically sent by the client as `x-tmdb-user-token`.

## Other servers
Fetch-based runtimes (Hono, Bun, Deno, Cloudflare Workers) can call `handler(request)` directly.
