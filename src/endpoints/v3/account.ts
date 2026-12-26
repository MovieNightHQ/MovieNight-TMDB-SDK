import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type AccountDetailsParams = OperationQuery<"account-details">;
export type AccountDetailsResponse = V3Response<"account-details">;

export interface AccountSetFavoriteParams
  extends OperationQuery<"account-add-favorite"> {
  media_type: "movie" | "tv";
  media_id: number;
  favorite: boolean;
}
export type AccountSetFavoriteResponse = V3Response<"account-add-favorite">;

export type AccountFavoriteMoviesParams = OperationQuery<"account-get-favorites">;
export type AccountFavoriteMoviesResponse = V3Response<"account-get-favorites">;

export type AccountFavoriteTvParams = OperationQuery<"account-favorite-tv">;
export type AccountFavoriteTvResponse = V3Response<"account-favorite-tv">;

export type AccountListsParams = OperationQuery<"account-lists">;
export type AccountListsResponse = V3Response<"account-lists">;

export type AccountRatedMoviesParams = OperationQuery<"account-rated-movies">;
export type AccountRatedMoviesResponse = V3Response<"account-rated-movies">;

export type AccountRatedTvParams = OperationQuery<"account-rated-tv">;
export type AccountRatedTvResponse = V3Response<"account-rated-tv">;

export type AccountRatedTvEpisodesParams =
  OperationQuery<"account-rated-tv-episodes">;
export type AccountRatedTvEpisodesResponse =
  V3Response<"account-rated-tv-episodes">;

export interface AccountSetWatchlistParams
  extends OperationQuery<"account-add-to-watchlist"> {
  media_type: "movie" | "tv";
  media_id: number;
  watchlist: boolean;
}
export type AccountSetWatchlistResponse =
  V3Response<"account-add-to-watchlist">;

export type AccountWatchlistMoviesParams =
  OperationQuery<"account-watchlist-movies">;
export type AccountWatchlistMoviesResponse =
  V3Response<"account-watchlist-movies">;

export type AccountWatchlistTvParams = OperationQuery<"account-watchlist-tv">;
export type AccountWatchlistTvResponse = V3Response<"account-watchlist-tv">;

export function createAccountNamespace(request: Requester) {
  return {
    details(
      accountId: number,
      params?: AccountDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountDetailsResponse>(
        request,
        "account.details",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    setFavorite(
      accountId: number,
      params: AccountSetFavoriteParams,
      options?: RequestOptions,
    ) {
      const { media_type, media_id, favorite, ...query } = params;
      return callEndpoint<AccountSetFavoriteResponse>(
        request,
        "account.setFavorite",
        { account_id: accountId },
        query,
        { media_type, media_id, favorite },
        options,
      );
    },
    favoriteMovies(
      accountId: number,
      params?: AccountFavoriteMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountFavoriteMoviesResponse>(
        request,
        "account.favoriteMovies",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    favoriteTv(
      accountId: number,
      params?: AccountFavoriteTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountFavoriteTvResponse>(
        request,
        "account.favoriteTv",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    lists(
      accountId: number,
      params?: AccountListsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountListsResponse>(
        request,
        "account.lists",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    ratedMovies(
      accountId: number,
      params?: AccountRatedMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountRatedMoviesResponse>(
        request,
        "account.ratedMovies",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    ratedTv(
      accountId: number,
      params?: AccountRatedTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountRatedTvResponse>(
        request,
        "account.ratedTv",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    ratedTvEpisodes(
      accountId: number,
      params?: AccountRatedTvEpisodesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountRatedTvEpisodesResponse>(
        request,
        "account.ratedTvEpisodes",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    setWatchlist(
      accountId: number,
      params: AccountSetWatchlistParams,
      options?: RequestOptions,
    ) {
      const { media_type, media_id, watchlist, ...query } = params;
      return callEndpoint<AccountSetWatchlistResponse>(
        request,
        "account.setWatchlist",
        { account_id: accountId },
        query,
        { media_type, media_id, watchlist },
        options,
      );
    },
    watchlistMovies(
      accountId: number,
      params?: AccountWatchlistMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountWatchlistMoviesResponse>(
        request,
        "account.watchlistMovies",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
    watchlistTv(
      accountId: number,
      params?: AccountWatchlistTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AccountWatchlistTvResponse>(
        request,
        "account.watchlistTv",
        { account_id: accountId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type AccountNamespace = ReturnType<typeof createAccountNamespace>;
