import {
  ENDPOINT_REGISTRY,
  type EndpointEntry,
  type EndpointId,
} from "../endpoints/registry.js";

const UPSTREAM_ORIGIN = "https://api.themoviedb.org";
const MAX_BODY_BYTES = 64 * 1024; // 64 KB
const DEFAULT_CACHE_TTL_SECONDS = 300;

const NUMERIC_PATH_PARAMS = new Set([
  "account_id",
  "collection_id",
  "company_id",
  "keyword_id",
  "list_id",
  "movie_id",
  "network_id",
  "person_id",
  "series_id",
  "season_id",
  "season_number",
  "episode_id",
  "episode_number",
]);

export interface TMDBProxyOptions {
  accessToken: string;
  basePath?: string;
  allow?: readonly EndpointId[];
  authorize?: (
    req: Request,
    operation: EndpointEntry,
  ) => boolean | Promise<boolean>;
  cors?: {
    origins: readonly string[];
  };
  cache?: {
    ttlSeconds?: number;
  };
  rateLimit?: (req: Request) => boolean | Promise<boolean>;
  fetch?: typeof fetch;
}

interface CompiledRoute {
  readonly entry: EndpointEntry;
  readonly segments: readonly { name?: string; literal?: string }[];
}

function compileRoutes(allowedIds: Set<string>): CompiledRoute[] {
  const routes: CompiledRoute[] = [];
  for (const entry of ENDPOINT_REGISTRY) {
    if (!allowedIds.has(entry.id)) continue;
    const parts = entry.path.split("/").filter(Boolean);
    const segments = parts.map((part) => {
      if (part.startsWith("{") && part.endsWith("}")) {
        return { name: part.slice(1, -1) };
      }
      return { literal: part };
    });
    routes.push({ entry, segments });
  }
  return routes;
}

function matchRoute(
  method: string,
  pathname: string,
  routes: readonly CompiledRoute[],
): EndpointEntry | undefined {
  const parts = pathname.split("/").filter(Boolean);
  for (const route of routes) {
    if (route.entry.method !== method) continue;
    if (route.segments.length !== parts.length) continue;

    let matched = true;
    for (let i = 0; i < route.segments.length; i++) {
      const seg = route.segments[i]!;
      const val = parts[i]!;
      if (seg.literal !== undefined) {
        if (seg.literal !== val) {
          matched = false;
          break;
        }
      } else if (seg.name !== undefined) {
        if (!val) {
          matched = false;
          break;
        }
        if (NUMERIC_PATH_PARAMS.has(seg.name) && !/^\d+$/.test(val)) {
          matched = false;
          break;
        }
        if (
          seg.name === "time_window" &&
          val !== "day" &&
          val !== "week"
        ) {
          matched = false;
          break;
        }
      }
    }

    if (matched) {
      return route.entry;
    }
  }
  return undefined;
}

function hasUnsafePathChars(rawPath: string): boolean {
  if (
    rawPath.includes("\\") ||
    rawPath.includes("..") ||
    rawPath.includes("//") ||
    rawPath.includes("://") ||
    /%2f/i.test(rawPath) ||
    /%5c/i.test(rawPath)
  ) {
    return true;
  }
  return false;
}

function sanitizeAndStripBasePath(
  rawPathname: string,
  basePath: string,
): string | null {
  if (hasUnsafePathChars(rawPathname)) {
    return null;
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return null;
  }

  if (hasUnsafePathChars(decoded)) {
    return null;
  }

  if (basePath) {
    if (decoded === basePath) {
      return "/";
    }
    if (!decoded.startsWith(`${basePath}/`)) {
      return null;
    }
    return decoded.slice(basePath.length);
  }

  return decoded;
}

function buildCorsHeaders(
  req: Request,
  allowedOrigins: readonly string[],
): Record<string, string> {
  const origin = req.headers.get("origin");
  if (!origin || !allowedOrigins.includes(origin)) {
    return {};
  }
  return {
    "Access-Control-Allow-Origin": origin,
    Vary: "Origin",
  };
}

