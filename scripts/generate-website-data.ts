import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { ENDPOINT_REGISTRY } from "../src/endpoints/registry.js";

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

const APPEND_KEYS: Record<string, string[]> = {
  "movies.details": [
    "account_states",
    "alternative_titles",
    "changes",
    "credits",
    "external_ids",
    "images",
    "keywords",
    "lists",
    "recommendations",
    "release_dates",
    "reviews",
    "similar",
    "translations",
    "videos",
    "watch/providers",
  ],
  "tv.details": [
    "account_states",
    "aggregate_credits",
    "alternative_titles",
    "changes",
    "content_ratings",
    "credits",
    "episode_groups",
    "external_ids",
    "images",
    "keywords",
    "lists",
    "recommendations",
    "reviews",
    "screened_theatrically",
    "similar",
    "translations",
    "videos",
    "watch/providers",
  ],
  "tvSeasons.details": [
    "account_states",
    "aggregate_credits",
    "credits",
    "external_ids",
    "images",
    "translations",
    "videos",
    "watch/providers",
  ],
  "tvEpisodes.details": [
    "account_states",
    "credits",
    "external_ids",
    "images",
    "translations",
    "videos",
  ],
  "people.details": [
    "changes",
    "combined_credits",
    "external_ids",
    "images",
    "movie_credits",
    "tagged_images",
    "translations",
    "tv_credits",
  ],
};

const V4_PARAMS_MAP: Record<string, { name: string; type: string; required: boolean }[]> = {
  "v4.auth.createRequestToken": [{ name: "redirect_to", type: "string", required: false }],
  "v4.auth.createAccessToken": [{ name: "request_token", type: "string", required: true }],
  "v4.auth.logout": [{ name: "access_token", type: "string", required: true }],
  "v4.account.lists": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
  ],
  "v4.account.favoriteMovies": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4SortBy", required: false },
  ],
  "v4.account.favoriteTv": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4SortBy", required: false },
  ],
  "v4.account.ratedMovies": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4SortBy", required: false },
  ],
  "v4.account.ratedTv": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4SortBy", required: false },
  ],
  "v4.account.movieRecommendations": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
  ],
  "v4.account.tvRecommendations": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
  ],
  "v4.account.movieWatchlist": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4SortBy", required: false },
  ],
  "v4.account.tvWatchlist": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4SortBy", required: false },
  ],
  "v4.lists.details": [
    { name: "page", type: "number", required: false },
    { name: "language", type: "string", required: false },
    { name: "sort_by", type: "V4ListSortBy", required: false },
  ],
  "v4.lists.create": [
    { name: "name", type: "string", required: true },
    { name: "iso_639_1", type: "string", required: true },
    { name: "description", type: "string", required: false },
    { name: "iso_3166_1", type: "string", required: false },
    { name: "public", type: "boolean", required: false },
  ],
  "v4.lists.update": [
    { name: "name", type: "string", required: false },
    { name: "description", type: "string", required: false },
    { name: "public", type: "boolean", required: false },
    { name: "sort_by", type: "V4ListSortBy", required: false },
  ],
  "v4.lists.delete": [],
  "v4.lists.addItems": [{ name: "items", type: "V4ListItemInput[]", required: true }],
  "v4.lists.updateItems": [{ name: "items", type: "V4ListItemUpdateInput[]", required: true }],
  "v4.lists.removeItems": [{ name: "items", type: "V4ListItemInput[]", required: true }],
  "v4.lists.clear": [],
  "v4.lists.itemStatus": [
    { name: "media_id", type: "number", required: true },
    { name: "media_type", type: '"movie" | "tv"', required: true },
  ],
};

function toPascal(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface ParamField {
  name: string;
  type: string;
  required: boolean;
}

function parseV3Spec(dts: string) {
  const lines = dts.split("\n");
  // 1. Map "METHOD /3/path" -> operationId
  const pathToOp = new Map<string, string>();
  let curPath = "";
  for (const l of lines) {
    const pm = l.match(/^\s+"(\/3\/[^"]+)":/);
    if (pm) {
      curPath = pm[1]!;
      continue;
    }
    const om = l.match(/^\s+(get|post|put|delete):\s*operations\["([^"]+)"\]/);
    if (om && curPath) {
      pathToOp.set(`${om[1]!.toUpperCase()} ${curPath}`, om[2]!);
    }
    if (l.startsWith("}")) break;
  }

  // 2. Parse query params for each operationId
  const opQueryParams = new Map<string, ParamField[]>();
  for (let i = 0; i < lines.length; i++) {
    const opMatch = lines[i]!.match(/^    "([^"]+)": \{$/);
    if (!opMatch) continue;
    const opId = opMatch[1]!;
    const params: ParamField[] = [];

    // Scan until next top-level operation or end of operations
    let inQuery = false;
    let queryIndent = 0;
    for (let j = i + 1; j < lines.length; j++) {
      const line = lines[j]!;
      if (/^    "[^"]+": \{$/.test(line) || line.startsWith("}")) break;

      if (!inQuery) {
        const qm = line.match(/^(\s+)query\??: \{$/);
        if (qm) {
          inQuery = true;
          queryIndent = qm[1]!.length;
        }
      } else {
        if (line.startsWith(" ".repeat(queryIndent) + "}")) {
          inQuery = false;
          break;
        }
        const fm = line.match(
          new RegExp(`^\\s{${queryIndent + 4}}(?:"([^"]+)"|([a-zA-Z0-9_]+))(\\??): (.+);$`),
        );
        if (fm) {
          const name = (fm[1] ?? fm[2])!;
          const required = fm[3] !== "?";
          const type = fm[4]!.trim();
          params.push({ name, type, required });
        }
      }
    }
    opQueryParams.set(opId, params);
  }

  return { pathToOp, opQueryParams };
}

