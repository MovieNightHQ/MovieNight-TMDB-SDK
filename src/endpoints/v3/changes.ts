import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type ChangesMoviesParams = OperationQuery<"changes-movie-list">;
export type ChangesMoviesResponse = V3Response<"changes-movie-list">;

export type ChangesPeopleParams = OperationQuery<"changes-people-list">;
export type ChangesPeopleResponse = V3Response<"changes-people-list">;

export type ChangesTvParams = OperationQuery<"changes-tv-list">;
export type ChangesTvResponse = V3Response<"changes-tv-list">;

export function createChangesNamespace(request: Requester) {
  return {
    movies(params?: ChangesMoviesParams, options?: RequestOptions) {
      return callEndpoint<ChangesMoviesResponse>(
        request,
        "changes.movies",
        undefined,
        params,
        undefined,
        options,
      );
    },
    people(params?: ChangesPeopleParams, options?: RequestOptions) {
      return callEndpoint<ChangesPeopleResponse>(
        request,
        "changes.people",
        undefined,
        params,
        undefined,
        options,
      );
    },
    tv(params?: ChangesTvParams, options?: RequestOptions) {
      return callEndpoint<ChangesTvResponse>(
        request,
        "changes.tv",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type ChangesNamespace = ReturnType<typeof createChangesNamespace>;
