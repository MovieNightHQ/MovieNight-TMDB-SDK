import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type WatchProvidersMovieParams =
  OperationQuery<"watch-providers-movie-list">;
export type WatchProvidersMovieResponse =
  V3Response<"watch-providers-movie-list">;

export type WatchProvidersRegionsParams =
  OperationQuery<"watch-providers-available-regions">;
export type WatchProvidersRegionsResponse =
  V3Response<"watch-providers-available-regions">;

export type WatchProvidersTvParams = OperationQuery<"watch-provider-tv-list">;
export type WatchProvidersTvResponse = V3Response<"watch-provider-tv-list">;

export function createWatchProvidersNamespace(request: Requester) {
  return {
    movie(params?: WatchProvidersMovieParams, options?: RequestOptions) {
      return callEndpoint<WatchProvidersMovieResponse>(
        request,
        "watchProviders.movie",
        undefined,
        params,
        undefined,
        options,
      );
    },
    regions(params?: WatchProvidersRegionsParams, options?: RequestOptions) {
      return callEndpoint<WatchProvidersRegionsResponse>(
        request,
        "watchProviders.regions",
        undefined,
        params,
        undefined,
        options,
      );
    },
    tv(params?: WatchProvidersTvParams, options?: RequestOptions) {
      return callEndpoint<WatchProvidersTvResponse>(
        request,
        "watchProviders.tv",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type WatchProvidersNamespace = ReturnType<
  typeof createWatchProvidersNamespace
>;
