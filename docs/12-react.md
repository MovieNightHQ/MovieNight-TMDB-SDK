# 12. React Hooks (TanStack Query v5)

Works on React web, Next.js, React Native, Electron, and Tauri.

## Entry points
| Import | Contents |
|---|---|
| `@movienighthq/tmdb/react` | `TMDBProvider`, `useTMDB`, all 173 operation hooks + infinite hooks. Preserves `"use client"` directive |
| `@movienighthq/tmdb/react/queries` | `tmdbQueries`, `tmdbMutations`, `tmdbKeys`. Server-safe (no React components) |

Optional peer dependencies: `react ^18 || ^19`, `@tanstack/react-query ^5`.

## Setup
```tsx
const tmdb = createTMDB({ baseUrl: "/api/tmdb", language: "ar-EG" });

<QueryClientProvider client={queryClient}>
  <TMDBProvider client={tmdb}>{children}</TMDBProvider>
</QueryClientProvider>
```
The app owns the `QueryClient`. `useTMDB()` throws outside `TMDBProvider`.

## Two layers
1. **Factories** (`tmdbQueries`, `tmdbMutations`) return `queryOptions` / `infiniteQueryOptions` / `UseMutationOptions`. Use them with `useSuspenseQuery`, `prefetchQuery`, or `useQueries`.
2. **Hooks** wrap `useQuery`, `useInfiniteQuery`, and `useMutation`.

```ts
const q = tmdbQueries(tmdb);
useSuspenseQuery(q.movies.details(550));

const { data } = useMoviesDetails(550, { append_to_response: ["credits"] }, { staleTime: 60_000 });
const search = useSearchMoviesInfinite({ query }, { enabled: query.length > 1 });
const rate = useMoviesRate();
rate.mutate({ movieId: 550, value: 8, session_id, userKey });
```

## Hook signature
`(...pathParams, params?, options?)`. `options` are TanStack Query options except `queryKey` and `queryFn`. Types of `data` and `error` (`TMDBError`) are inferred, including `append_to_response` and `select`.

If a required path parameter is `undefined`, the hook uses `skipToken` to skip execution.

## Query keys
```
["tmdb", userKey ?? "public", namespace, method, pathParams, params, { language, region }]
```
- `language` and `region` are the effective values (call value, else client default from `tmdb.config`).
- `baseUrl` is **not** in the key: a direct server client and a proxy browser client produce identical keys for SSR hydration.
- `session_id`, `guest_session_id`, `accessToken`, `request_token`, `password`, and `username` are stripped from keys (including `guest_session_id` path parameters).
- Every `user` query requires `userKey`, a non-secret identifier of the signed-in user.
- On logout: `auth.deleteSession` and `v4.auth.logout` remove all queries under `tmdbKeys.user(userKey)`.

## Defaults
- `retry: false` (the SDK core already handles retries).
- TanStack's `signal` is forwarded to the SDK call.
- `staleTime`: 5 minutes for `public`, 24 hours for `configuration`, `genres`, and `certifications`, `0` for `user`.
- Mutations never retry.

## Infinite queries
`initialPageParam: 1`; next page is `page + 1` while `page < total_pages` and `page < 500`.

## Invalidation after mutations
Each mutation invalidates these under the same `userKey`, then runs the caller's `onSuccess`:

| Mutation | Invalidate |
|---|---|
| `account.setFavorite` | `account.favorite*`, all `accountStates` |
| `account.setWatchlist` | `account.watchlist*`, all `accountStates` |
| `movies` / `tv` / `tvEpisodes` `rate`, `deleteRating` | that item's `accountStates`, `account.rated*`, `guestSessions.*` |
| `lists.*` | `lists.*`, `account.lists` |
| `v4.lists.*` | `v4.lists.*`, `v4.account.lists` |
| `auth.deleteSession`, `v4.auth.logout` | remove everything under `userKey` |

## Next.js server rendering
```ts
// Server Component (direct client)
await queryClient.prefetchQuery(tmdbQueries(serverTmdb).movies.details(550));
// Wrap children in <HydrationBoundary state={dehydrate(queryClient)}>
```
Ensure the server and browser clients use the same `language` and `region`.

## React Native
Wire TanStack Query's `focusManager` to `AppState` and `onlineManager` to your network library in your app; the SDK does not depend on either.
