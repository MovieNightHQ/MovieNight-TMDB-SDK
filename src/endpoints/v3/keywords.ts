import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type KeywordsDetailsParams = OperationQuery<"keyword-details">;
export type KeywordsDetailsResponse = V3Response<"keyword-details">;

export type KeywordsMoviesParams = OperationQuery<"keyword-movies">;
export type KeywordsMoviesResponse = V3Response<"keyword-movies">;

export function createKeywordsNamespace(request: Requester) {
  return {
    details(
      keywordId: number,
      params?: KeywordsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<KeywordsDetailsResponse>(
        request,
        "keywords.details",
        { keyword_id: keywordId },
        params,
        undefined,
        options,
      );
    },
    movies(
      keywordId: number,
      params?: KeywordsMoviesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<KeywordsMoviesResponse>(
        request,
        "keywords.movies",
        { keyword_id: keywordId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type KeywordsNamespace = ReturnType<typeof createKeywordsNamespace>;
