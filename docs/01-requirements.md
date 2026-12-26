# 01. Overview & Requirements

## Summary
`@movienighthq/tmdb` is a zero-dependency TypeScript SDK covering the TMDB API (v3 and v4) for both server and client environments.

## Capabilities
- All **152 v3** operations and **21 v4** operations (173 total).
- Every API method returns a `Promise` of a typed result.
- Works on Node.js 18+, Bun, Deno, Cloudflare Workers, browsers, React Native, Electron, and Tauri.
- Built-in Web-Standard proxy handler (`@movienighthq/tmdb/server`) and Next.js App Router adapter (`@movienighthq/tmdb/next`).
- Two connection modes: direct (server) and proxy (client).
- Typed errors, automatic retries on safe GET requests, pagination (`paginate`), typed `append_to_response`, and `imageUrl` helper.
- React hooks and TanStack Query v5 factories (`@movienighthq/tmdb/react` and `@movienighthq/tmdb/react/queries`).
- Install: `npm i @movienighthq/tmdb`.

## Scope Exclusions
- v1 and v2 of the TMDB API.
- Non-JavaScript clients (Flutter, Swift, Kotlin) — they can call the server proxy over HTTP.
- v3 `api_key` query auth (only Bearer Read Access Token auth is used).
- Built-in persistent cache.

## Legal & Attribution (TMDB FAQ)
- Free for non-commercial use with attribution. Projects whose primary purpose is earning revenue require a commercial license from TMDB.
- Apps using the SDK must display the following notice in an About or Credits section:
  > "This product uses the TMDB API but is not endorsed or certified by TMDB."
- Display an approved TMDB logo, less prominent than the app's own logo, with color and aspect ratio unchanged.
- Review TMDB's [API Terms of Use](https://www.themoviedb.org/api-terms-of-use) before release.
