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
