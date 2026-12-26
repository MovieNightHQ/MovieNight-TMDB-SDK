import type { QueryValue, RequestOptions, Requester } from "../core/request.js";
import { ENDPOINT_BY_ID, type EndpointEntry } from "./registry.js";

export function getEndpoint(id: string): EndpointEntry {
  const entry = ENDPOINT_BY_ID.get(id);
  if (!entry) {
    throw new Error(`Unknown endpoint id in registry: ${id}`);
  }
  return entry;
}

export function buildPath(
  template: string,
  params: Record<string, string | number>,
): string {
  return template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    const val = params[key];
    if (val === undefined) {
      throw new Error(`Missing path parameter "${key}" for "${template}"`);
    }
    return encodeURIComponent(String(val));
  });
}

export function callEndpoint<T>(
  request: Requester,
  id: string,
  pathParams?: Record<string, string | number>,
  query?: Record<string, QueryValue>,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> {
  const entry = getEndpoint(id);
  const path = pathParams ? buildPath(entry.path, pathParams) : entry.path;

  return request<T>({
    method: entry.method,
    path,
    access: entry.access,
    query,
    body,
    supportsLanguage: entry.supportsLanguage,
    supportsRegion: entry.supportsRegion,
    options,
  });
}
