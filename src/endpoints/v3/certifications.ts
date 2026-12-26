import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type CertificationsMovieParams =
  OperationQuery<"certification-movie-list">;
export type CertificationsMovieResponse =
  V3Response<"certification-movie-list">;

export type CertificationsTvParams = OperationQuery<"certifications-tv-list">;
export type CertificationsTvResponse = V3Response<"certifications-tv-list">;

export function createCertificationsNamespace(request: Requester) {
  return {
    movie(params?: CertificationsMovieParams, options?: RequestOptions) {
      return callEndpoint<CertificationsMovieResponse>(
        request,
        "certifications.movie",
        undefined,
        params,
        undefined,
        options,
      );
    },
    tv(params?: CertificationsTvParams, options?: RequestOptions) {
      return callEndpoint<CertificationsTvResponse>(
        request,
        "certifications.tv",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type CertificationsNamespace = ReturnType<
  typeof createCertificationsNamespace
>;
