import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type TvEpisodeGroupsDetailsParams =
  OperationQuery<"tv-episode-group-details">;
export type TvEpisodeGroupsDetailsResponse =
  V3Response<"tv-episode-group-details">;

export function createTvEpisodeGroupsNamespace(request: Requester) {
  return {
    details(
      tvEpisodeGroupId: string,
      params?: TvEpisodeGroupsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<TvEpisodeGroupsDetailsResponse>(
        request,
        "tvEpisodeGroups.details",
        { tv_episode_group_id: tvEpisodeGroupId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type TvEpisodeGroupsNamespace = ReturnType<
  typeof createTvEpisodeGroupsNamespace
>;
