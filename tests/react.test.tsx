// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ENDPOINT_REGISTRY, createTMDB } from "../src/index.js";
import * as reactModule from "../src/react/index.js";
import {
  TMDBProvider,
  tmdbKeys,
  tmdbMutations,
  tmdbQueries,
  useAuthDeleteSession,
  useMoviesAccountStates,
  useMoviesDetails,
  useMoviesRate,
  useSearchMoviesInfinite,
  useTMDB,
} from "../src/react/index.js";

function toPascal(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function getByPath(obj: unknown, dotPath: string): unknown {
  let cur: unknown = obj;
  for (const part of dotPath.split(".")) {
    if (cur && typeof cur === "object" && part in cur) {
      cur = (cur as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return cur;
}

function createWrapper(client: ReturnType<typeof createTMDB>, queryClient: QueryClient) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <TMDBProvider client={client}>{children}</TMDBProvider>
      </QueryClientProvider>
    );
  };
}

describe("React queries, keys, and hooks", () => {
  it("has a factory and hook for every operation in the registry", () => {
    const client = createTMDB({ baseUrl: "/api/tmdb", fetch: vi.fn() });
    const queries = tmdbQueries(client);
    const mutations = tmdbMutations(client);

    for (const entry of ENDPOINT_REGISTRY) {
      const hookName = "use" + entry.id.split(".").map(toPascal).join("");
      expect(
        typeof (reactModule as Record<string, unknown>)[hookName],
        `Missing hook ${hookName}`,
      ).toBe("function");

      if (entry.access === "write") {
        expect(
          typeof getByPath(mutations, entry.id),
          `Missing mutation factory ${entry.id}`,
        ).toBe("function");
        expect(getByPath(queries, entry.id)).toBeUndefined();
      } else {
        expect(
          typeof getByPath(queries, entry.id),
          `Missing query factory ${entry.id}`,
        ).toBe("function");
        expect(getByPath(mutations, entry.id)).toBeUndefined();
      }
    }
  });

  it("produces equal query keys for server direct and browser proxy clients, and strips secrets", () => {
    const serverClient = createTMDB({
      accessToken: "super-secret-app-token",
      language: "ar-EG",
      region: "EG",
      fetch: vi.fn(),
    });
    const browserClient = createTMDB({
      baseUrl: "/api/tmdb",
      language: "ar-EG",
      region: "EG",
      fetch: vi.fn(),
    });

    const sq = tmdbQueries(serverClient).movies.details(550);
    const bq = tmdbQueries(browserClient).movies.details(550);
    expect(sq.queryKey).toEqual(bq.queryKey);

    const userKeyQuery = tmdbQueries(browserClient).movies.accountStates(550, {
      userKey: "user-123",
      session_id: "secret-session-id",
      guest_session_id: "secret-guest-id",
    });
    const guestQuery = tmdbQueries(browserClient).guestSessions.ratedMovies(
      "secret-guest-path-id",
      { userKey: "guest-1" },
    );

    const serialized = JSON.stringify([userKeyQuery.queryKey, guestQuery.queryKey]);
    expect(serialized).not.toContain("secret-session-id");
    expect(serialized).not.toContain("secret-guest-id");
    expect(serialized).not.toContain("secret-guest-path-id");
    expect(serialized).not.toContain("super-secret-app-token");
  });

  it("sets staleTime defaults: 5m public, 24h config/genres/certifications, 0 user", () => {
    const client = createTMDB({ baseUrl: "/api/tmdb", fetch: vi.fn() });
    const q = tmdbQueries(client);

    expect(q.movies.details(550).staleTime).toBe(5 * 60 * 1000);
    expect(q.configuration.details().staleTime).toBe(24 * 60 * 60 * 1000);
    expect(q.genres.movie().staleTime).toBe(24 * 60 * 60 * 1000);
    expect(q.certifications.movie().staleTime).toBe(24 * 60 * 60 * 1000);
    expect(q.account.details(1, { userKey: "u1" }).staleTime).toBe(0);
  });

  it("useTMDB throws outside TMDBProvider", () => {
    expect(() => renderHook(() => useTMDB())).toThrow(
      "useTMDB must be used within a TMDBProvider",
    );
  });

  it("fetches with useMoviesDetails and skips when id is undefined", async () => {
    const fetchMock = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ id: 550, title: "Fight Club" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    );
    const client = createTMDB({ baseUrl: "/api/tmdb", fetch: fetchMock });
    const queryClient = new QueryClient();
    const wrapper = createWrapper(client, queryClient);

    const skipped = renderHook(() => useMoviesDetails(undefined), { wrapper });
    expect(skipped.result.current.fetchStatus).toBe("idle");
    expect(fetchMock).not.toHaveBeenCalled();

    const active = renderHook(
      () => useMoviesDetails(550, { append_to_response: ["credits"] }),
      { wrapper },
    );
    await waitFor(() => expect(active.result.current.isSuccess).toBe(true));
    expect(active.result.current.data?.id).toBe(550);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("supports infinite paging and stops at total_pages", async () => {
    const fetchMock = vi.fn<typeof fetch>(async (url) => {
      const page = String(url).includes("page=2") ? 2 : 1;
      return new Response(
        JSON.stringify({ page, total_pages: 2, results: [{ id: page }] }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    });
    const client = createTMDB({ baseUrl: "/api/tmdb", fetch: fetchMock });
    const queryClient = new QueryClient();
    const wrapper = createWrapper(client, queryClient);

    const { result } = renderHook(
      () => useSearchMoviesInfinite({ query: "batman" }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.hasNextPage).toBe(true);

    await act(async () => {
      await result.current.fetchNextPage();
    });

    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2));
    expect(result.current.hasNextPage).toBe(false);
  });

  it("invalidates related user queries on mutation and removes user queries on logout", async () => {
    let ratedState = false;
    const fetchMock = vi.fn<typeof fetch>(async (url, init) => {
      if (init?.method === "POST") {
        ratedState = true;
        return new Response(JSON.stringify({ status_code: 1 }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      if (init?.method === "DELETE") {
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ id: 550, rated: ratedState }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    });

    const client = createTMDB({ baseUrl: "/api/tmdb", fetch: fetchMock });
    const queryClient = new QueryClient();
    const wrapper = createWrapper(client, queryClient);

    const statesHook = renderHook(
      () => useMoviesAccountStates(550, { userKey: "u1", session_id: "s1" }),
      { wrapper },
    );
    await waitFor(() => expect(statesHook.result.current.isSuccess).toBe(true));
    expect(statesHook.result.current.data?.rated).toBe(false);

    const onSuccess = vi.fn();
    const rateHook = renderHook(() => useMoviesRate({ onSuccess }), { wrapper });

    await act(async () => {
      await rateHook.result.current.mutateAsync({
        movieId: 550,
        value: 8,
        session_id: "s1",
        userKey: "u1",
      });
    });

    expect(onSuccess).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(statesHook.result.current.data?.rated).toBe(true),
    );

    // Logout removes all queries under userKey
    const logoutHook = renderHook(() => useAuthDeleteSession(), { wrapper });
    await act(async () => {
      await logoutHook.result.current.mutateAsync({
        session_id: "s1",
        userKey: "u1",
      });
    });

    expect(
      queryClient.getQueryCache().findAll({ queryKey: tmdbKeys.user("u1") }),
    ).toHaveLength(0);
  });
});
