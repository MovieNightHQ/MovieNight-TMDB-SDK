# Instructions for the AI agent

You are building `@movienighthq/tmdb`, a TypeScript SDK for the TMDB API.

## Read first, in this order
1. `docs/01-requirements.md`
2. `docs/02-architecture.md`
3. `docs/03-public-api.md`
4. `docs/04-endpoints-v3.md` and `docs/05-endpoints-v4.md`
5. `docs/06-auth.md`, `docs/07-proxy-server.md`, `docs/08-platforms.md`
6. `docs/09-testing.md`, `docs/10-build-release.md`
7. `docs/12-react.md`, `docs/13-hooks.md`
8. `docs/11-tasks.md` (your work order)

## Rules
- Follow the tasks in order. A task is done only when its acceptance checks pass.
- Do not invent endpoints, parameters or response fields. If the docs and TMDB's official reference disagree, TMDB wins: record the difference in `docs/DECISIONS.md`.
- Items marked **VERIFY** were not confirmed against an official page. Check them before relying on them.
- Zero runtime dependencies in the published package (React and TanStack Query are optional peers).
- Never put a real token in source, tests, fixtures or logs.
- Do not publish to npm. The owner does that.
- If you cannot reach TMDB's docs or spec, stop and ask the owner for the file. Do not guess.
