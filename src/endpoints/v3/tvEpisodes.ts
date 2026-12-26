import type { RequestOptions, Requester } from "../../core/request.js";
import type {
  AppendResult,
  TvEpisodeAppendKey,
  TvEpisodeAppendMap,
} from "../../types/append.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type TvEpisodesChangesParams = OperationQuery<"tv-episode-changes-by-id">;
export type TvEpisodesChangesResponse = V3Response<"tv-episode-changes-by-id">;

export type TvEpisodesDetailsParams<
  K extends readonly TvEpisodeAppendKey[] = readonly TvEpisodeAppendKey[],
> = Omit<OperationQuery<"tv-episode-details">, "append_to_response"> & {
  append_to_response?: K;
};
export type TvEpisodesDetailsResponse<
  K extends readonly TvEpisodeAppendKey[] = readonly [],
> = AppendResult<V3Response<"tv-episode-details">, TvEpisodeAppendMap, K>;

export type TvEpisodesAccountStatesParams = OperationQuery<"tv-episode-account-states">;
export type TvEpisodesAccountStatesResponse = V3Response<"tv-episode-account-states">;

export type TvEpisodesCreditsParams = OperationQuery<"tv-episode-credits">;
export type TvEpisodesCreditsResponse = V3Response<"tv-episode-credits">;

export type TvEpisodesExternalIdsParams = OperationQuery<"tv-episode-external-ids">;
export type TvEpisodesExternalIdsResponse = V3Response<"tv-episode-external-ids">;

export type TvEpisodesImagesParams = OperationQuery<"tv-episode-images">;
export type TvEpisodesImagesResponse = V3Response<"tv-episode-images">;

export type TvEpisodesDeleteRatingParams = OperationQuery<"tv-episode-delete-rating">;
export type TvEpisodesDeleteRatingResponse = V3Response<"tv-episode-delete-rating">;

export interface TvEpisodesRateParams extends OperationQuery<"tv-episode-add-rating"> {
  value: number;
}
export type TvEpisodesRateResponse = V3Response<"tv-episode-add-rating">;

export type TvEpisodesTranslationsParams = OperationQuery<"tv-episode-translations">;
export type TvEpisodesTranslationsResponse = V3Response<"tv-episode-translations">;

export type TvEpisodesVideosParams = OperationQuery<"tv-episode-videos">;
export type TvEpisodesVideosResponse = V3Response<"tv-episode-videos">;

export function createTvEpisodesNamespace(request: Requester) {
  return {
    changes(
      episodeId: number,
      params?: TvEpisodesChangesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesChangesResponse>(
        request,
        "tvEpisodes.changes",
        { episode_id: episodeId },
        params,
        undefined,
        options,
      );
    },
    details<const K extends readonly TvEpisodeAppendKey[] = readonly []>(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesDetailsParams<K>,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesDetailsResponse<K>>(
        request,
        "tvEpisodes.details",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    accountStates(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesAccountStatesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesAccountStatesResponse>(
        request,
        "tvEpisodes.accountStates",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    credits(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesCreditsResponse>(
        request,
        "tvEpisodes.credits",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    externalIds(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesExternalIdsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesExternalIdsResponse>(
        request,
        "tvEpisodes.externalIds",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    images(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesImagesResponse>(
        request,
        "tvEpisodes.images",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    deleteRating(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesDeleteRatingParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesDeleteRatingResponse>(
        request,
        "tvEpisodes.deleteRating",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    rate(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params: TvEpisodesRateParams,
      options?: RequestOptions,
    ) {
      const { value, ...query } = params;
      return callEndpoint<TvEpisodesRateResponse>(
        request,
        "tvEpisodes.rate",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        query,
        { value },
        options,
      );
    },
    translations(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesTranslationsResponse>(
        request,
        "tvEpisodes.translations",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
    videos(
      seriesId: number,
      seasonNumber: number,
      episodeNumber: number,
      params?: TvEpisodesVideosParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodesVideosResponse>(
        request,
        "tvEpisodes.videos",
        {
          series_id: seriesId,
          season_number: seasonNumber,
          episode_number: episodeNumber,
        },
        params,
        undefined,
        options,
      );
    },
  };
}

export type TvEpisodesNamespace = ReturnType<typeof createTvEpisodesNamespace>;
