import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type GenresMovieParams = OperationQuery<"genre-movie-list">;
export type GenresMovieResponse = V3Response<"genre-movie-list">;

export type GenresTvParams = OperationQuery<"genre-tv-list">;
export type GenresTvResponse = V3Response<"genre-tv-list">;

export function createGenresNamespace(request: Requester) {
  return {
    movie(params?: GenresMovieParams, options?: RequestOptions) {
      return callEndpoint<GenresMovieResponse>(
        request,
        "genres.movie",
        undefined,
        params,
        undefined,
        options,
      );
    },
    tv(params?: GenresTvParams, options?: RequestOptions) {
      return callEndpoint<GenresTvResponse>(
        request,
        "genres.tv",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type GenresNamespace = ReturnType<typeof createGenresNamespace>;
