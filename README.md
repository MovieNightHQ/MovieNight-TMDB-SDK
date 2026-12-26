![@movienighthq/tmdb](public/sdk-banner.jpg)

# `@movienighthq/tmdb`

Zero-dependency TypeScript SDK for the TMDB API (all **152 v3** and **21 v4** operations), with a Web-Standard server proxy, Next.js App Router adapter, and TanStack Query v5 React hooks.

## Install

```bash
npm install @movienighthq/tmdb
```

Optional peer dependencies for React hooks:

```bash
npm install @tanstack/react-query react
```

## Quick Start

```ts
import { createTMDB, imageUrl } from "@movienighthq/tmdb";

// Server (direct mode)
const tmdb = createTMDB({ accessToken: process.env.TMDB_ACCESS_TOKEN! });
const movie = await tmdb.movies.details(550, {
  append_to_response: ["credits", "videos"],
});
const poster = imageUrl(movie.poster_path, "w500");
```

## Documentation

- **[User Guide](guides/user-guide.md)** — Beginner step-by-step setup: TMDB token, Next.js proxy, React hooks, React Native, deployment checklist, attribution, troubleshooting, and FAQ.
- **[Developer Guide](guides/developer-guide.md)** — Full SDK reference: configuration, auth flows, namespaces, errors, retries, pagination, `append_to_response`, image URLs, React hooks, and proxy security.
- **[API Reference](guides/api-reference.md)** — Auto-generated table of all 173 methods, parameters, return types, access classes, and React hooks.

## Attribution

> "This product uses the TMDB API but is not endorsed or certified by TMDB."
