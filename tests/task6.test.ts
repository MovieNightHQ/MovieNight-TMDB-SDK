import { describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  type MoviesDetailsResponse,
  createTMDB,
  imageUrl,
  paginate,
} from "../src/index.js";

describe("imageUrl", () => {
  it("builds full TMDB image URLs and returns null for null/empty paths", () => {
    expect(imageUrl("/abc.jpg", "w500")).toBe(
      "https://image.tmdb.org/t/p/w500/abc.jpg",
    );
    expect(imageUrl("abc.jpg", "original")).toBe(
      "https://image.tmdb.org/t/p/original/abc.jpg",
    );
    expect(imageUrl(null, "w500")).toBeNull();
    expect(imageUrl(undefined, "w500")).toBeNull();
    expect(imageUrl("", "w500")).toBeNull();
  });
});

describe("paginate", () => {
  it("yields items across pages up to total_pages", async () => {
    const fetchPage = vi.fn(async (page: number) => ({
      page,
      total_pages: 3,
      results: [{ id: page * 10 + 1 }, { id: page * 10 + 2 }],
    }));

    const items: { id: number }[] = [];
    for await (const item of paginate(fetchPage)) {
      items.push(item);
    }

    expect(fetchPage).toHaveBeenCalledTimes(3);
    expect(fetchPage).toHaveBeenNthCalledWith(1, 1);
    expect(fetchPage).toHaveBeenNthCalledWith(2, 2);
    expect(fetchPage).toHaveBeenNthCalledWith(3, 3);
    expect(items).toEqual([
      { id: 11 },
      { id: 12 },
      { id: 21 },
      { id: 22 },
      { id: 31 },
      { id: 32 },
    ]);
  });

  it("stops at maxPages", async () => {
    const fetchPage = vi.fn(async (page: number) => ({
      page,
      total_pages: 100,
      results: [{ id: page }],
    }));

    const items: { id: number }[] = [];
    for await (const item of paginate(fetchPage, { maxPages: 2 })) {
      items.push(item);
    }

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(items).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it("caps at page 500", async () => {
    const fetchPage = vi.fn(async (page: number) => ({
      page,
      total_pages: 1000,
      results: [{ id: page }],
    }));

    const items: { id: number }[] = [];
    for await (const item of paginate(fetchPage, { startPage: 499 })) {
      items.push(item);
    }

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(fetchPage).toHaveBeenNthCalledWith(1, 499);
    expect(fetchPage).toHaveBeenNthCalledWith(2, 500);
    expect(items).toEqual([{ id: 499 }, { id: 500 }]);
  });
});

describe("append_to_response", () => {
  it("joins append_to_response array with commas in the query string", async () => {
    const fetchMock = vi.fn<typeof fetch>(
      async () =>
        new Response(
          JSON.stringify({
            id: 550,
            credits: { cast: [] },
            videos: { results: [] },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
    );

    const tmdb = createTMDB({
      accessToken: "test-token",
      fetch: fetchMock,
    });

    const movie = await tmdb.movies.details(550, {
      append_to_response: ["credits", "videos", "watch/providers"],
    });

    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.themoviedb.org/3/movie/550?append_to_response=credits%2Cvideos%2Cwatch%2Fproviders",
    );
    expect(movie.id).toBe(550);
  });

  it("types appended properties and nullable fields accurately", () => {
    const tmdb = createTMDB({ accessToken: "test-token", fetch: vi.fn() });

    type AppendedMovie = Awaited<
      ReturnType<
        typeof tmdb.movies.details<["credits", "videos", "watch/providers"]>
      >
    >;

    expectTypeOf<AppendedMovie["credits"]["cast"]>().not.toBeAny();
    expectTypeOf<AppendedMovie["videos"]["results"]>().not.toBeAny();
    expectTypeOf<AppendedMovie["watch/providers"]["results"]>().not.toBeAny();

    expectTypeOf<MoviesDetailsResponse["poster_path"]>().toEqualTypeOf<
      string | null | undefined
    >();
    expectTypeOf<
      Extract<MoviesDetailsResponse["belongs_to_collection"], null>
    >().toEqualTypeOf<null>();

    // Unknown append_to_response key must be rejected by TypeScript
    if (false as boolean) {
      void tmdb.movies.details(550, {
        // @ts-expect-error unknown append key
        append_to_response: ["not_a_real_endpoint"],
      });
    }
  });
});
