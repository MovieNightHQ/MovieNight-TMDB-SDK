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
