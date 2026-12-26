import type { RequestOptions, Requester } from "../../core/request.js";
import type {
  AppendResult,
  MovieAppendKey,
  MovieAppendMap,
} from "../../types/append.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type MoviesLatestParams = OperationQuery<"movie-latest-id">;
export type MoviesLatestResponse = V3Response<"movie-latest-id">;

export type MoviesNowPlayingParams = OperationQuery<"movie-now-playing-list">;
export type MoviesNowPlayingResponse = V3Response<"movie-now-playing-list">;

export type MoviesPopularParams = OperationQuery<"movie-popular-list">;
export type MoviesPopularResponse = V3Response<"movie-popular-list">;

export type MoviesTopRatedParams = OperationQuery<"movie-top-rated-list">;
export type MoviesTopRatedResponse = V3Response<"movie-top-rated-list">;

export type MoviesUpcomingParams = OperationQuery<"movie-upcoming-list">;
export type MoviesUpcomingResponse = V3Response<"movie-upcoming-list">;

export type MoviesDetailsParams<
  K extends readonly MovieAppendKey[] = readonly MovieAppendKey[],
> = Omit<OperationQuery<"movie-details">, "append_to_response"> & {
  append_to_response?: K;
};
export type MoviesDetailsResponse<
  K extends readonly MovieAppendKey[] = readonly [],
> = AppendResult<V3Response<"movie-details">, MovieAppendMap, K>;

export type MoviesAccountStatesParams = OperationQuery<"movie-account-states">;
export type MoviesAccountStatesResponse = V3Response<"movie-account-states">;

export type MoviesAlternativeTitlesParams = OperationQuery<"movie-alternative-titles">;
export type MoviesAlternativeTitlesResponse = V3Response<"movie-alternative-titles">;

export type MoviesChangesParams = OperationQuery<"movie-changes">;
export type MoviesChangesResponse = V3Response<"movie-changes">;

export type MoviesCreditsParams = OperationQuery<"movie-credits">;
export type MoviesCreditsResponse = V3Response<"movie-credits">;

export type MoviesExternalIdsParams = OperationQuery<"movie-external-ids">;
export type MoviesExternalIdsResponse = V3Response<"movie-external-ids">;

export type MoviesImagesParams = OperationQuery<"movie-images">;
export type MoviesImagesResponse = V3Response<"movie-images">;

export type MoviesKeywordsParams = OperationQuery<"movie-keywords">;
export type MoviesKeywordsResponse = V3Response<"movie-keywords">;

export type MoviesListsParams = OperationQuery<"movie-lists">;
export type MoviesListsResponse = V3Response<"movie-lists">;

export type MoviesDeleteRatingParams = OperationQuery<"movie-delete-rating">;
export type MoviesDeleteRatingResponse = V3Response<"movie-delete-rating">;

export interface MoviesRateParams extends OperationQuery<"movie-add-rating"> {
  value: number;
}
export type MoviesRateResponse = V3Response<"movie-add-rating">;

export type MoviesRecommendationsParams = OperationQuery<"movie-recommendations">;
export type MoviesRecommendationsResponse = V3Response<"movie-recommendations">;

export type MoviesReleaseDatesParams = OperationQuery<"movie-release-dates">;
export type MoviesReleaseDatesResponse = V3Response<"movie-release-dates">;

export type MoviesReviewsParams = OperationQuery<"movie-reviews">;
export type MoviesReviewsResponse = V3Response<"movie-reviews">;

export type MoviesSimilarParams = OperationQuery<"movie-similar">;
export type MoviesSimilarResponse = V3Response<"movie-similar">;

export type MoviesTranslationsParams = OperationQuery<"movie-translations">;
export type MoviesTranslationsResponse = V3Response<"movie-translations">;

export type MoviesVideosParams = OperationQuery<"movie-videos">;
export type MoviesVideosResponse = V3Response<"movie-videos">;

export type MoviesWatchProvidersParams = OperationQuery<"movie-watch-providers">;
export type MoviesWatchProvidersResponse = V3Response<"movie-watch-providers">;

