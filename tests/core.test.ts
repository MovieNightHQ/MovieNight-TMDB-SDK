import { afterEach, describe, expect, it, vi } from "vitest";
import {
  TMDBAuthError,
  TMDBError,
  TMDBHttpError,
  TMDBNetworkError,
  TMDBNotFoundError,
  TMDBParseError,
  TMDBRateLimitError,
  TMDBTimeoutError,
  createTMDB,
} from "../src/index.js";

function jsonResponse(
  body: unknown,
  init: ResponseInit = { status: 200 },
): Response {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: {
      "content-type": "application/json",
      ...init.headers,
    },
  });
}

describe("createTMDB config", () => {
  it("throws when neither accessToken nor baseUrl is provided", () => {
    expect(() => createTMDB({})).toThrow();
  });

  it("strips trailing slashes from baseUrl and supports relative baseUrl", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => jsonResponse({ ok: true }));
    const tmdb = createTMDB({
      baseUrl: "/api/tmdb/",
      fetch: fetchMock,
    });

    await tmdb.request({
      method: "GET",
      path: "/3/movie/550",
      access: "public",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tmdb/3/movie/550");
  });

  it("exposes readonly language and region in client.config", () => {
    const fetchMock = vi.fn<typeof fetch>();
    const tmdb = createTMDB({
      accessToken: "test-token",
      language: "ar-EG",
      region: "EG",
      fetch: fetchMock,
    });

    expect(tmdb.config).toEqual({ language: "ar-EG", region: "EG" });
  });

  it("applies default language and region only when supported, and lets per-call values win", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => jsonResponse({ ok: true }));
    const tmdb = createTMDB({
      accessToken: "test-token",
      language: "ar-EG",
      region: "EG",
      fetch: fetchMock,
    });

    await tmdb.request({
      method: "GET",
      path: "/3/movie/popular",
      access: "public",
      supportsLanguage: true,
      supportsRegion: true,
    });

    await tmdb.request({
      method: "GET",
      path: "/3/movie/popular",
      access: "public",
      supportsLanguage: true,
      supportsRegion: true,
      query: { language: "en-US", region: "US" },
    });

    await tmdb.request({
      method: "GET",
      path: "/3/configuration",
      access: "public",
      supportsLanguage: false,
      supportsRegion: false,
    });

    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.themoviedb.org/3/movie/popular?language=ar-EG&region=EG",
    );
    expect(fetchMock.mock.calls[1]?.[0]).toBe(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&region=US",
    );
    expect(fetchMock.mock.calls[2]?.[0]).toBe(
      "https://api.themoviedb.org/3/configuration",
    );
  });

  it("resolves dynamic headers and sends Authorization in direct mode or x-tmdb-user-token in proxy mode", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => jsonResponse({ ok: true }));

    const direct = createTMDB({
      accessToken: "app-token",
      headers: async () => ({ "x-custom": "123" }),
      fetch: fetchMock,
    });

    await direct.request({
      method: "GET",
      path: "/4/account/1/lists",
      access: "user",
      options: { accessToken: "user-token" },
    });

    const directHeaders = fetchMock.mock.calls[0]?.[1]?.headers as Record<
      string,
      string
    >;
    expect(directHeaders["Authorization"]).toBe("Bearer user-token");
    expect(directHeaders["x-custom"]).toBe("123");

    const proxy = createTMDB({
      baseUrl: "/api/tmdb",
      fetch: fetchMock,
    });

    await proxy.request({
      method: "GET",
      path: "/4/account/1/lists",
      access: "user",
      options: { accessToken: "user-token" },
    });

    const proxyHeaders = fetchMock.mock.calls[1]?.[1]?.headers as Record<
      string,
      string
    >;
    expect(proxyHeaders["Authorization"]).toBeUndefined();
    expect(proxyHeaders["x-tmdb-user-token"]).toBe("user-token");
  });
});

