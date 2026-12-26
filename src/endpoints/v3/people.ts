import type { RequestOptions, Requester } from "../../core/request.js";
import type {
  AppendResult,
  PersonAppendKey,
  PersonAppendMap,
} from "../../types/append.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type PeopleLatestParams = OperationQuery<"person-latest-id">;
export type PeopleLatestResponse = V3Response<"person-latest-id">;

export type PeoplePopularParams = OperationQuery<"person-popular-list">;
export type PeoplePopularResponse = V3Response<"person-popular-list">;

export type PeopleDetailsParams<
  K extends readonly PersonAppendKey[] = readonly PersonAppendKey[],
> = Omit<OperationQuery<"person-details">, "append_to_response"> & {
  append_to_response?: K;
};
export type PeopleDetailsResponse<
  K extends readonly PersonAppendKey[] = readonly [],
> = AppendResult<V3Response<"person-details">, PersonAppendMap, K>;

export type PeopleChangesParams = OperationQuery<"person-changes">;
export type PeopleChangesResponse = V3Response<"person-changes">;

export type PeopleCombinedCreditsParams =
  OperationQuery<"person-combined-credits">;
export type PeopleCombinedCreditsResponse =
  V3Response<"person-combined-credits">;

export type PeopleExternalIdsParams = OperationQuery<"person-external-ids">;
export type PeopleExternalIdsResponse = V3Response<"person-external-ids">;

export type PeopleImagesParams = OperationQuery<"person-images">;
export type PeopleImagesResponse = V3Response<"person-images">;

export type PeopleMovieCreditsParams = OperationQuery<"person-movie-credits">;
export type PeopleMovieCreditsResponse = V3Response<"person-movie-credits">;

export type PeopleTaggedImagesParams = OperationQuery<"person-tagged-images">;
export type PeopleTaggedImagesResponse = V3Response<"person-tagged-images">;

export type PeopleTranslationsParams = OperationQuery<"translations">;
export type PeopleTranslationsResponse = V3Response<"translations">;

export type PeopleTvCreditsParams = OperationQuery<"person-tv-credits">;
export type PeopleTvCreditsResponse = V3Response<"person-tv-credits">;

export function createPeopleNamespace(request: Requester) {
  return {
    latest(params?: PeopleLatestParams, options?: RequestOptions) {
      return callEndpoint<PeopleLatestResponse>(
        request,
        "people.latest",
        undefined,
        params,
        undefined,
        options,
      );
    },
    popular(params?: PeoplePopularParams, options?: RequestOptions) {
      return callEndpoint<PeoplePopularResponse>(
        request,
        "people.popular",
        undefined,
        params,
        undefined,
        options,
      );
    },
    details<const K extends readonly PersonAppendKey[] = readonly []>(
      personId: number,
      params?: PeopleDetailsParams<K>,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleDetailsResponse<K>>(
        request,
        "people.details",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    changes(
      personId: number,
      params?: PeopleChangesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleChangesResponse>(
        request,
        "people.changes",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    combinedCredits(
      personId: number,
      params?: PeopleCombinedCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleCombinedCreditsResponse>(
        request,
        "people.combinedCredits",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    externalIds(
      personId: number,
      params?: PeopleExternalIdsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleExternalIdsResponse>(
        request,
        "people.externalIds",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    images(
      personId: number,
      params?: PeopleImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleImagesResponse>(
        request,
        "people.images",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    movieCredits(
      personId: number,
      params?: PeopleMovieCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleMovieCreditsResponse>(
        request,
        "people.movieCredits",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    taggedImages(
      personId: number,
      params?: PeopleTaggedImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleTaggedImagesResponse>(
        request,
        "people.taggedImages",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    translations(
      personId: number,
      params?: PeopleTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleTranslationsResponse>(
        request,
        "people.translations",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
    tvCredits(
      personId: number,
      params?: PeopleTvCreditsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<PeopleTvCreditsResponse>(
        request,
        "people.tvCredits",
        { person_id: personId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type PeopleNamespace = ReturnType<typeof createPeopleNamespace>;
