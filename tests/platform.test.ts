import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";

const DIST_DIR = resolve(process.cwd(), "dist");

describe("platform checks", () => {
  it("imports built ESM entry points and makes a call", async () => {
    const esmCore = await import("../dist/index.js");
    const esmServer = await import("../dist/server/proxy.js");
    const esmNext = await import("../dist/next/index.js");

    const fetchMock = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ id: 550, title: "Fight Club" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    );

    const tmdb = esmCore.createTMDB({
      accessToken: "test-token",
      fetch: fetchMock,
    });
    const movie = await tmdb.movies.details(550);
    expect(movie.id).toBe(550);

    const proxy = esmServer.createTMDBProxy({
      accessToken: "test-token",
      fetch: fetchMock,
    });
    const proxyRes = await proxy(
      new Request("http://localhost/api/tmdb/3/movie/550"),
    );
    expect(proxyRes.status).toBe(200);

    const route = esmNext.createTMDBRoute({
      accessToken: "test-token",
      fetch: fetchMock,
    });
    const nextRes = await route.GET(
      new Request("http://localhost/api/tmdb/3/movie/550"),
    );
    expect(nextRes.status).toBe(200);
  });

  it("imports built CJS entry points and makes a call", async () => {
    const require = createRequire(import.meta.url);
    const cjsCore = require("../dist/index.cjs") as typeof import("../src/index.js");
    const cjsServer = require("../dist/server/proxy.cjs") as typeof import("../src/server/proxy.js");
    const cjsNext = require("../dist/next/index.cjs") as typeof import("../src/next/index.js");

    const fetchMock = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ id: 550 }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    );

    const tmdb = cjsCore.createTMDB({
      baseUrl: "/api/tmdb",
      fetch: fetchMock,
    });
    const movie = await tmdb.movies.details(550);
    expect(movie.id).toBe(550);
    expect(typeof cjsServer.createTMDBProxy).toBe("function");
    expect(typeof cjsNext.createTMDBRoute).toBe("function");
  });

  it("contains no Node built-ins, Buffer, process, URL.searchParams, or AbortSignal.timeout/any in core", () => {
    const esmBundle = readFileSync(resolve(DIST_DIR, "index.js"), "utf8");
    const cjsBundle = readFileSync(resolve(DIST_DIR, "index.cjs"), "utf8");

    for (const bundle of [esmBundle, cjsBundle]) {
      expect(bundle).not.toMatch(/node:(fs|path|http|https|crypto|url|stream)/);
      expect(bundle).not.toContain("URLSearchParams");
      expect(bundle).not.toContain(".searchParams");
      expect(bundle).not.toContain("AbortSignal.timeout");
      expect(bundle).not.toContain("AbortSignal.any");
      expect(bundle).not.toMatch(/\bBuffer\b/);
      expect(bundle).not.toMatch(/\bprocess\./);
    }
  });

  it("preserves 'use client' directive at the top of dist/react/index.js and .cjs", () => {
    const reactEsm = readFileSync(resolve(DIST_DIR, "react/index.js"), "utf8");
    const reactCjs = readFileSync(resolve(DIST_DIR, "react/index.cjs"), "utf8");

    expect(reactEsm.startsWith('"use client";')).toBe(true);
    expect(reactCjs.startsWith('"use client";')).toBe(true);
  });
});