describe("errors", () => {
  it("throws TMDBAuthError on 401", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      jsonResponse(
        { status_code: 7, status_message: "Invalid API key" },
        { status: 401 },
      ),
    );
    const tmdb = createTMDB({
      accessToken: "bad-token",
      retry: { attempts: 0 },
      fetch: fetchMock,
    });

    const err = await tmdb
      .request({ method: "GET", path: "/3/movie/550", access: "public" })
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(TMDBAuthError);
    expect(err).toBeInstanceOf(TMDBHttpError);
    expect(err).toBeInstanceOf(TMDBError);
    expect((err as TMDBAuthError).status).toBe(401);
    expect((err as TMDBAuthError).statusCode).toBe(7);
    expect((err as TMDBAuthError).message).toBe("Invalid API key");
  });

  it("throws TMDBNotFoundError on 404", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      jsonResponse(
        { status_code: 34, status_message: "The resource could not be found." },
        { status: 404 },
      ),
    );
    const tmdb = createTMDB({
      accessToken: "test-token",
      fetch: fetchMock,
    });

    await expect(
      tmdb.request({ method: "GET", path: "/3/movie/99999999", access: "public" }),
    ).rejects.toBeInstanceOf(TMDBNotFoundError);
  });

  it("throws TMDBRateLimitError with retryAfterMs on 429", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      jsonResponse(
        { status_code: 25, status_message: "Rate limit exceeded" },
        { status: 429, headers: { "Retry-After": "3" } },
      ),
    );
    const tmdb = createTMDB({
      accessToken: "test-token",
      retry: { attempts: 0 },
      fetch: fetchMock,
    });

    const err = await tmdb
      .request({ method: "GET", path: "/3/movie/550", access: "public" })
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(TMDBRateLimitError);
    expect((err as TMDBRateLimitError).retryAfterMs).toBe(3000);
  });

  it("throws TMDBParseError on invalid JSON", async () => {
    const fetchMock = vi.fn<typeof fetch>(
      async () => new Response("not-json", { status: 200 }),
    );
    const tmdb = createTMDB({
      accessToken: "test-token",
      fetch: fetchMock,
    });

    await expect(
      tmdb.request({ method: "GET", path: "/3/movie/550", access: "public" }),
    ).rejects.toBeInstanceOf(TMDBParseError);
  });

  it("never leaks accessToken or session_id in errors", async () => {
    const secretToken = "super-secret-bearer-token";
    const secretSession = "super-secret-session-id";
    const fetchMock = vi.fn<typeof fetch>(async () => {
      throw new Error("socket hang up");
    });
    const tmdb = createTMDB({
      accessToken: secretToken,
      retry: { attempts: 0 },
      fetch: fetchMock,
    });

    const err = await tmdb
      .request({
        method: "GET",
        path: "/3/account/1",
        access: "user",
        query: { session_id: secretSession },
      })
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(TMDBNetworkError);
    const serialized = JSON.stringify(err) + String((err as Error).message);
    expect(serialized).not.toContain(secretToken);
    expect(serialized).not.toContain(secretSession);
  });
});

describe("retry, timeout, and abort", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("retries GET public operations on 503 and succeeds", async () => {
    let calls = 0;
    const fetchMock = vi.fn<typeof fetch>(async () => {
      calls++;
      if (calls < 3) {
        return jsonResponse({ status_message: "Service unavailable" }, { status: 503 });
      }
      return jsonResponse({ id: 550 });
    });

    const tmdb = createTMDB({
      accessToken: "test-token",
      retry: { attempts: 2, baseDelayMs: 1 },
      fetch: fetchMock,
    });

    const res = await tmdb.request<{ id: number }>({
      method: "GET",
      path: "/3/movie/550",
      access: "public",
    });

    expect(res).toEqual({ id: 550 });
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("honours Retry-After header on 429", async () => {
    vi.useFakeTimers();
    let calls = 0;
    const fetchMock = vi.fn<typeof fetch>(async () => {
      calls++;
      if (calls === 1) {
        return jsonResponse(
          { status_message: "Too many requests" },
          { status: 429, headers: { "Retry-After": "2" } },
        );
      }
      return jsonResponse({ ok: true });
    });

    const tmdb = createTMDB({
      accessToken: "test-token",
      retry: { attempts: 1, baseDelayMs: 10 },
      fetch: fetchMock,
    });

    const promise = tmdb.request({
      method: "GET",
      path: "/3/movie/550",
      access: "public",
    });

    await vi.advanceTimersByTimeAsync(1999);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    await expect(promise).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("never retries write operations, including GET write operations", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      jsonResponse({ status_message: "Server error" }, { status: 500 }),
    );
    const tmdb = createTMDB({
      accessToken: "test-token",
      retry: { attempts: 2, baseDelayMs: 1 },
      fetch: fetchMock,
    });

    await expect(
      tmdb.request({
        method: "GET",
        path: "/4/list/1/clear",
        access: "write",
      }),
    ).rejects.toBeInstanceOf(TMDBHttpError);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("throws TMDBTimeoutError when request exceeds timeoutMs", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn<typeof fetch>(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => {
            reject(new DOMException("Aborted", "AbortError"));
          });
        }),
    );

    const tmdb = createTMDB({
      accessToken: "test-token",
      timeoutMs: 100,
      retry: { attempts: 0 },
      fetch: fetchMock,
    });

    const promise = tmdb.request({
      method: "GET",
      path: "/3/movie/550",
      access: "public",
    });
    const assertion = expect(promise).rejects.toBeInstanceOf(TMDBTimeoutError);

    await vi.advanceTimersByTimeAsync(100);
    await assertion;
  });

  it("rethrows caller AbortSignal reason unchanged", async () => {
    const customReason = new Error("user-cancelled");
    const controller = new AbortController();
    const fetchMock = vi.fn<typeof fetch>(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => {
            reject(init.signal?.reason);
          });
        }),
    );

    const tmdb = createTMDB({
      accessToken: "test-token",
      retry: { attempts: 2, baseDelayMs: 10 },
      fetch: fetchMock,
    });

    const promise = tmdb.request({
      method: "GET",
      path: "/3/movie/550",
      access: "public",
      options: { signal: controller.signal },
    });

    controller.abort(customReason);
    await expect(promise).rejects.toBe(customReason);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
