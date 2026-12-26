import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type FindByExternalIdParams = OperationQuery<"find-by-id">;
export type FindByExternalIdResponse = V3Response<"find-by-id">;

export function createFindNamespace(request: Requester) {
  return {
    byExternalId(
      externalId: string,
      params: FindByExternalIdParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<FindByExternalIdResponse>(
        request,
        "find.byExternalId",
        { external_id: externalId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type FindNamespace = ReturnType<typeof createFindNamespace>;
