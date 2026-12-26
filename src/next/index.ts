import { type TMDBProxyOptions, createTMDBProxy } from "../server/proxy.js";

export type TMDBRouteOptions = TMDBProxyOptions;

export function createTMDBRoute(options: TMDBRouteOptions) {
  const handler = createTMDBProxy(options);
  return {
    GET: handler,
    POST: handler,
    PUT: handler,
    DELETE: handler,
    OPTIONS: handler,
  };
}
