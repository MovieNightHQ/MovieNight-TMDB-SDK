import type { RequestOptions, Requester } from "../../core/request.js";
import type {
  AppendResult,
  TvAppendKey,
  TvAppendMap,
} from "../../types/append.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type TvAiringTodayParams = OperationQuery<"tv-series-airing-today-list">;
export type TvAiringTodayResponse = V3Response<"tv-series-airing-today-list">;

export type TvLatestParams = OperationQuery<"tv-series-latest-id">;
export type TvLatestResponse = V3Response<"tv-series-latest-id">;

export type TvOnTheAirParams = OperationQuery<"tv-series-on-the-air-list">;
export type TvOnTheAirResponse = V3Response<"tv-series-on-the-air-list">;

export type TvPopularParams = OperationQuery<"tv-series-popular-list">;
export type TvPopularResponse = V3Response<"tv-series-popular-list">;

export type TvTopRatedParams = OperationQuery<"tv-series-top-rated-list">;
export type TvTopRatedResponse = V3Response<"tv-series-top-rated-list">;

export type TvDetailsParams<
  K extends readonly TvAppendKey[] = readonly TvAppendKey[],
> = Omit<OperationQuery<"tv-series-details">, "append_to_response"> & {
  append_to_response?: K;
};
export type TvDetailsResponse<
  K extends readonly TvAppendKey[] = readonly [],
> = AppendResult<V3Response<"tv-series-details">, TvAppendMap, K>;

export type TvAccountStatesParams = OperationQuery<"tv-series-account-states">;
export type TvAccountStatesResponse = V3Response<"tv-series-account-states">;

export type TvAggregateCreditsParams = OperationQuery<"tv-series-aggregate-credits">;
export type TvAggregateCreditsResponse = V3Response<"tv-series-aggregate-credits">;

export type TvAlternativeTitlesParams = OperationQuery<"tv-series-alternative-titles">;
export type TvAlternativeTitlesResponse = V3Response<"tv-series-alternative-titles">;

export type TvChangesParams = OperationQuery<"tv-series-changes">;
export type TvChangesResponse = V3Response<"tv-series-changes">;

export type TvContentRatingsParams = OperationQuery<"tv-series-content-ratings">;
export type TvContentRatingsResponse = V3Response<"tv-series-content-ratings">;

export type TvCreditsParams = OperationQuery<"tv-series-credits">;
export type TvCreditsResponse = V3Response<"tv-series-credits">;

export type TvEpisodeGroupsParams = OperationQuery<"tv-series-episode-groups">;
export type TvEpisodeGroupsResponse = V3Response<"tv-series-episode-groups">;

export type TvExternalIdsParams = OperationQuery<"tv-series-external-ids">;
export type TvExternalIdsResponse = V3Response<"tv-series-external-ids">;

export type TvImagesParams = OperationQuery<"tv-series-images">;
export type TvImagesResponse = V3Response<"tv-series-images">;

export type TvKeywordsParams = OperationQuery<"tv-series-keywords">;
export type TvKeywordsResponse = V3Response<"tv-series-keywords">;

export type TvListsParams = OperationQuery<"lists-copy">;
export type TvListsResponse = V3Response<"lists-copy">;

export type TvDeleteRatingParams = OperationQuery<"tv-series-delete-rating">;
export type TvDeleteRatingResponse = V3Response<"tv-series-delete-rating">;

export interface TvRateParams extends OperationQuery<"tv-series-add-rating"> {
  value: number;
}
export type TvRateResponse = V3Response<"tv-series-add-rating">;

export type TvRecommendationsParams = OperationQuery<"tv-series-recommendations">;
export type TvRecommendationsResponse = V3Response<"tv-series-recommendations">;

export type TvReviewsParams = OperationQuery<"tv-series-reviews">;
export type TvReviewsResponse = V3Response<"tv-series-reviews">;

export type TvScreenedTheatricallyParams = OperationQuery<"tv-series-screened-theatrically">;
export type TvScreenedTheatricallyResponse = V3Response<"tv-series-screened-theatrically">;

export type TvSimilarParams = OperationQuery<"tv-series-similar">;
export type TvSimilarResponse = V3Response<"tv-series-similar">;

export type TvTranslationsParams = OperationQuery<"tv-series-translations">;
export type TvTranslationsResponse = V3Response<"tv-series-translations">;

export type TvVideosParams = OperationQuery<"tv-series-videos">;
export type TvVideosResponse = V3Response<"tv-series-videos">;

