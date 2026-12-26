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
