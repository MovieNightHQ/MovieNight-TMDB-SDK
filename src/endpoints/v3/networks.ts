import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type NetworksDetailsParams = OperationQuery<"network-details">;
export type NetworksDetailsResponse = V3Response<"network-details">;

export type NetworksAlternativeNamesParams = OperationQuery<"details-copy">;
export type NetworksAlternativeNamesResponse = V3Response<"details-copy">;

export type NetworksImagesParams = OperationQuery<"alternative-names-copy">;
export type NetworksImagesResponse = V3Response<"alternative-names-copy">;

export function createNetworksNamespace(request: Requester) {
  return {
    details(
      networkId: number,
      params?: NetworksDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<NetworksDetailsResponse>(
        request,
        "networks.details",
        { network_id: networkId },
        params,
        undefined,
        options,
      );
    },
    alternativeNames(
      networkId: number,
      params?: NetworksAlternativeNamesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<NetworksAlternativeNamesResponse>(
        request,
        "networks.alternativeNames",
        { network_id: networkId },
        params,
        undefined,
        options,
      );
    },
    images(
      networkId: number,
      params?: NetworksImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<NetworksImagesResponse>(
        request,
        "networks.images",
        { network_id: networkId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type NetworksNamespace = ReturnType<typeof createNetworksNamespace>;
