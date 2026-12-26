# 08. Platforms

| Platform | Mode | Notes |
|---|---|---|
| Node 18+, Bun, Deno, Cloudflare Workers | Direct | Uses global `fetch` |
| Next.js Server Components | Direct | Pass `next` / `cache` through `RequestOptions` |
| Browser | Proxy | Cross-origin proxy requires `cors.origins` |
| React Native | Proxy | Use an absolute `baseUrl` |
| Electron, Tauri | Proxy | Allow webview origin in `cors.origins`; Tauri can inject its HTTP `fetch` |

Never ship the app Read Access Token in web, mobile, or desktop client builds.

## React Native & runtime constraints
- Query strings are built with `encodeURIComponent` (no `URL.searchParams` in core).
- Timeouts use `AbortController` and `setTimeout` with listener cleanup (no `AbortSignal.timeout` or `AbortSignal.any`).
- No Node.js built-ins, `Buffer`, or `process` in the core bundle.
- Ships both ESM and CJS builds with `.d.ts` and `.d.cts` declarations.
