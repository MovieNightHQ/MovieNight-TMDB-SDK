import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type GuestSessionsRatedMoviesParams =
  OperationQuery<"guest-session-rated-movies">;
export type GuestSessionsRatedMoviesResponse =
  V3Response<"guest-session-rated-movies">;

export type GuestSessionsRatedTvParams =
  OperationQuery<"guest-session-rated-tv">;
export type GuestSessionsRatedTvResponse =
  V3Response<"guest-session-rated-tv">;

export type GuestSessionsRatedTvEpisodesParams =
  OperationQuery<"guest-session-rated-tv-episodes">;
export type GuestSessionsRatedTvEpisodesResponse =
  V3Response<"guest-session-rated-tv-episodes">;

export function createGuestSessionsNamespace(request: Requester) {
  return {
    ratedMovies(
      guestSessionId: string,
      params?: GuestSessionsRatedMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<GuestSessionsRatedMoviesResponse>(
        request,
        "guestSessions.ratedMovies",
        { guest_session_id: guestSessionId },
        params,
        undefined,
        options,
      );
    },
    ratedTv(
      guestSessionId: string,
      params?: GuestSessionsRatedTvParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<GuestSessionsRatedTvResponse>(
        request,
        "guestSessions.ratedTv",
        { guest_session_id: guestSessionId },
        params,
        undefined,
        options,
      );
    },
    ratedTvEpisodes(
      guestSessionId: string,
      params?: GuestSessionsRatedTvEpisodesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<GuestSessionsRatedTvEpisodesResponse>(
        request,
        "guestSessions.ratedTvEpisodes",
        { guest_session_id: guestSessionId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type GuestSessionsNamespace = ReturnType<
  typeof createGuestSessionsNamespace
>;