async function main() {
  const v3Text = await readFile(
    resolve(process.cwd(), "src/types/generated/v3.d.ts"),
    "utf8",
  );
  const { pathToOp, opQueryParams } = parseV3Spec(v3Text);

  const items = ENDPOINT_REGISTRY.map((entry) => {
    const parts = entry.id.split(".");
    const namespace = parts.length === 3 ? `${parts[0]}.${parts[1]}` : parts[0]!;
    const methodName = parts[parts.length - 1]!;
    const prefix = parts.map(toPascal).join("");
    const hook = "use" + prefix;
    const infiniteHook = INFINITE_OPS.has(entry.id) ? `${hook}Infinite` : null;
    const pathParams = [...entry.path.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]!);

    let params: ParamField[] = [];
    if (entry.version === 3) {
      const opId = pathToOp.get(`${entry.method} ${entry.path}`);
      if (opId) {
        params = [...(opQueryParams.get(opId) ?? [])];
      }
      if (entry.id.endsWith(".rate")) {
        params.unshift({ name: "value", type: "number", required: true });
      } else if (entry.id === "account.setFavorite") {
        params.unshift(
          { name: "media_type", type: '"movie" | "tv"', required: true },
          { name: "media_id", type: "number", required: true },
          { name: "favorite", type: "boolean", required: true },
        );
      } else if (entry.id === "account.setWatchlist") {
        params.unshift(
          { name: "media_type", type: '"movie" | "tv"', required: true },
          { name: "media_id", type: "number", required: true },
          { name: "watchlist", type: "boolean", required: true },
        );
      } else if (entry.id === "lists.create") {
        params.unshift(
          { name: "name", type: "string", required: true },
          { name: "description", type: "string", required: false },
          { name: "language", type: "string", required: false },
        );
      } else if (entry.id === "lists.addMovie" || entry.id === "lists.removeMovie") {
        params.unshift({ name: "media_id", type: "number", required: true });
      } else if (entry.id === "auth.deleteSession") {
        params.push({ name: "session_id", type: "string", required: true });
      } else if (entry.id === "auth.createSessionFromV4Token") {
        params.push({ name: "access_token", type: "string", required: true });
      } else if (entry.id === "auth.createSession") {
        params.push({ name: "request_token", type: "string", required: true });
      } else if (entry.id === "auth.validateWithLogin") {
        params.push(
          { name: "username", type: "string", required: true },
          { name: "password", type: "string", required: true },
          { name: "request_token", type: "string", required: true },
        );
      }
    } else {
      params = [...(V4_PARAMS_MAP[entry.id] ?? [])];
    }

    const hasNoParams =
      entry.id === "v4.lists.delete" || entry.id === "v4.lists.clear";

    return {
      id: entry.id,
      namespace,
      methodName,
      version: entry.version,
      http: entry.method,
      path: entry.path,
      pathParams,
      params,
      paramsType: hasNoParams ? null : `${prefix}Params`,
      responseType: `${prefix}Response`,
      appendKeys: APPEND_KEYS[entry.id] ?? [],
      access: entry.access,
      supportsLanguage: Boolean("supportsLanguage" in entry && entry.supportsLanguage),
      supportsRegion: Boolean("supportsRegion" in entry && entry.supportsRegion),
      hasBody: Boolean("hasBody" in entry && entry.hasBody),
      hook,
      infiniteHook,
    };
  });

  const outDir = resolve(process.cwd(), "../website/src/data");
  await mkdir(outDir, { recursive: true });
  await writeFile(
    resolve(outDir, "endpoints.json"),
    JSON.stringify(items, null, 2),
    "utf8",
  );
  console.log(`Generated ../website/src/data/endpoints.json (${items.length} operations)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