export type TvWatchProvidersParams = OperationQuery<"tv-series-watch-providers">;
export type TvWatchProvidersResponse = V3Response<"tv-series-watch-providers">;

export function createTvNamespace(request: Requester) {
  return {
    airingToday(params?: TvAiringTodayParams, options?: RequestOptions) {
      return callEndpoint<TvAiringTodayResponse>(
        request,
        "tv.airingToday",
        undefined,
        params,
        undefined,
        options,
      );
    },
    latest(params?: TvLatestParams, options?: RequestOptions) {
      return callEndpoint<TvLatestResponse>(
        request,
        "tv.latest",
        undefined,
        params,
        undefined,
        options,
      );
    },
    onTheAir(params?: TvOnTheAirParams, options?: RequestOptions) {
      return callEndpoint<TvOnTheAirResponse>(
        request,
        "tv.onTheAir",
        undefined,
        params,
        undefined,
        options,
      );
    },
    popular(params?: TvPopularParams, options?: RequestOptions) {
      return callEndpoint<TvPopularResponse>(
        request,
        "tv.popular",
        undefined,
        params,
        undefined,
        options,
      );
    },
    topRated(params?: TvTopRatedParams, options?: RequestOptions) {
      return callEndpoint<TvTopRatedResponse>(
        request,
        "tv.topRated",
        undefined,
        params,
        undefined,
        options,
      );
    },
    details<const K extends readonly TvAppendKey[] = readonly []>(
      seriesId: number,
      params?: TvDetailsParams<K>,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvDetailsResponse<K>>(
        request,
        "tv.details",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    accountStates(
      seriesId: number,
      params?: TvAccountStatesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvAccountStatesResponse>(
        request,
        "tv.accountStates",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    aggregateCredits(
      seriesId: number,
      params?: TvAggregateCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvAggregateCreditsResponse>(
        request,
        "tv.aggregateCredits",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    alternativeTitles(
      seriesId: number,
      params?: TvAlternativeTitlesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvAlternativeTitlesResponse>(
        request,
        "tv.alternativeTitles",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    changes(
      seriesId: number,
      params?: TvChangesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvChangesResponse>(
        request,
        "tv.changes",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    contentRatings(
      seriesId: number,
      params?: TvContentRatingsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvContentRatingsResponse>(
        request,
        "tv.contentRatings",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    credits(
      seriesId: number,
      params?: TvCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvCreditsResponse>(
        request,
        "tv.credits",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    episodeGroups(
      seriesId: number,
      params?: TvEpisodeGroupsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodeGroupsResponse>(
        request,
        "tv.episodeGroups",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    externalIds(
      seriesId: number,
      params?: TvExternalIdsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvExternalIdsResponse>(
        request,
        "tv.externalIds",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    images(
      seriesId: number,
      params?: TvImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvImagesResponse>(
        request,
        "tv.images",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    keywords(
      seriesId: number,
      params?: TvKeywordsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvKeywordsResponse>(
        request,
        "tv.keywords",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    lists(
      seriesId: number,
      params?: TvListsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvListsResponse>(
        request,
        "tv.lists",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    deleteRating(
      seriesId: number,
      params?: TvDeleteRatingParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvDeleteRatingResponse>(
        request,
        "tv.deleteRating",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    rate(
      seriesId: number,
      params: TvRateParams,
      options?: RequestOptions,
    ) {
      const { value, ...query } = params;
      return callEndpoint<TvRateResponse>(
        request,
        "tv.rate",
        { series_id: seriesId },
        query,
        { value },
        options,
      );
    },
    recommendations(
      seriesId: number,
      params?: TvRecommendationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvRecommendationsResponse>(
        request,
        "tv.recommendations",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    reviews(
      seriesId: number,
      params?: TvReviewsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvReviewsResponse>(
        request,
        "tv.reviews",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    screenedTheatrically(
      seriesId: number,
      params?: TvScreenedTheatricallyParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvScreenedTheatricallyResponse>(
        request,
        "tv.screenedTheatrically",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    similar(
      seriesId: number,
      params?: TvSimilarParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvSimilarResponse>(
        request,
        "tv.similar",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    translations(
      seriesId: number,
      params?: TvTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvTranslationsResponse>(
        request,
        "tv.translations",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    videos(
      seriesId: number,
      params?: TvVideosParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvVideosResponse>(
        request,
        "tv.videos",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
    watchProviders(
      seriesId: number,
      params?: TvWatchProvidersParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvWatchProvidersResponse>(
        request,
        "tv.watchProviders",
        { series_id: seriesId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type TvNamespace = ReturnType<typeof createTvNamespace>;
