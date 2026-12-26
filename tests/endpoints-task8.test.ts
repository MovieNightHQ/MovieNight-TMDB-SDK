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
  expectedMethod: "GET" | "POST" | "PUT" | "DELETE";
  expectedPath: string;
  expectedQuery?: string;
  expectedBody?: unknown;
  expectedToken?: string;
}

const CASES: OperationCase[] = [
  // v4.auth (3)
  { id: "v4.auth.createRequestToken", call: (t) => t.v4.auth.createRequestToken({ redirect_to: "https://app.test/cb" }), expectedMethod: "POST", expectedPath: "/4/auth/request_token", expectedBody: { redirect_to: "https://app.test/cb" } },
  { id: "v4.auth.createAccessToken", call: (t) => t.v4.auth.createAccessToken({ request_token: "rt" }), expectedMethod: "POST", expectedPath: "/4/auth/access_token", expectedBody: { request_token: "rt" } },
  { id: "v4.auth.logout", call: (t) => t.v4.auth.logout({ access_token: "ut" }), expectedMethod: "DELETE", expectedPath: "/4/auth/access_token", expectedBody: { access_token: "ut" } },

  // v4.account (9)
  { id: "v4.account.lists", call: (t) => t.v4.account.lists("acc1", { page: 2 }, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/lists", expectedQuery: "page=2", expectedToken: "user-tok" },
  { id: "v4.account.favoriteMovies", call: (t) => t.v4.account.favoriteMovies("acc1", { sort_by: "created_at.desc" }, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/movie/favorites", expectedQuery: "sort_by=created_at.desc", expectedToken: "user-tok" },
  { id: "v4.account.favoriteTv", call: (t) => t.v4.account.favoriteTv("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/tv/favorites", expectedToken: "user-tok" },
  { id: "v4.account.ratedMovies", call: (t) => t.v4.account.ratedMovies("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/movie/rated", expectedToken: "user-tok" },
  { id: "v4.account.ratedTv", call: (t) => t.v4.account.ratedTv("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/tv/rated", expectedToken: "user-tok" },
  { id: "v4.account.movieRecommendations", call: (t) => t.v4.account.movieRecommendations("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/movie/recommendations", expectedToken: "user-tok" },
  { id: "v4.account.tvRecommendations", call: (t) => t.v4.account.tvRecommendations("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/tv/recommendations", expectedToken: "user-tok" },
  { id: "v4.account.movieWatchlist", call: (t) => t.v4.account.movieWatchlist("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/movie/watchlist", expectedToken: "user-tok" },
  { id: "v4.account.tvWatchlist", call: (t) => t.v4.account.tvWatchlist("acc1", undefined, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/account/acc1/tv/watchlist", expectedToken: "user-tok" },

  // v4.lists (9)
  { id: "v4.lists.details", call: (t) => t.v4.lists.details(10, { page: 1 }), expectedMethod: "GET", expectedPath: "/4/list/10", expectedQuery: "page=1" },
  { id: "v4.lists.create", call: (t) => t.v4.lists.create({ name: "Test", iso_639_1: "en" }, { accessToken: "user-tok" }), expectedMethod: "POST", expectedPath: "/4/list", expectedBody: { name: "Test", iso_639_1: "en" }, expectedToken: "user-tok" },
  { id: "v4.lists.update", call: (t) => t.v4.lists.update(10, { name: "Updated" }, { accessToken: "user-tok" }), expectedMethod: "PUT", expectedPath: "/4/list/10", expectedBody: { name: "Updated" }, expectedToken: "user-tok" },
  { id: "v4.lists.delete", call: (t) => t.v4.lists.delete(10, { accessToken: "user-tok" }), expectedMethod: "DELETE", expectedPath: "/4/list/10", expectedToken: "user-tok" },
  { id: "v4.lists.addItems", call: (t) => t.v4.lists.addItems(10, { items: [{ media_type: "movie", media_id: 550 }] }, { accessToken: "user-tok" }), expectedMethod: "POST", expectedPath: "/4/list/10/items", expectedBody: { items: [{ media_type: "movie", media_id: 550 }] }, expectedToken: "user-tok" },
  { id: "v4.lists.updateItems", call: (t) => t.v4.lists.updateItems(10, { items: [{ media_type: "movie", media_id: 550, comment: "Great" }] }, { accessToken: "user-tok" }), expectedMethod: "PUT", expectedPath: "/4/list/10/items", expectedBody: { items: [{ media_type: "movie", media_id: 550, comment: "Great" }] }, expectedToken: "user-tok" },
  { id: "v4.lists.removeItems", call: (t) => t.v4.lists.removeItems(10, { items: [{ media_type: "movie", media_id: 550 }] }, { accessToken: "user-tok" }), expectedMethod: "DELETE", expectedPath: "/4/list/10/items", expectedBody: { items: [{ media_type: "movie", media_id: 550 }] }, expectedToken: "user-tok" },
  { id: "v4.lists.clear", call: (t) => t.v4.lists.clear(10, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/list/10/clear", expectedToken: "user-tok" },
  { id: "v4.lists.itemStatus", call: (t) => t.v4.lists.itemStatus(10, { media_id: 550, media_type: "movie" }, { accessToken: "user-tok" }), expectedMethod: "GET", expectedPath: "/4/list/10/item_status", expectedQuery: "media_id=550&media_type=movie", expectedToken: "user-tok" },
];

describe("Task 8 v4 namespaces (21 operations)", () => {
  it("covers all 21 v4 operations in the registry", () => {
    const v4Count = ENDPOINT_REGISTRY.filter((e) => e.version === 4).length;
    expect(v4Count).toBe(21);
    expect(CASES.length).toBe(21);
  });

  it.each(CASES)(
    "$id sends $expectedMethod $expectedPath",
    async ({
      call,
      expectedMethod,
      expectedPath,
      expectedQuery,
      expectedBody,
      expectedToken,
    }) => {
      const fetchMock = vi.fn<typeof fetch>(
        async () =>
          new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { "content-type": "application/json" },
          }),
      );

      const tmdb = createTMDB({
        accessToken: "app-token",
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
      expect(headers["Authorization"]).toBe(
        `Bearer ${expectedToken ?? "app-token"}`,
      );

      if (expectedBody !== undefined) {
        expect(init?.body).toBe(JSON.stringify(expectedBody));
      } else {
        expect(init?.body).toBeUndefined();
      }
    },
  );

  it("never retries v4.lists.clear (GET write)", async () => {
    const fetchMock = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ status_message: "Server error" }), {
          status: 500,
          headers: { "content-type": "application/json" },
        }),
    );

    const tmdb = createTMDB({
      accessToken: "app-token",
      retry: { attempts: 2, baseDelayMs: 1 },
      fetch: fetchMock,
    });

    await expect(
      tmdb.v4.lists.clear(10, { accessToken: "user-tok" }),
    ).rejects.toBeInstanceOf(TMDBHttpError);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
