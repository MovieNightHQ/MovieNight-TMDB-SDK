import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type CollectionsDetailsParams = OperationQuery<"collection-details">;
export type CollectionsDetailsResponse = V3Response<"collection-details">;

export type CollectionsImagesParams = OperationQuery<"collection-images">;
export type CollectionsImagesResponse = V3Response<"collection-images">;

export type CollectionsTranslationsParams =
  OperationQuery<"collection-translations">;
export type CollectionsTranslationsResponse =
  V3Response<"collection-translations">;

export function createCollectionsNamespace(request: Requester) {
  return {
    details(
      collectionId: number,
      params?: CollectionsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CollectionsDetailsResponse>(
        request,
        "collections.details",
        { collection_id: collectionId },
        params,
        undefined,
        options,
      );
    },
    images(
      collectionId: number,
      params?: CollectionsImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CollectionsImagesResponse>(
        request,
        "collections.images",
        { collection_id: collectionId },
        params,
        undefined,
        options,
      );
    },
    translations(
      collectionId: number,
      params?: CollectionsTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CollectionsTranslationsResponse>(
        request,
        "collections.translations",
        { collection_id: collectionId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type CollectionsNamespace = ReturnType<
  typeof createCollectionsNamespace
>;
