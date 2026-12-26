import { describe, expect, it, vi } from "vitest";
import { createTMDBRoute } from "../src/next/index.js";
import { createTMDBProxy } from "../src/server/proxy.js";

function okJson(body: unknown = { ok: true }) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("createTMDBProxy", () => {
  it("throws if allow includes user or write operation without authorize", () => {
    expect(() =>
      createTMDBProxy({
        accessToken: "app-token",
        allow: ["movies.details", "account.details"],
      }),
    ).toThrow();

    expect(() =>
      createTMDBProxy({
        accessToken: "app-token",
        allow: ["movies.rate"],
      }),
    ).toThrow();
  });

  it("rule 1: matches method AND path against registry, returns 404 otherwise", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      fetch: fetchMock,
    });

    // Wrong method for public GET endpoint
    const wrongMethod = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550", { method: "POST" }),
    );
    expect(wrongMethod.status).toBe(404);

    // Non-existent path
    const unknownPath = await handler(
      new Request("http://localhost/api/tmdb/3/evil/endpoint"),
    );
    expect(unknownPath.status).toBe(404);

    // User operation blocked by default allow list
    const userOp = await handler(
      new Request("http://localhost/api/tmdb/3/account/1"),
    );
    expect(userOp.status).toBe(404);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rule 2: rejects .., //, backslashes, encoded slashes, full URLs, and non-numeric ids", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      fetch: fetchMock,
    });

    const badUrls = [
      "http://localhost/api/tmdb/3/movie/../account/1",
      "http://localhost/api/tmdb/3/movie//550",
      "http://localhost/api/tmdb/3/movie/550%2fcredits",
      "http://localhost/api/tmdb/3/movie/550%5ccredits",
      "http://localhost/api/tmdb/3/movie/https://evil.com",
      "http://localhost/api/tmdb/3/movie/abc",
      "http://localhost/api/tmdb/3/trending/all/month",
    ];

    for (const url of badUrls) {
      const res = await handler(new Request(url));
      expect(res.status, `expected 404 for ${url}`).toBe(404);
    }

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rule 3: fixes upstream host to api.themoviedb.org and uses redirect: manual", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      fetch: fetchMock,
    });

    const res = await handler(
      new Request("https://myapp.example.com/api/tmdb/3/movie/550?language=en-US", {
        headers: { host: "evil.example.com" },
      }),
    );

    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [upstreamUrl, init] = fetchMock.mock.calls[0]!;
    expect(upstreamUrl).toBe(
      "https://api.themoviedb.org/3/movie/550?language=en-US",
    );
    expect(init?.redirect).toBe("manual");
  });

  it("rule 4: drops client Authorization, Cookie, and hop-by-hop headers", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      fetch: fetchMock,
    });

    await handler(
      new Request("http://localhost/api/tmdb/3/movie/550", {
        headers: {
          Authorization: "Bearer client-spoofed",
          Cookie: "session=secret",
          Connection: "keep-alive",
          "Keep-Alive": "timeout=5",
          "Transfer-Encoding": "chunked",
        },
      }),
    );

    const headers = fetchMock.mock.calls[0]?.[1]?.headers as Headers;
    expect(headers.get("authorization")).toBe("Bearer app-token");
    expect(headers.get("cookie")).toBeNull();
    expect(headers.get("connection")).toBeNull();
    expect(headers.get("keep-alive")).toBeNull();
    expect(headers.get("transfer-encoding")).toBeNull();
  });

  it("rule 5: uses x-tmdb-user-token only for allowed user/write operations", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      allow: ["movies.details", "v4.account.lists"],
      authorize: () => true,
      fetch: fetchMock,
    });

    // Public operation ignores x-tmdb-user-token and uses app token
    await handler(
      new Request("http://localhost/api/tmdb/3/movie/550", {
        headers: { "x-tmdb-user-token": "user-v4-token" },
      }),
    );
    const pubHeaders = fetchMock.mock.calls[0]?.[1]?.headers as Headers;
    expect(pubHeaders.get("authorization")).toBe("Bearer app-token");

    // User operation forwards x-tmdb-user-token as Bearer
    await handler(
      new Request("http://localhost/api/tmdb/4/account/acc1/lists", {
        headers: { "x-tmdb-user-token": "user-v4-token" },
      }),
    );
    const userHeaders = fetchMock.mock.calls[1]?.[1]?.headers as Headers;
    expect(userHeaders.get("authorization")).toBe("Bearer user-v4-token");
  });

  it("rule 6: strips api_key from query string", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      fetch: fetchMock,
    });

    await handler(
      new Request(
        "http://localhost/api/tmdb/3/movie/550?api_key=leaked&language=ar-EG",
      ),
    );

    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.themoviedb.org/3/movie/550?language=ar-EG",
    );
  });

  it("rule 7: caches public GET responses and sets no-store for user/write/session requests", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      allow: ["movies.details", "account.details", "movies.rate"],
      authorize: () => true,
      cache: { ttlSeconds: 120 },
      fetch: fetchMock,
    });

    const pubRes = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550"),
    );
    expect(pubRes.headers.get("cache-control")).toBe("public, max-age=120");

    const userRes = await handler(
      new Request("http://localhost/api/tmdb/3/account/1"),
    );
    expect(userRes.headers.get("cache-control")).toBe("no-store");

    const sessionRes = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550?session_id=s1"),
    );
    expect(sessionRes.headers.get("cache-control")).toBe("no-store");

    const writeRes = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550/rating", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ value: 8 }),
      }),
    );
    expect(writeRes.headers.get("cache-control")).toBe("no-store");
  });

  it("rule 9: rejects request bodies larger than 64 KB with 413", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      allow: ["movies.rate"],
      authorize: () => true,
      fetch: fetchMock,
    });

    const largeBody = "a".repeat(64 * 1024 + 1);
    const res = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550/rating", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: largeBody,
      }),
    );

    expect(res.status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("enforces CORS origins, rateLimit, and authorize", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson());
    const handler = createTMDBProxy({
      accessToken: "app-token",
      allow: ["movies.details", "account.details"],
      authorize: (req) => req.headers.get("x-auth") === "ok",
      cors: { origins: ["https://movienight.app"] },
      rateLimit: (req) => req.headers.get("x-limited") !== "1",
      fetch: fetchMock,
    });

    // Allowed CORS origin on OPTIONS
    const preflight = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550", {
        method: "OPTIONS",
        headers: { Origin: "https://movienight.app" },
      }),
    );
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("access-control-allow-origin")).toBe(
      "https://movienight.app",
    );

    // Disallowed CORS origin
    const badCors = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550", {
        headers: { Origin: "https://evil.app" },
      }),
    );
    expect(badCors.headers.get("access-control-allow-origin")).toBeNull();

    // Rate limit 429
    const limited = await handler(
      new Request("http://localhost/api/tmdb/3/movie/550", {
        headers: { "x-limited": "1" },
      }),
    );
    expect(limited.status).toBe(429);

    // Authorize failure -> 403
    const forbidden = await handler(
      new Request("http://localhost/api/tmdb/3/account/1"),
    );
    expect(forbidden.status).toBe(403);
  });
});

describe("createTMDBRoute (Next.js adapter)", () => {
  it("exports GET, POST, PUT, DELETE, OPTIONS handlers", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => okJson({ id: 550 }));
    const route = createTMDBRoute({
      accessToken: "app-token",
      fetch: fetchMock,
    });

    const res = await route.GET(
      new Request("http://localhost/api/tmdb/3/movie/550"),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ id: 550 });

    const opts = await route.OPTIONS(
      new Request("http://localhost/api/tmdb/3/movie/550", {
        method: "OPTIONS",
      }),
    );
    expect(opts.status).toBe(204);
  });
});
