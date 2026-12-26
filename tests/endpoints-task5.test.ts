import { describe, expect, it, vi } from "vitest";
import { type TMDBClient, createTMDB } from "../src/index.js";

interface OperationCase {
  id: string;
  call: (tmdb: TMDBClient) => Promise<unknown>;
  expectedMethod: "GET" | "POST" | "DELETE";
  expectedPath: string;
  expectedQuery?: string;
  expectedBody?: unknown;
}

const CASES: OperationCase[] = [
  // movies (23)
  { id: "movies.latest", call: (t) => t.movies.latest(), expectedMethod: "GET", expectedPath: "/3/movie/latest" },
  { id: "movies.nowPlaying", call: (t) => t.movies.nowPlaying({ page: 2 }), expectedMethod: "GET", expectedPath: "/3/movie/now_playing", expectedQuery: "page=2" },
  { id: "movies.popular", call: (t) => t.movies.popular({ page: 1 }), expectedMethod: "GET", expectedPath: "/3/movie/popular", expectedQuery: "page=1" },
  { id: "movies.topRated", call: (t) => t.movies.topRated({ region: "US" }), expectedMethod: "GET", expectedPath: "/3/movie/top_rated", expectedQuery: "region=US" },
  { id: "movies.upcoming", call: (t) => t.movies.upcoming(), expectedMethod: "GET", expectedPath: "/3/movie/upcoming" },
  { id: "movies.details", call: (t) => t.movies.details(550, { language: "en-US" }), expectedMethod: "GET", expectedPath: "/3/movie/550", expectedQuery: "language=en-US" },
  { id: "movies.accountStates", call: (t) => t.movies.accountStates(550, { session_id: "s1" }), expectedMethod: "GET", expectedPath: "/3/movie/550/account_states", expectedQuery: "session_id=s1" },
  { id: "movies.alternativeTitles", call: (t) => t.movies.alternativeTitles(550, { country: "US" }), expectedMethod: "GET", expectedPath: "/3/movie/550/alternative_titles", expectedQuery: "country=US" },
  { id: "movies.changes", call: (t) => t.movies.changes(550, { page: 1 }), expectedMethod: "GET", expectedPath: "/3/movie/550/changes", expectedQuery: "page=1" },
  { id: "movies.credits", call: (t) => t.movies.credits(550), expectedMethod: "GET", expectedPath: "/3/movie/550/credits" },
  { id: "movies.externalIds", call: (t) => t.movies.externalIds(550), expectedMethod: "GET", expectedPath: "/3/movie/550/external_ids" },
  { id: "movies.images", call: (t) => t.movies.images(550), expectedMethod: "GET", expectedPath: "/3/movie/550/images" },
  { id: "movies.keywords", call: (t) => t.movies.keywords(550), expectedMethod: "GET", expectedPath: "/3/movie/550/keywords" },
  { id: "movies.lists", call: (t) => t.movies.lists(550, { page: 1 }), expectedMethod: "GET", expectedPath: "/3/movie/550/lists", expectedQuery: "page=1" },
  { id: "movies.deleteRating", call: (t) => t.movies.deleteRating(550, { session_id: "s1" }), expectedMethod: "DELETE", expectedPath: "/3/movie/550/rating", expectedQuery: "session_id=s1" },
  { id: "movies.rate", call: (t) => t.movies.rate(550, { value: 8.5, session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/movie/550/rating", expectedQuery: "session_id=s1", expectedBody: { value: 8.5 } },
  { id: "movies.recommendations", call: (t) => t.movies.recommendations(550), expectedMethod: "GET", expectedPath: "/3/movie/550/recommendations" },
  { id: "movies.releaseDates", call: (t) => t.movies.releaseDates(550), expectedMethod: "GET", expectedPath: "/3/movie/550/release_dates" },
  { id: "movies.reviews", call: (t) => t.movies.reviews(550), expectedMethod: "GET", expectedPath: "/3/movie/550/reviews" },
  { id: "movies.similar", call: (t) => t.movies.similar(550), expectedMethod: "GET", expectedPath: "/3/movie/550/similar" },
  { id: "movies.translations", call: (t) => t.movies.translations(550), expectedMethod: "GET", expectedPath: "/3/movie/550/translations" },
  { id: "movies.videos", call: (t) => t.movies.videos(550), expectedMethod: "GET", expectedPath: "/3/movie/550/videos" },
  { id: "movies.watchProviders", call: (t) => t.movies.watchProviders(550), expectedMethod: "GET", expectedPath: "/3/movie/550/watch/providers" },

  // tv (26)
  { id: "tv.airingToday", call: (t) => t.tv.airingToday({ page: 1 }), expectedMethod: "GET", expectedPath: "/3/tv/airing_today", expectedQuery: "page=1" },
  { id: "tv.latest", call: (t) => t.tv.latest(), expectedMethod: "GET", expectedPath: "/3/tv/latest" },
  { id: "tv.onTheAir", call: (t) => t.tv.onTheAir(), expectedMethod: "GET", expectedPath: "/3/tv/on_the_air" },
  { id: "tv.popular", call: (t) => t.tv.popular(), expectedMethod: "GET", expectedPath: "/3/tv/popular" },
  { id: "tv.topRated", call: (t) => t.tv.topRated(), expectedMethod: "GET", expectedPath: "/3/tv/top_rated" },
  { id: "tv.details", call: (t) => t.tv.details(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399" },
  { id: "tv.accountStates", call: (t) => t.tv.accountStates(1399, { session_id: "s1" }), expectedMethod: "GET", expectedPath: "/3/tv/1399/account_states", expectedQuery: "session_id=s1" },
  { id: "tv.aggregateCredits", call: (t) => t.tv.aggregateCredits(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/aggregate_credits" },
  { id: "tv.alternativeTitles", call: (t) => t.tv.alternativeTitles(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/alternative_titles" },
  { id: "tv.changes", call: (t) => t.tv.changes(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/changes" },
  { id: "tv.contentRatings", call: (t) => t.tv.contentRatings(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/content_ratings" },
  { id: "tv.credits", call: (t) => t.tv.credits(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/credits" },
  { id: "tv.episodeGroups", call: (t) => t.tv.episodeGroups(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/episode_groups" },
  { id: "tv.externalIds", call: (t) => t.tv.externalIds(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/external_ids" },
  { id: "tv.images", call: (t) => t.tv.images(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/images" },
  { id: "tv.keywords", call: (t) => t.tv.keywords(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/keywords" },
  { id: "tv.lists", call: (t) => t.tv.lists(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/lists" },
  { id: "tv.deleteRating", call: (t) => t.tv.deleteRating(1399, { guest_session_id: "g1" }), expectedMethod: "DELETE", expectedPath: "/3/tv/1399/rating", expectedQuery: "guest_session_id=g1" },
  { id: "tv.rate", call: (t) => t.tv.rate(1399, { value: 9, session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/tv/1399/rating", expectedQuery: "session_id=s1", expectedBody: { value: 9 } },
  { id: "tv.recommendations", call: (t) => t.tv.recommendations(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/recommendations" },
  { id: "tv.reviews", call: (t) => t.tv.reviews(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/reviews" },
  { id: "tv.screenedTheatrically", call: (t) => t.tv.screenedTheatrically(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/screened_theatrically" },
  { id: "tv.similar", call: (t) => t.tv.similar(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/similar" },
  { id: "tv.translations", call: (t) => t.tv.translations(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/translations" },
  { id: "tv.videos", call: (t) => t.tv.videos(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/videos" },
  { id: "tv.watchProviders", call: (t) => t.tv.watchProviders(1399), expectedMethod: "GET", expectedPath: "/3/tv/1399/watch/providers" },

  // tvSeasons (10)
  { id: "tvSeasons.changes", call: (t) => t.tvSeasons.changes(3624), expectedMethod: "GET", expectedPath: "/3/tv/season/3624/changes" },
  { id: "tvSeasons.details", call: (t) => t.tvSeasons.details(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1" },
  { id: "tvSeasons.accountStates", call: (t) => t.tvSeasons.accountStates(1399, 1, { session_id: "s1" }), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/account_states", expectedQuery: "session_id=s1" },
  { id: "tvSeasons.aggregateCredits", call: (t) => t.tvSeasons.aggregateCredits(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/aggregate_credits" },
  { id: "tvSeasons.credits", call: (t) => t.tvSeasons.credits(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/credits" },
  { id: "tvSeasons.externalIds", call: (t) => t.tvSeasons.externalIds(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/external_ids" },
  { id: "tvSeasons.images", call: (t) => t.tvSeasons.images(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/images" },
  { id: "tvSeasons.translations", call: (t) => t.tvSeasons.translations(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/translations" },
  { id: "tvSeasons.videos", call: (t) => t.tvSeasons.videos(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/videos" },
  { id: "tvSeasons.watchProviders", call: (t) => t.tvSeasons.watchProviders(1399, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/watch/providers" },

  // tvEpisodes (10)
  { id: "tvEpisodes.changes", call: (t) => t.tvEpisodes.changes(63056), expectedMethod: "GET", expectedPath: "/3/tv/episode/63056/changes" },
  { id: "tvEpisodes.details", call: (t) => t.tvEpisodes.details(1399, 1, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1" },
  { id: "tvEpisodes.accountStates", call: (t) => t.tvEpisodes.accountStates(1399, 1, 1, { session_id: "s1" }), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1/account_states", expectedQuery: "session_id=s1" },
  { id: "tvEpisodes.credits", call: (t) => t.tvEpisodes.credits(1399, 1, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1/credits" },
  { id: "tvEpisodes.externalIds", call: (t) => t.tvEpisodes.externalIds(1399, 1, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1/external_ids" },
  { id: "tvEpisodes.images", call: (t) => t.tvEpisodes.images(1399, 1, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1/images" },
  { id: "tvEpisodes.deleteRating", call: (t) => t.tvEpisodes.deleteRating(1399, 1, 1), expectedMethod: "DELETE", expectedPath: "/3/tv/1399/season/1/episode/1/rating" },
  { id: "tvEpisodes.rate", call: (t) => t.tvEpisodes.rate(1399, 1, 1, { value: 7.5 }), expectedMethod: "POST", expectedPath: "/3/tv/1399/season/1/episode/1/rating", expectedBody: { value: 7.5 } },
  { id: "tvEpisodes.translations", call: (t) => t.tvEpisodes.translations(1399, 1, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1/translations" },
  { id: "tvEpisodes.videos", call: (t) => t.tvEpisodes.videos(1399, 1, 1), expectedMethod: "GET", expectedPath: "/3/tv/1399/season/1/episode/1/videos" },

  // search (7)
  { id: "search.collections", call: (t) => t.search.collections({ query: "star wars" }), expectedMethod: "GET", expectedPath: "/3/search/collection", expectedQuery: "query=star%20wars" },
  { id: "search.companies", call: (t) => t.search.companies({ query: "pixar" }), expectedMethod: "GET", expectedPath: "/3/search/company", expectedQuery: "query=pixar" },
  { id: "search.keywords", call: (t) => t.search.keywords({ query: "time travel" }), expectedMethod: "GET", expectedPath: "/3/search/keyword", expectedQuery: "query=time%20travel" },
  { id: "search.movies", call: (t) => t.search.movies({ query: "batman", page: 2 }), expectedMethod: "GET", expectedPath: "/3/search/movie", expectedQuery: "query=batman&page=2" },
  { id: "search.multi", call: (t) => t.search.multi({ query: "dune" }), expectedMethod: "GET", expectedPath: "/3/search/multi", expectedQuery: "query=dune" },
  { id: "search.people", call: (t) => t.search.people({ query: "nolan" }), expectedMethod: "GET", expectedPath: "/3/search/person", expectedQuery: "query=nolan" },
  { id: "search.tv", call: (t) => t.search.tv({ query: "severance" }), expectedMethod: "GET", expectedPath: "/3/search/tv", expectedQuery: "query=severance" },

  // discover (2)
  { id: "discover.movie", call: (t) => t.discover.movie({ "vote_average.gte": 7.5 }), expectedMethod: "GET", expectedPath: "/3/discover/movie", expectedQuery: "vote_average.gte=7.5" },
  { id: "discover.tv", call: (t) => t.discover.tv({ with_genres: "18" }), expectedMethod: "GET", expectedPath: "/3/discover/tv", expectedQuery: "with_genres=18" },

  // trending (4)
  { id: "trending.all", call: (t) => t.trending.all("day"), expectedMethod: "GET", expectedPath: "/3/trending/all/day" },
  { id: "trending.movies", call: (t) => t.trending.movies("week"), expectedMethod: "GET", expectedPath: "/3/trending/movie/week" },
  { id: "trending.people", call: (t) => t.trending.people("day"), expectedMethod: "GET", expectedPath: "/3/trending/person/day" },
  { id: "trending.tv", call: (t) => t.trending.tv("week"), expectedMethod: "GET", expectedPath: "/3/trending/tv/week" },

  // configuration (6)
  { id: "configuration.details", call: (t) => t.configuration.details(), expectedMethod: "GET", expectedPath: "/3/configuration" },
  { id: "configuration.countries", call: (t) => t.configuration.countries(), expectedMethod: "GET", expectedPath: "/3/configuration/countries" },
  { id: "configuration.jobs", call: (t) => t.configuration.jobs(), expectedMethod: "GET", expectedPath: "/3/configuration/jobs" },
  { id: "configuration.languages", call: (t) => t.configuration.languages(), expectedMethod: "GET", expectedPath: "/3/configuration/languages" },
  { id: "configuration.primaryTranslations", call: (t) => t.configuration.primaryTranslations(), expectedMethod: "GET", expectedPath: "/3/configuration/primary_translations" },
  { id: "configuration.timezones", call: (t) => t.configuration.timezones(), expectedMethod: "GET", expectedPath: "/3/configuration/timezones" },

  // genres (2)
  { id: "genres.movie", call: (t) => t.genres.movie({ language: "en-US" }), expectedMethod: "GET", expectedPath: "/3/genre/movie/list", expectedQuery: "language=en-US" },
  { id: "genres.tv", call: (t) => t.genres.tv(), expectedMethod: "GET", expectedPath: "/3/genre/tv/list" },
];

describe("Task 5 namespaces (90 operations)", () => {
  it.each(CASES)(
    "$id sends $expectedMethod $expectedPath",
    async ({ call, expectedMethod, expectedPath, expectedQuery, expectedBody }) => {
      const fetchMock = vi.fn<typeof fetch>(
        async () =>
          new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { "content-type": "application/json" },
          }),
      );

      const tmdb = createTMDB({
        accessToken: "test-token",
        retry: { attempts: 0 },
        fetch: fetchMock,
      });

      await call(tmdb);

      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [rawUrl, init] = fetchMock.mock.calls[0]!;
      const expectedUrl = `https://api.themoviedb.org${expectedPath}${
        expectedQuery ? `?${expectedQuery}` : ""
      }`;
      expect(rawUrl).toBe(expectedUrl);
      expect(init?.method).toBe(expectedMethod);

      const headers = init?.headers as Record<string, string>;
      expect(headers["Authorization"]).toBe("Bearer test-token");

      if (expectedBody !== undefined) {
        expect(init?.body).toBe(JSON.stringify(expectedBody));
      } else {
        expect(init?.body).toBeUndefined();
      }
    },
  );
});
