import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type DiscoverMovieParams = OperationQuery<"discover-movie">;
export type DiscoverMovieResponse = V3Response<"discover-movie">;

export type DiscoverTvParams = OperationQuery<"discover-tv">;
export type DiscoverTvResponse = V3Response<"discover-tv">;

export function createDiscoverNamespace(request: Requester) {
  return {
    movie(params?: DiscoverMovieParams, options?: RequestOptions) {
      return callEndpoint<DiscoverMovieResponse>(
        request,
        "discover.movie",
        undefined,
        params,
        undefined,
        options,
      );
    },
    tv(params?: DiscoverTvParams, options?: RequestOptions) {
      return callEndpoint<DiscoverTvResponse>(
        request,
        "discover.tv",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type DiscoverNamespace = ReturnType<typeof createDiscoverNamespace>;
