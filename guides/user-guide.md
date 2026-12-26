# @movienighthq/tmdb User Guide (Step-by-Step)

This guide walks you through setting up `@movienighthq/tmdb` from scratch, building a small Next.js app, connecting a React Native app to the same backend proxy, and deploying safely.

---

## 1. Create a TMDB account and get your Read Access Token

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/).
2. Go to **Settings -> API** and request an API key (choose **Developer** for personal or non-commercial projects).
3. Copy your **API Read Access Token** (a long JWT-like string used as a Bearer token).

> **Important:** You need the **API Read Access Token**, not the short v3 `api_key`.

---

## 2. Create a project and install the SDK

Create a Next.js app (or use an existing one) and install `@movienighthq/tmdb` along with React Query:

```bash
npx create-next-app@latest my-movie-app
cd my-movie-app
npm install @movienighthq/tmdb @tanstack/react-query
```

- **Next.js** handles both your frontend pages and your backend API proxy.
- **TanStack Query** (`@tanstack/react-query`) manages loading states, caching, and pagination for the SDK's React hooks.

---

## 3. Store the token safely in environment variables

Never paste your Read Access Token directly into source code, and **never** prefix it with `NEXT_PUBLIC_` or `EXPO_PUBLIC_` (those prefixes expose variables to users' browsers and mobile apps).

Create a `.env.local` file in the root of your Next.js project:

```env
TMDB_ACCESS_TOKEN=YOUR_TMDB_READ_ACCESS_TOKEN
```

Make sure `.env.local` is in `.gitignore` so it is never committed to Git.

---

## 4. Build a working Next.js example

### Step 4.1: Add the API proxy route

A **proxy** is a small server endpoint in your own app. Your browser or mobile app calls `/api/tmdb/...`, and your server attaches `TMDB_ACCESS_TOKEN` before forwarding the request to TMDB.

Create `app/api/tmdb/[...path]/route.ts` (adapted from [`examples/04-next-proxy-route.ts`](../examples/04-next-proxy-route.ts)):

```ts
import { createTMDBRoute } from "@movienighthq/tmdb/next";

export const { GET, POST, PUT, DELETE, OPTIONS } = createTMDBRoute({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
  basePath: "/api/tmdb",
  cors: {
    origins: ["https://movienight.example.com"],
  },
  cache: {
    ttlSeconds: 300,
  },
  rateLimit: async (_req) => {
    return true;
  },
});
```

### Step 4.2: Set up the Provider

Wrap your app with `QueryClientProvider` and `TMDBProvider` using **proxy mode** (`baseUrl: "/api/tmdb"`, no token).

From [`examples/05-react-hooks.tsx`](../examples/05-react-hooks.tsx):

```tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createTMDB } from "@movienighthq/tmdb";
import { TMDBProvider } from "@movienighthq/tmdb/react";
import { useState, type ReactNode } from "react";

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
```

### Step 4.3: Popular movies, search, and movie details

Use the generated hooks in your client components:
- `useSearchMoviesInfinite` for search with "Load more" pagination.
- `useMoviesDetails` with `append_to_response: ["credits"]` for movie details.
- `imageUrl(path, "w500")` to build full poster URLs.

From [`examples/05-react-hooks.tsx`](../examples/05-react-hooks.tsx):

```tsx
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
```

---

## 5. Use the same proxy from a React Native app

Mobile apps cannot use a relative path like `/api/tmdb`. Point `baseUrl` to the full HTTPS URL of your deployed Next.js proxy.

From [`examples/06-react-native-client.ts`](../examples/06-react-native-client.ts):

```ts
import { createTMDB, imageUrl } from "@movienighthq/tmdb";

// In React Native, always use an absolute baseUrl pointing to your proxy server.
export const mobileTmdb = createTMDB({
  baseUrl: "https://api.example.com/api/tmdb",
  language: "en-US",
  region: "US",
});

export async function loadPopularMoviesForMobile() {
  const page = await mobileTmdb.movies.popular({ page: 1 });
  return (page.results ?? []).map((movie) => ({
    id: movie.id,
    title: movie.title ?? "Untitled",
    posterUrl: imageUrl(movie.poster_path, "w342"),
  }));
}
```

---

## 6. Deploy with a security checklist

Before going live:
- [ ] `TMDB_ACCESS_TOKEN` is stored only in server environment variables (never in `NEXT_PUBLIC_*`, `EXPO_PUBLIC_*`, or client bundles).
- [ ] `cors.origins` in `createTMDBRoute` / `createTMDBProxy` lists only your own frontend origins (avoid `"*"`).
- [ ] `rateLimit` is implemented in your proxy to prevent abuse of your public proxy endpoint.
- [ ] If you add any `user` or `write` operations to `allow`, `authorize(req, operation)` verifies the caller's session.

---

## 7. Required TMDB attribution and commercial use

From TMDB's FAQ:
- **Free for non-commercial use** with attribution. If your app's primary purpose is earning revenue, you need a commercial license from TMDB.
- **In-app credit required**: Your app (not only its README) must display the following notice in an About or Credits section:
  > "This product uses the TMDB API but is not endorsed or certified by TMDB."
- **TMDB Logo**: Show an approved TMDB logo, less prominent than your own app logo, without changing its colors or aspect ratio.
- Review TMDB's full [API Terms of Use](https://www.themoviedb.org/api-terms-of-use) before release.

---

## 8. Troubleshooting

- **`401 Unauthorized` (`TMDBAuthError`)**: Your `TMDB_ACCESS_TOKEN` is missing, expired, or you used the short v3 `api_key` instead of the Read Access Token.
- **`404 Not Found` (`TMDBNotFoundError`)**: Either the movie/TV ID does not exist on TMDB, or your proxy blocked an endpoint that is not in `allow` (the proxy returns `404` for disallowed or `user`/`write` routes by default).
- **`429 Too Many Requests` (`TMDBRateLimitError`)**: You hit TMDB's rate limit or your own proxy's `rateLimit`. The SDK automatically retries `GET` `public`/`user` requests and respects `Retry-After`.
- **CORS errors in the browser / Electron / Tauri**: Add your exact frontend origin (e.g. `https://app.example.com`) to `cors.origins` in `createTMDBProxy` / `createTMDBRoute`.
- **Missing environment variables**: Verify `.env.local` exists, is named `TMDB_ACCESS_TOKEN`, and restart your dev server after editing it.
- **React Native issues**: Ensure `baseUrl` is an absolute `https://` URL (or your local machine's LAN IP during development, not `localhost` on a physical device).

---

## 9. FAQ

- **Can I use the SDK without React?**
  Yes. Import `createTMDB` from `@movienighthq/tmdb` in any JavaScript or TypeScript environment (Node.js, Bun, Deno, Workers, browsers).
- **Why does my proxy return 404 for `account` or `rate` endpoints?**
  By default, the proxy only exposes `public` read-only endpoints. To expose `user` or `write` endpoints, pass them in `allow` and provide an `authorize` function.
- **Does the SDK store user sessions or tokens?**
  No. Your app is responsible for storing `session_id` or v4 user tokens (e.g., HttpOnly cookies on web, secure storage on mobile/desktop).
