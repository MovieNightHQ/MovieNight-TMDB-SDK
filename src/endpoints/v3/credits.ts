import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type CreditsDetailsParams = OperationQuery<"credit-details">;
export type CreditsDetailsResponse = V3Response<"credit-details">;

export function createCreditsNamespace(request: Requester) {
  return {
    details(
      creditId: string,
      params?: CreditsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CreditsDetailsResponse>(
        request,
        "credits.details",
        { credit_id: creditId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type CreditsNamespace = ReturnType<typeof createCreditsNamespace>;