function jsonErrorResponse(
  status: number,
  message: string,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify({ status_message: message }), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function createTMDBProxy(
  options: TMDBProxyOptions,
): (req: Request) => Promise<Response> {
  if (!options.accessToken) {
    throw new Error("createTMDBProxy requires `accessToken`.");
  }

  const fetchImpl = options.fetch ?? globalThis.fetch;
  if (typeof fetchImpl !== "function") {
    throw new Error("No `fetch` implementation found for createTMDBProxy.");
  }

  const basePath = (options.basePath ?? "/api/tmdb").replace(/\/+$/, "");
  const allowedIds = new Set<string>(
    options.allow ??
      ENDPOINT_REGISTRY.filter((e) => e.access === "public").map((e) => e.id),
  );

  for (const id of allowedIds) {
    const entry = ENDPOINT_REGISTRY.find((e) => e.id === id);
    if (!entry) {
      throw new Error(`Unknown operation id in proxy allow list: ${id}`);
    }
    if ((entry.access === "user" || entry.access === "write") && !options.authorize) {
      throw new Error(
        `createTMDBProxy requires \`authorize\` when \`allow\` includes "${id}" (${entry.access}).`,
      );
    }
  }

  const routes = compileRoutes(allowedIds);
  const allowedOrigins = options.cors?.origins ?? [];
  const ttlSeconds = options.cache?.ttlSeconds ?? DEFAULT_CACHE_TTL_SECONDS;

  return async function handleRequest(req: Request): Promise<Response> {
    const corsHeaders = buildCorsHeaders(req, allowedOrigins);

    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders,
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, x-tmdb-user-token",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    if (options.rateLimit) {
      const allowed = await options.rateLimit(req);
      if (!allowed) {
        return jsonErrorResponse(429, "Too many requests", corsHeaders);
      }
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(req.url, "http://localhost");
    } catch {
      return jsonErrorResponse(400, "Invalid request URL", corsHeaders);
    }

    const tmdbPath = sanitizeAndStripBasePath(parsedUrl.pathname, basePath);
    if (!tmdbPath) {
      return jsonErrorResponse(404, "Not found", corsHeaders);
    }

    const matched = matchRoute(req.method.toUpperCase(), tmdbPath, routes);
    if (!matched) {
      return jsonErrorResponse(404, "Not found", corsHeaders);
    }

    if (matched.access === "user" || matched.access === "write") {
      if (!options.authorize) {
        return jsonErrorResponse(403, "Forbidden", corsHeaders);
      }
      const authorized = await options.authorize(req, matched);
      if (!authorized) {
        return jsonErrorResponse(403, "Forbidden", corsHeaders);
      }
    }

    const upstreamUrl = new URL(tmdbPath, UPSTREAM_ORIGIN);
    let hasSessionQuery = false;
    for (const [key, value] of parsedUrl.searchParams.entries()) {
      const lower = key.toLowerCase();
      if (lower === "api_key") continue;
      if (lower === "session_id" || lower === "guest_session_id") {
        hasSessionQuery = true;
      }
      upstreamUrl.searchParams.append(key, value);
    }

    const userToken = req.headers.get("x-tmdb-user-token");
    const useUserToken =
      Boolean(userToken) &&
      (matched.access === "user" || matched.access === "write");

    const upstreamHeaders = new Headers();
    upstreamHeaders.set("Accept", "application/json");
    upstreamHeaders.set(
      "Authorization",
      `Bearer ${useUserToken ? userToken! : options.accessToken}`,
    );

    const contentType = req.headers.get("content-type");
    if (contentType) {
      upstreamHeaders.set("Content-Type", contentType);
    }
    const acceptLanguage = req.headers.get("accept-language");
    if (acceptLanguage) {
      upstreamHeaders.set("Accept-Language", acceptLanguage);
    }

    let bodyBuffer: ArrayBuffer | undefined;
    if (req.method !== "GET" && req.method !== "HEAD") {
      const contentLengthHeader = req.headers.get("content-length");
      if (contentLengthHeader !== null) {
        const declaredLength = Number(contentLengthHeader);
        if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
          return jsonErrorResponse(413, "Payload too large", corsHeaders);
        }
      }

      bodyBuffer = await req.arrayBuffer();
      if (bodyBuffer.byteLength > MAX_BODY_BYTES) {
        return jsonErrorResponse(413, "Payload too large", corsHeaders);
      }
    }

    const upstreamRes = await fetchImpl(upstreamUrl.toString(), {
      method: req.method,
      headers: upstreamHeaders,
      body: bodyBuffer && bodyBuffer.byteLength > 0 ? bodyBuffer : undefined,
      redirect: "manual",
    });

    const responseHeaders = new Headers();
    const resContentType = upstreamRes.headers.get("content-type");
    if (resContentType) {
      responseHeaders.set("Content-Type", resContentType);
    }
    const retryAfter = upstreamRes.headers.get("retry-after");
    if (retryAfter) {
      responseHeaders.set("Retry-After", retryAfter);
    }

    const isCacheable =
      matched.access === "public" &&
      matched.method === "GET" &&
      upstreamRes.ok &&
      !hasSessionQuery &&
      !userToken &&
      ttlSeconds > 0;

    responseHeaders.set(
      "Cache-Control",
      isCacheable ? `public, max-age=${ttlSeconds}` : "no-store",
    );

    for (const [k, v] of Object.entries(corsHeaders)) {
      responseHeaders.set(k, v);
    }

    return new Response(upstreamRes.body, {
      status: upstreamRes.status,
      headers: responseHeaders,
    });
  };
}
