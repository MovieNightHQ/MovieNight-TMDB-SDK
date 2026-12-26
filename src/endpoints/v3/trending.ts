import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type TrendingTimeWindow = "day" | "week";

export type TrendingAllParams = OperationQuery<"trending-all">;
export type TrendingAllResponse = V3Response<"trending-all">;

export type TrendingMoviesParams = OperationQuery<"trending-movies">;
export type TrendingMoviesResponse = V3Response<"trending-movies">;

export type TrendingPeopleParams = OperationQuery<"trending-people">;
export type TrendingPeopleResponse = V3Response<"trending-people">;

export type TrendingTvParams = OperationQuery<"trending-tv">;
export type TrendingTvResponse = V3Response<"trending-tv">;

export function createTrendingNamespace(request: Requester) {
  return {
    all(
      timeWindow: TrendingTimeWindow,
      params?: TrendingAllParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TrendingAllResponse>(
        request,
        "trending.all",
        { time_window: timeWindow },
        params,
        undefined,
        options,
      );
    },
    movies(
      timeWindow: TrendingTimeWindow,
      params?: TrendingMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TrendingMoviesResponse>(
        request,
        "trending.movies",
        { time_window: timeWindow },
        params,
        undefined,
        options,
      );
    },
    people(
      timeWindow: TrendingTimeWindow,
      params?: TrendingPeopleParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TrendingPeopleResponse>(
        request,
        "trending.people",
        { time_window: timeWindow },
        params,
        undefined,
        options,
      );
    },
    tv(
      timeWindow: TrendingTimeWindow,
      params?: TrendingTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TrendingTvResponse>(
        request,
        "trending.tv",
        { time_window: timeWindow },
        params,
        undefined,
        options,
      );
    },
  };
}

export type TrendingNamespace = ReturnType<typeof createTrendingNamespace>;
