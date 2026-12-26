import type { TMDBClient } from "../client.js";

const SECRET_KEYS = new Set([
  "session_id",
  "guest_session_id",
  "accessToken",
  "access_token",
  "request_token",
  "password",
  "username",
]);

export function sanitizeKeyObject(
  obj: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
  if (!obj) return undefined;
  const clean: Record<string, unknown> = {};
  let hasKeys = false;
  for (const key of Object.keys(obj)) {
    if (SECRET_KEYS.has(key)) continue;
    const val = obj[key];
    if (val === undefined) continue;
    clean[key] = val;
    hasKeys = true;
  }
  return hasKeys ? clean : undefined;
}

export function resolveLocaleKey(
  client: TMDBClient,
  params?: Record<string, unknown>,
): { language?: string; region?: string } {
  const language =
    typeof params?.language === "string"
      ? params.language
      : client.config.language;
  const region =
    typeof params?.region === "string" ? params.region : client.config.region;
  return {
    ...(language !== undefined ? { language } : {}),
    ...(region !== undefined ? { region } : {}),
  };
}

export const tmdbKeys = {
  all: ["tmdb"] as const,
  public: () => ["tmdb", "public"] as const,
  user: (userKey: string) => ["tmdb", userKey] as const,
  namespace: (scope: string, namespace: string) =>
    ["tmdb", scope, namespace] as const,
  operation: (
    scope: string,
    namespace: string,
    method: string,
    pathParams?: Record<string, unknown>,
    params?: Record<string, unknown>,
    locale?: { language?: string; region?: string },
  ) =>
    [
      "tmdb",
      scope,
      namespace,
      method,
      sanitizeKeyObject(pathParams),
      sanitizeKeyObject(params),
      locale ?? {},
    ] as const,
};
