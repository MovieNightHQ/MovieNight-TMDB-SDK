import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { ENDPOINT_REGISTRY, type EndpointEntry } from "../src/endpoints/registry.js";

const INFINITE_OPS = new Set([
  "account.favoriteMovies",
  "account.favoriteTv",
  "account.lists",
  "account.ratedMovies",
  "account.ratedTv",
  "account.ratedTvEpisodes",
  "account.watchlistMovies",
  "account.watchlistTv",
  "changes.movies",
  "changes.people",
  "changes.tv",
  "discover.movie",
  "discover.tv",
  "guestSessions.ratedMovies",
  "guestSessions.ratedTv",
  "guestSessions.ratedTvEpisodes",
  "keywords.movies",
  "lists.details",
  "movies.nowPlaying",
  "movies.popular",
  "movies.topRated",
  "movies.upcoming",
  "movies.changes",
  "movies.lists",
  "movies.recommendations",
  "movies.reviews",
  "movies.similar",
  "people.popular",
  "people.changes",
  "people.taggedImages",
  "search.collections",
  "search.companies",
  "search.keywords",
  "search.movies",
  "search.multi",
  "search.people",
  "search.tv",
  "tv.airingToday",
  "tv.onTheAir",
  "tv.popular",
  "tv.topRated",
  "tv.changes",
  "tv.lists",
  "tv.recommendations",
  "tv.reviews",
  "tv.similar",
  "tvSeasons.changes",
  "v4.account.lists",
  "v4.account.favoriteMovies",
  "v4.account.favoriteTv",
  "v4.account.ratedMovies",
  "v4.account.ratedTv",
  "v4.account.movieRecommendations",
  "v4.account.tvRecommendations",
  "v4.account.movieWatchlist",
  "v4.account.tvWatchlist",
  "v4.lists.details",
]);

const REQUIRED_PARAMS_OPS = new Set([
  "find.byExternalId",
  "lists.delete",
  "lists.addMovie",
  "lists.clear",
  "lists.removeMovie",
  "lists.create",
  "movies.rate",
  "tv.rate",
  "tvEpisodes.rate",
  "account.setFavorite",
  "account.setWatchlist",
  "auth.deleteSession",
  "auth.createSessionFromV4Token",
  "auth.createSession",
  "auth.validateWithLogin",
  "search.collections",
  "search.companies",
  "search.keywords",
  "search.movies",
  "search.multi",
  "search.people",
  "search.tv",
  "v4.auth.createAccessToken",
  "v4.auth.logout",
  "v4.lists.create",
  "v4.lists.update",
  "v4.lists.addItems",
  "v4.lists.updateItems",
  "v4.lists.removeItems",
  "v4.lists.itemStatus",
]);

const STRING_PATH_PARAMS = new Set([
  "credit_id",
  "external_id",
  "guest_session_id",
  "review_id",
  "tv_episode_group_id",
  "account_object_id",
]);

function toCamel(s: string): string {
  return s.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}

function toPascal(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function getPathParams(path: string): string[] {
  return [...path.matchAll(/\{([^}]+)\}/g)].map((m) => {
    const raw = m[1]!;
    const camel = toCamel(raw);
    const tsType =
      raw === "time_window"
        ? "TrendingTimeWindow"
        : STRING_PATH_PARAMS.has(raw)
          ? "string"
          : "number";
    return `${camel}: ${tsType}`;
  });
}

function getTypePrefix(entry: EndpointEntry): string {
  return entry.id.split(".").map(toPascal).join("");
}

function getHookName(entry: EndpointEntry): string {
  const base = "use" + entry.id.split(".").map(toPascal).join("");
  return INFINITE_OPS.has(entry.id) ? `\`${base}\` / \`${base}Infinite\`` : `\`${base}\``;
}

async function main() {
  const groups = new Map<string, EndpointEntry[]>();
  for (const entry of ENDPOINT_REGISTRY) {
    const parts = entry.id.split(".");
    const group = parts.length === 3 ? `${parts[0]}.${parts[1]}` : parts[0]!;
    const list = groups.get(group) ?? [];
    list.push(entry);
    groups.set(group, list);
  }

  const lines: string[] = [
    "# @movienighthq/tmdb API Reference",
    "",
    `Auto-generated from \`src/endpoints/registry.ts\` (${ENDPOINT_REGISTRY.length} operations: 152 v3 + 21 v4).`,
    "",
    "- **Access classes**:",
    "  - `public`: catalogue data — retried automatically on GET failures, cacheable, allowed by the proxy by default.",
    "  - `user`: private user data — retried on GET failures, never cached, requires `authorize` in the proxy and `userKey` in React hooks.",
    "  - `write`: mutates state (including GET operations like `auth.createRequestToken`, `auth.createGuestSession`, and `v4.lists.clear`) — never retried automatically, requires `authorize` in the proxy, exposed as React mutations.",
    "",
  ];

  for (const [group, entries] of groups.entries()) {
    lines.push(`## \`tmdb.${group}\``);
    lines.push("");
    lines.push("| Method | Parameters | Return Type | Access | React Hook |");
    lines.push("|---|---|---|---|---|");

    for (const entry of entries) {
      const parts = entry.id.split(".");
      const methodName = parts[parts.length - 1]!;
      const prefix = getTypePrefix(entry);
      const pathArgs = getPathParams(entry.path);

      const hasNoParams =
        entry.id === "v4.lists.delete" || entry.id === "v4.lists.clear";
      const paramsArg = hasNoParams
        ? null
        : `params${REQUIRED_PARAMS_OPS.has(entry.id) ? "" : "?"}: ${prefix}Params`;
      const allArgs = [...pathArgs, ...(paramsArg ? [paramsArg] : []), "options?: RequestOptions"].join(", ");

      lines.push(
        `| \`${methodName}\` | \`(${allArgs})\` | \`Promise<${prefix}Response>\` | \`${entry.access}\` | ${getHookName(entry)} |`,
      );
    }

    lines.push("");
  }

  await mkdir(resolve(process.cwd(), "guides"), { recursive: true });
  await writeFile(
    resolve(process.cwd(), "guides/api-reference.md"),
    lines.join("\n"),
    "utf8",
  );
  console.log("Generated guides/api-reference.md");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
