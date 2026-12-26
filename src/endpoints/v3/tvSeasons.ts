import type { RequestOptions, Requester } from "../../core/request.js";
import type {
  AppendResult,
  TvSeasonAppendKey,
  TvSeasonAppendMap,
} from "../../types/append.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type TvSeasonsChangesParams = OperationQuery<"tv-season-changes-by-id">;
export type TvSeasonsChangesResponse = V3Response<"tv-season-changes-by-id">;

export type TvSeasonsDetailsParams<
  K extends readonly TvSeasonAppendKey[] = readonly TvSeasonAppendKey[],
> = Omit<OperationQuery<"tv-season-details">, "append_to_response"> & {
  append_to_response?: K;
};
export type TvSeasonsDetailsResponse<
  K extends readonly TvSeasonAppendKey[] = readonly [],
> = AppendResult<V3Response<"tv-season-details">, TvSeasonAppendMap, K>;

export type TvSeasonsAccountStatesParams = OperationQuery<"tv-season-account-states">;
export type TvSeasonsAccountStatesResponse = V3Response<"tv-season-account-states">;

export type TvSeasonsAggregateCreditsParams = OperationQuery<"tv-season-aggregate-credits">;
export type TvSeasonsAggregateCreditsResponse = V3Response<"tv-season-aggregate-credits">;

export type TvSeasonsCreditsParams = OperationQuery<"tv-season-credits">;
export type TvSeasonsCreditsResponse = V3Response<"tv-season-credits">;

export type TvSeasonsExternalIdsParams = OperationQuery<"tv-season-external-ids">;
export type TvSeasonsExternalIdsResponse = V3Response<"tv-season-external-ids">;

export type TvSeasonsImagesParams = OperationQuery<"tv-season-images">;
export type TvSeasonsImagesResponse = V3Response<"tv-season-images">;

export type TvSeasonsTranslationsParams = OperationQuery<"tv-season-translations">;
export type TvSeasonsTranslationsResponse = V3Response<"tv-season-translations">;

export type TvSeasonsVideosParams = OperationQuery<"tv-season-videos">;
export type TvSeasonsVideosResponse = V3Response<"tv-season-videos">;

export type TvSeasonsWatchProvidersParams = OperationQuery<"tv-season-watch-providers">;
export type TvSeasonsWatchProvidersResponse = V3Response<"tv-season-watch-providers">;

export function createTvSeasonsNamespace(request: Requester) {
  return {
    changes(
      seasonId: number,
      params?: TvSeasonsChangesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsChangesResponse>(
        request,
        "tvSeasons.changes",
        { season_id: seasonId },
        params,
        undefined,
        options,
      );
    },
    details<const K extends readonly TvSeasonAppendKey[] = readonly []>(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsDetailsParams<K>,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsDetailsResponse<K>>(
        request,
        "tvSeasons.details",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    accountStates(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsAccountStatesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsAccountStatesResponse>(
        request,
        "tvSeasons.accountStates",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    aggregateCredits(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsAggregateCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsAggregateCreditsResponse>(
        request,
        "tvSeasons.aggregateCredits",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    credits(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsCreditsResponse>(
        request,
        "tvSeasons.credits",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    externalIds(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsExternalIdsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsExternalIdsResponse>(
        request,
        "tvSeasons.externalIds",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    images(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsImagesResponse>(
        request,
        "tvSeasons.images",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    translations(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsTranslationsResponse>(
        request,
        "tvSeasons.translations",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    videos(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsVideosParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsVideosResponse>(
        request,
        "tvSeasons.videos",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
    watchProviders(
      seriesId: number,
      seasonNumber: number,
      params?: TvSeasonsWatchProvidersParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSeasonsWatchProvidersResponse>(
        request,
        "tvSeasons.watchProviders",
        { series_id: seriesId, season_number: seasonNumber },
        params,
        undefined,
        options,
      );
    },
  };
}

export type TvSeasonsNamespace = ReturnType<typeof createTvSeasonsNamespace>;
