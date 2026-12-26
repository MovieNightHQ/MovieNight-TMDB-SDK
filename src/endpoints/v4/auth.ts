import type { RequestOptions, Requester } from "../../core/request.js";
import type {
  V4AuthCreateAccessTokenParams,
  V4AuthCreateAccessTokenResponse,
  V4AuthCreateRequestTokenParams,
  V4AuthCreateRequestTokenResponse,
  V4AuthLogoutParams,
  V4AuthLogoutResponse,
} from "../../types/v4.js";
import { callEndpoint } from "../helpers.js";

export function createV4AuthNamespace(request: Requester) {
  return {
    createRequestToken(
      params?: V4AuthCreateRequestTokenParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AuthCreateRequestTokenResponse>(
        request,
        "v4.auth.createRequestToken",
        undefined,
        undefined,
        params ?? {},
        options,
      );
    },
    createAccessToken(
      params: V4AuthCreateAccessTokenParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4AuthCreateAccessTokenResponse>(
        request,
        "v4.auth.createAccessToken",
        undefined,
        undefined,
        params,
        options,
      );
    },
    logout(params: V4AuthLogoutParams, options?: RequestOptions) {
      return callEndpoint<V4AuthLogoutResponse>(
        request,
        "v4.auth.logout",
        undefined,
        undefined,
        params,
        options,
      );
    },
  };
}

export type V4AuthNamespace = ReturnType<typeof createV4AuthNamespace>;