export function createMoviesNamespace(request: Requester) {
  return {
    latest(params?: MoviesLatestParams, options?: RequestOptions) {
      return callEndpoint<MoviesLatestResponse>(
        request,
        "movies.latest",
        undefined,
        params,
        undefined,
        options,
      );
    },
    nowPlaying(params?: MoviesNowPlayingParams, options?: RequestOptions) {
      return callEndpoint<MoviesNowPlayingResponse>(
        request,
        "movies.nowPlaying",
        undefined,
        params,
        undefined,
        options,
      );
    },
    popular(params?: MoviesPopularParams, options?: RequestOptions) {
      return callEndpoint<MoviesPopularResponse>(
        request,
        "movies.popular",
        undefined,
        params,
        undefined,
        options,
      );
    },
    topRated(params?: MoviesTopRatedParams, options?: RequestOptions) {
      return callEndpoint<MoviesTopRatedResponse>(
        request,
        "movies.topRated",
        undefined,
        params,
        undefined,
        options,
      );
    },
    upcoming(params?: MoviesUpcomingParams, options?: RequestOptions) {
      return callEndpoint<MoviesUpcomingResponse>(
        request,
        "movies.upcoming",
        undefined,
        params,
        undefined,
        options,
      );
    },
    details<const K extends readonly MovieAppendKey[] = readonly []>(
      movieId: number,
      params?: MoviesDetailsParams<K>,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesDetailsResponse<K>>(
        request,
        "movies.details",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    accountStates(
      movieId: number,
      params?: MoviesAccountStatesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesAccountStatesResponse>(
        request,
        "movies.accountStates",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    alternativeTitles(
      movieId: number,
      params?: MoviesAlternativeTitlesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesAlternativeTitlesResponse>(
        request,
        "movies.alternativeTitles",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    changes(
      movieId: number,
      params?: MoviesChangesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesChangesResponse>(
        request,
        "movies.changes",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    credits(
      movieId: number,
      params?: MoviesCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesCreditsResponse>(
        request,
        "movies.credits",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    externalIds(
      movieId: number,
      params?: MoviesExternalIdsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesExternalIdsResponse>(
        request,
        "movies.externalIds",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    images(
      movieId: number,
      params?: MoviesImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesImagesResponse>(
        request,
        "movies.images",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    keywords(
      movieId: number,
      params?: MoviesKeywordsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesKeywordsResponse>(
        request,
        "movies.keywords",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    lists(
      movieId: number,
      params?: MoviesListsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesListsResponse>(
        request,
        "movies.lists",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    deleteRating(
      movieId: number,
      params?: MoviesDeleteRatingParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesDeleteRatingResponse>(
        request,
        "movies.deleteRating",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    rate(
      movieId: number,
      params: MoviesRateParams,
      options?: RequestOptions,
    ) {
      const { value, ...query } = params;
      return callEndpoint<MoviesRateResponse>(
        request,
        "movies.rate",
        { movie_id: movieId },
        query,
        { value },
        options,
      );
    },
    recommendations(
      movieId: number,
      params?: MoviesRecommendationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesRecommendationsResponse>(
        request,
        "movies.recommendations",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    releaseDates(
      movieId: number,
      params?: MoviesReleaseDatesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesReleaseDatesResponse>(
        request,
        "movies.releaseDates",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    reviews(
      movieId: number,
      params?: MoviesReviewsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesReviewsResponse>(
        request,
        "movies.reviews",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    similar(
      movieId: number,
      params?: MoviesSimilarParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesSimilarResponse>(
        request,
        "movies.similar",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    translations(
      movieId: number,
      params?: MoviesTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesTranslationsResponse>(
        request,
        "movies.translations",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    videos(
      movieId: number,
      params?: MoviesVideosParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesVideosResponse>(
        request,
        "movies.videos",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
    watchProviders(
      movieId: number,
      params?: MoviesWatchProvidersParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<MoviesWatchProvidersResponse>(
        request,
        "movies.watchProviders",
        { movie_id: movieId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type MoviesNamespace = ReturnType<typeof createMoviesNamespace>;
