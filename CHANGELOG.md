# Changelog

All notable changes to `@movienighthq/tmdb` will be documented in this file.

## [0.1.1] - 2026-12-26

### Added
- Automatic npm publishing via GitHub Actions and npm Trusted Publishing (OIDC) in `.github/workflows/publish.yml`.
- CI workflow in `.github/workflows/ci.yml` across Node 18, 20, 22, and 24.
- Peer and dev dependency documentation in `README.md`.

## [0.1.0] - 2026-12-26

### Added
- Full TMDB API coverage: all **152 v3** operations and **21 v4** operations (`ENDPOINT_REGISTRY`).
- Core client (`createTMDB`) with direct mode (`Authorization: Bearer`) and proxy mode (`x-tmdb-user-token`), `AbortController` timeouts, retry/backoff with `Retry-After` support, and typed `TMDBError` hierarchy.
- Helpers: `paginate`, `imageUrl`, and typed `append_to_response` for movie, TV, TV season, TV episode, and person details.
- Web-Standard proxy handler (`@movienighthq/tmdb/server`) and Next.js App Router adapter (`@movienighthq/tmdb/next`) with allow-list, `authorize`, CORS, rate limiting, and `Cache-Control` rules.
- TanStack Query v5 factories (`@movienighthq/tmdb/react/queries`) and React hooks (`@movienighthq/tmdb/react`) for all 173 operations plus infinite queries.
- Guides (`guides/user-guide.md`, `guides/developer-guide.md`, `guides/api-reference.md`) and type-checked examples (`examples/`).
