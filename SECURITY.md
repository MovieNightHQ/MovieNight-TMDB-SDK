# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in `@movienighthq/tmdb` (for example, in the server proxy, header/query sanitization, or token handling), please **do not** open a public GitHub issue.

Instead, report it privately via GitHub Security Advisories on the `MovieNightHQ/MovieNight-TMDB-SDK` repository.

## Best Practices for Users

- **Never** embed your TMDB Read Access Token (`TMDB_ACCESS_TOKEN`) in browser, mobile (React Native), or desktop (Electron/Tauri) client builds.
- Always route client requests through `@movienighthq/tmdb/server` or `@movienighthq/tmdb/next`.
- Restrict `cors.origins` to your exact frontend origins and enable `rateLimit` in production.
- Always provide an `authorize(req, operation)` callback if you expose any `user` or `write` operations in `allow`.
