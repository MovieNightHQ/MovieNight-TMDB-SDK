import { describe, expect, it, vi } from "vitest";
import {
  ENDPOINT_REGISTRY,
  TMDBHttpError,
  type TMDBClient,
  createTMDB,
} from "../src/index.js";

interface OperationCase {
  id: string;
  call: (tmdb: TMDBClient) => Promise<unknown>;
  expectedMethod: "GET" | "POST" | "DELETE";
  expectedPath: string;
  expectedQuery?: string;
  expectedBody?: unknown;
}

const CASES: OperationCase[] = [
  // account (11)
  { id: "account.details", call: (t) => t.account.details(1, { session_id: "s1" }), expectedMethod: "GET", expectedPath: "/3/account/1", expectedQuery: "session_id=s1" },
  { id: "account.setFavorite", call: (t) => t.account.setFavorite(1, { media_type: "movie", media_id: 550, favorite: true, session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/account/1/favorite", expectedQuery: "session_id=s1", expectedBody: { media_type: "movie", media_id: 550, favorite: true } },
  { id: "account.favoriteMovies", call: (t) => t.account.favoriteMovies(1, { page: 2 }), expectedMethod: "GET", expectedPath: "/3/account/1/favorite/movies", expectedQuery: "page=2" },
  { id: "account.favoriteTv", call: (t) => t.account.favoriteTv(1), expectedMethod: "GET", expectedPath: "/3/account/1/favorite/tv" },
  { id: "account.lists", call: (t) => t.account.lists(1), expectedMethod: "GET", expectedPath: "/3/account/1/lists" },
  { id: "account.ratedMovies", call: (t) => t.account.ratedMovies(1), expectedMethod: "GET", expectedPath: "/3/account/1/rated/movies" },
  { id: "account.ratedTv", call: (t) => t.account.ratedTv(1), expectedMethod: "GET", expectedPath: "/3/account/1/rated/tv" },
  { id: "account.ratedTvEpisodes", call: (t) => t.account.ratedTvEpisodes(1), expectedMethod: "GET", expectedPath: "/3/account/1/rated/tv/episodes" },
  { id: "account.setWatchlist", call: (t) => t.account.setWatchlist(1, { media_type: "tv", media_id: 1399, watchlist: true, session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/account/1/watchlist", expectedQuery: "session_id=s1", expectedBody: { media_type: "tv", media_id: 1399, watchlist: true } },
  { id: "account.watchlistMovies", call: (t) => t.account.watchlistMovies(1), expectedMethod: "GET", expectedPath: "/3/account/1/watchlist/movies" },
  { id: "account.watchlistTv", call: (t) => t.account.watchlistTv(1), expectedMethod: "GET", expectedPath: "/3/account/1/watchlist/tv" },

  // auth (7)
  { id: "auth.validate", call: (t) => t.auth.validate(), expectedMethod: "GET", expectedPath: "/3/authentication" },
  { id: "auth.createGuestSession", call: (t) => t.auth.createGuestSession(), expectedMethod: "GET", expectedPath: "/3/authentication/guest_session/new" },
  { id: "auth.deleteSession", call: (t) => t.auth.deleteSession({ session_id: "s1" }), expectedMethod: "DELETE", expectedPath: "/3/authentication/session", expectedBody: { session_id: "s1" } },
  { id: "auth.createSessionFromV4Token", call: (t) => t.auth.createSessionFromV4Token({ access_token: "v4tok" }), expectedMethod: "POST", expectedPath: "/3/authentication/session/convert/4", expectedBody: { access_token: "v4tok" } },
  { id: "auth.createSession", call: (t) => t.auth.createSession({ request_token: "rt1" }), expectedMethod: "POST", expectedPath: "/3/authentication/session/new", expectedBody: { request_token: "rt1" } },
  { id: "auth.createRequestToken", call: (t) => t.auth.createRequestToken(), expectedMethod: "GET", expectedPath: "/3/authentication/token/new" },
  { id: "auth.validateWithLogin", call: (t) => t.auth.validateWithLogin({ username: "u", password: "p", request_token: "rt1" }), expectedMethod: "POST", expectedPath: "/3/authentication/token/validate_with_login", expectedBody: { username: "u", password: "p", request_token: "rt1" } },

  // certifications (2)
  { id: "certifications.movie", call: (t) => t.certifications.movie(), expectedMethod: "GET", expectedPath: "/3/certification/movie/list" },
  { id: "certifications.tv", call: (t) => t.certifications.tv(), expectedMethod: "GET", expectedPath: "/3/certification/tv/list" },

  // changes (3)
  { id: "changes.movies", call: (t) => t.changes.movies({ page: 1 }), expectedMethod: "GET", expectedPath: "/3/movie/changes", expectedQuery: "page=1" },
  { id: "changes.people", call: (t) => t.changes.people(), expectedMethod: "GET", expectedPath: "/3/person/changes" },
  { id: "changes.tv", call: (t) => t.changes.tv(), expectedMethod: "GET", expectedPath: "/3/tv/changes" },

  // collections (3)
  { id: "collections.details", call: (t) => t.collections.details(10), expectedMethod: "GET", expectedPath: "/3/collection/10" },
  { id: "collections.images", call: (t) => t.collections.images(10), expectedMethod: "GET", expectedPath: "/3/collection/10/images" },
  { id: "collections.translations", call: (t) => t.collections.translations(10), expectedMethod: "GET", expectedPath: "/3/collection/10/translations" },

  // companies (3)
  { id: "companies.details", call: (t) => t.companies.details(1), expectedMethod: "GET", expectedPath: "/3/company/1" },
  { id: "companies.alternativeNames", call: (t) => t.companies.alternativeNames(1), expectedMethod: "GET", expectedPath: "/3/company/1/alternative_names" },
  { id: "companies.images", call: (t) => t.companies.images(1), expectedMethod: "GET", expectedPath: "/3/company/1/images" },

  // credits (1)
  { id: "credits.details", call: (t) => t.credits.details("c1"), expectedMethod: "GET", expectedPath: "/3/credit/c1" },

  // find (1)
  { id: "find.byExternalId", call: (t) => t.find.byExternalId("tt0137523", { external_source: "imdb_id" }), expectedMethod: "GET", expectedPath: "/3/find/tt0137523", expectedQuery: "external_source=imdb_id" },

  // guestSessions (3)
  { id: "guestSessions.ratedMovies", call: (t) => t.guestSessions.ratedMovies("gs1"), expectedMethod: "GET", expectedPath: "/3/guest_session/gs1/rated/movies" },
  { id: "guestSessions.ratedTv", call: (t) => t.guestSessions.ratedTv("gs1"), expectedMethod: "GET", expectedPath: "/3/guest_session/gs1/rated/tv" },
  { id: "guestSessions.ratedTvEpisodes", call: (t) => t.guestSessions.ratedTvEpisodes("gs1"), expectedMethod: "GET", expectedPath: "/3/guest_session/gs1/rated/tv/episodes" },

  // keywords (2)
  { id: "keywords.details", call: (t) => t.keywords.details(210024), expectedMethod: "GET", expectedPath: "/3/keyword/210024" },
  { id: "keywords.movies", call: (t) => t.keywords.movies(210024), expectedMethod: "GET", expectedPath: "/3/keyword/210024/movies" },

  // lists (7)
  { id: "lists.create", call: (t) => t.lists.create({ name: "My List", session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/list", expectedQuery: "session_id=s1", expectedBody: { name: "My List" } },
  { id: "lists.delete", call: (t) => t.lists.delete(42, { session_id: "s1" }), expectedMethod: "DELETE", expectedPath: "/3/list/42", expectedQuery: "session_id=s1" },
  { id: "lists.details", call: (t) => t.lists.details(42), expectedMethod: "GET", expectedPath: "/3/list/42" },
  { id: "lists.addMovie", call: (t) => t.lists.addMovie(42, { media_id: 550, session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/list/42/add_item", expectedQuery: "session_id=s1", expectedBody: { media_id: 550 } },
  { id: "lists.clear", call: (t) => t.lists.clear(42, { session_id: "s1", confirm: true }), expectedMethod: "POST", expectedPath: "/3/list/42/clear", expectedQuery: "session_id=s1&confirm=true" },
  { id: "lists.itemStatus", call: (t) => t.lists.itemStatus(42, { movie_id: 550 }), expectedMethod: "GET", expectedPath: "/3/list/42/item_status", expectedQuery: "movie_id=550" },
  { id: "lists.removeMovie", call: (t) => t.lists.removeMovie(42, { media_id: 550, session_id: "s1" }), expectedMethod: "POST", expectedPath: "/3/list/42/remove_item", expectedQuery: "session_id=s1", expectedBody: { media_id: 550 } },

  // networks (3)
  { id: "networks.details", call: (t) => t.networks.details(49), expectedMethod: "GET", expectedPath: "/3/network/49" },
  { id: "networks.alternativeNames", call: (t) => t.networks.alternativeNames(49), expectedMethod: "GET", expectedPath: "/3/network/49/alternative_names" },
  { id: "networks.images", call: (t) => t.networks.images(49), expectedMethod: "GET", expectedPath: "/3/network/49/images" },

  // people (11)
  { id: "people.latest", call: (t) => t.people.latest(), expectedMethod: "GET", expectedPath: "/3/person/latest" },
  { id: "people.popular", call: (t) => t.people.popular(), expectedMethod: "GET", expectedPath: "/3/person/popular" },
  { id: "people.details", call: (t) => t.people.details(287, { append_to_response: ["movie_credits"] }), expectedMethod: "GET", expectedPath: "/3/person/287", expectedQuery: "append_to_response=movie_credits" },
  { id: "people.changes", call: (t) => t.people.changes(287), expectedMethod: "GET", expectedPath: "/3/person/287/changes" },
  { id: "people.combinedCredits", call: (t) => t.people.combinedCredits(287), expectedMethod: "GET", expectedPath: "/3/person/287/combined_credits" },
  { id: "people.externalIds", call: (t) => t.people.externalIds(287), expectedMethod: "GET", expectedPath: "/3/person/287/external_ids" },
  { id: "people.images", call: (t) => t.people.images(287), expectedMethod: "GET", expectedPath: "/3/person/287/images" },
  { id: "people.movieCredits", call: (t) => t.people.movieCredits(287), expectedMethod: "GET", expectedPath: "/3/person/287/movie_credits" },
  { id: "people.taggedImages", call: (t) => t.people.taggedImages(287), expectedMethod: "GET", expectedPath: "/3/person/287/tagged_images" },
  { id: "people.translations", call: (t) => t.people.translations(287), expectedMethod: "GET", expectedPath: "/3/person/287/translations" },
  { id: "people.tvCredits", call: (t) => t.people.tvCredits(287), expectedMethod: "GET", expectedPath: "/3/person/287/tv_credits" },

  // reviews (1)
  { id: "reviews.details", call: (t) => t.reviews.details("r1"), expectedMethod: "GET", expectedPath: "/3/review/r1" },

  // tvEpisodeGroups (1)
  { id: "tvEpisodeGroups.details", call: (t) => t.tvEpisodeGroups.details("eg1"), expectedMethod: "GET", expectedPath: "/3/tv/episode_group/eg1" },

  // watchProviders (3)
  { id: "watchProviders.movie", call: (t) => t.watchProviders.movie({ watch_region: "US" }), expectedMethod: "GET", expectedPath: "/3/watch/providers/movie", expectedQuery: "watch_region=US" },
  { id: "watchProviders.regions", call: (t) => t.watchProviders.regions(), expectedMethod: "GET", expectedPath: "/3/watch/providers/regions" },
  { id: "watchProviders.tv", call: (t) => t.watchProviders.tv(), expectedMethod: "GET", expectedPath: "/3/watch/providers/tv" },
];

describe("Task 7 namespaces (62 operations)", () => {
  it("covers all 152 v3 operations across Task 5 and Task 7", () => {
    const v3Count = ENDPOINT_REGISTRY.filter((e) => e.version === 3).length;
    expect(v3Count).toBe(152);
    expect(CASES.length).toBe(62);
  });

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

      if (expectedBody !== undefined) {
        expect(init?.body).toBe(JSON.stringify(expectedBody));
      } else {
        expect(init?.body).toBeUndefined();
      }
    },
  );

  it("never retries write operations including GET write operations", async () => {
    const fetchMock = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ status_message: "Server error" }), {
          status: 500,
          headers: { "content-type": "application/json" },
        }),
    );

    const tmdb = createTMDB({
      accessToken: "test-token",
      retry: { attempts: 2, baseDelayMs: 1 },
      fetch: fetchMock,
    });

    await expect(tmdb.auth.createRequestToken()).rejects.toBeInstanceOf(
      TMDBHttpError,
    );
    await expect(tmdb.auth.createGuestSession()).rejects.toBeInstanceOf(
      TMDBHttpError,
    );
    await expect(
      tmdb.lists.clear(1, { session_id: "s1", confirm: true }),
    ).rejects.toBeInstanceOf(TMDBHttpError);

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
