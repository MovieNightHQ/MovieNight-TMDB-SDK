import type { QueryValue, RequestOptions, Requester } from "../../core/request.js";
import type {
  V4AccountFavoriteMoviesParams,
  V4AccountFavoriteMoviesResponse,
  V4AccountFavoriteTvParams,
  V4AccountFavoriteTvResponse,
  V4AccountListsParams,
  V4AccountListsResponse,
  V4AccountMovieRecommendationsParams,
  V4AccountMovieRecommendationsResponse,
  V4AccountMovieWatchlistParams,
  V4AccountMovieWatchlistResponse,
  V4AccountRatedMoviesParams,
  V4AccountRatedMoviesResponse,
  V4AccountRatedTvParams,
  V4AccountRatedTvResponse,
  V4AccountTvRecommendationsParams,
  V4AccountTvRecommendationsResponse,
  V4AccountTvWatchlistParams,
  V4AccountTvWatchlistResponse,
} from "../../types/v4.js";
import { callEndpoint } from "../helpers.js";

export function createV4AccountNamespace(request: Requester) {
  return {
    lists(
      accountObjectId: string,
      params?: V4AccountListsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountListsResponse>(
        request,
        "v4.account.lists",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    favoriteMovies(
      accountObjectId: string,
      params?: V4AccountFavoriteMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountFavoriteMoviesResponse>(
        request,
        "v4.account.favoriteMovies",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    favoriteTv(
      accountObjectId: string,
      params?: V4AccountFavoriteTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountFavoriteTvResponse>(
        request,
        "v4.account.favoriteTv",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    ratedMovies(
      accountObjectId: string,
      params?: V4AccountRatedMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountRatedMoviesResponse>(
        request,
        "v4.account.ratedMovies",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    ratedTv(
      accountObjectId: string,
      params?: V4AccountRatedTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountRatedTvResponse>(
        request,
        "v4.account.ratedTv",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    movieRecommendations(
      accountObjectId: string,
      params?: V4AccountMovieRecommendationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountMovieRecommendationsResponse>(
        request,
        "v4.account.movieRecommendations",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    tvRecommendations(
      accountObjectId: string,
      params?: V4AccountTvRecommendationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountTvRecommendationsResponse>(
        request,
        "v4.account.tvRecommendations",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    movieWatchlist(
      accountObjectId: string,
      params?: V4AccountMovieWatchlistParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountMovieWatchlistResponse>(
        request,
        "v4.account.movieWatchlist",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    tvWatchlist(
      accountObjectId: string,
      params?: V4AccountTvWatchlistParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AccountTvWatchlistResponse>(
        request,
        "v4.account.tvWatchlist",
        { account_object_id: accountObjectId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
  };
}

export type V4AccountNamespace = ReturnType<typeof createV4AccountNamespace>;
