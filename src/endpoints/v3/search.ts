import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type SearchCollectionsParams = OperationQuery<"search-collection">;
export type SearchCollectionsResponse = V3Response<"search-collection">;

export type SearchCompaniesParams = OperationQuery<"search-company">;
export type SearchCompaniesResponse = V3Response<"search-company">;

export type SearchKeywordsParams = OperationQuery<"search-keyword">;
export type SearchKeywordsResponse = V3Response<"search-keyword">;

export type SearchMoviesParams = OperationQuery<"search-movie">;
export type SearchMoviesResponse = V3Response<"search-movie">;

export type SearchMultiParams = OperationQuery<"search-multi">;
export type SearchMultiResponse = V3Response<"search-multi">;

export type SearchPeopleParams = OperationQuery<"search-person">;
export type SearchPeopleResponse = V3Response<"search-person">;

export type SearchTvParams = OperationQuery<"search-tv">;
export type SearchTvResponse = V3Response<"search-tv">;

export function createSearchNamespace(request: Requester) {
  return {
    collections(params: SearchCollectionsParams, options?: RequestOptions) {
      return callEndpoint<SearchCollectionsResponse>(
        request,
        "search.collections",
        undefined,
        params,
        undefined,
        options,
      );
    },
    companies(params: SearchCompaniesParams, options?: RequestOptions) {
      return callEndpoint<SearchCompaniesResponse>(
        request,
        "search.companies",
        undefined,
        params,
        undefined,
        options,
      );
    },
    keywords(params: SearchKeywordsParams, options?: RequestOptions) {
      return callEndpoint<SearchKeywordsResponse>(
        request,
        "search.keywords",
        undefined,
        params,
        undefined,
        options,
      );
    },
    movies(params: SearchMoviesParams, options?: RequestOptions) {
      return callEndpoint<SearchMoviesResponse>(
        request,
        "search.movies",
        undefined,
        params,
        undefined,
        options,
      );
    },
    multi(params: SearchMultiParams, options?: RequestOptions) {
      return callEndpoint<SearchMultiResponse>(
        request,
        "search.multi",
        undefined,
        params,
        undefined,
        options,
      );
    },
    people(params: SearchPeopleParams, options?: RequestOptions) {
      return callEndpoint<SearchPeopleResponse>(
        request,
        "search.people",
        undefined,
        params,
        undefined,
        options,
      );
    },
    tv(params: SearchTvParams, options?: RequestOptions) {
      return callEndpoint<SearchTvResponse>(
        request,
        "search.tv",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type SearchNamespace = ReturnType<typeof createSearchNamespace>;
