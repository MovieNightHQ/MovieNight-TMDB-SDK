import { createTMDBRoute } from "@movienighthq/tmdb/next";
import { createTMDBProxy } from "@movienighthq/tmdb/server";

// Minimal Next.js App Router route: app/api/tmdb/[...path]/route.ts
export const { GET, POST, PUT, DELETE, OPTIONS } = createTMDBRoute({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  basePath: "/api/tmdb",
  cors: {
    origins: ["https://movienight.example.com"],
  },
  cache: {
    ttlSeconds: 300,
  },
  rateLimit: async (_req) => {
    // Return false to respond with 429 Too Many Requests
    return true;
  },
});

// Advanced Web-Standard proxy (Hono, Bun, Deno, Cloudflare Workers)
// Exposes user/write operations with a mandatory authorize callback.
export const customProxyHandler = createTMDBProxy({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  basePath: "/api/tmdb",
  allow: [
    "movies.popular",
    "movies.details",
    "search.movies",
    "v4.account.lists",
    "movies.rate",
  ],
  authorize: async (req, operation) => {
    if (operation.access === "public") return true;
    return req.headers.get("x-app-session") !== null;
  },
  cors: {
    origins: ["https://movienight.example.com"],
  },
});
