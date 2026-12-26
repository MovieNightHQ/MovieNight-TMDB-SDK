import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type AuthValidateParams = OperationQuery<"authentication-validate-key">;
export type AuthValidateResponse = V3Response<"authentication-validate-key">;

export type AuthCreateGuestSessionParams =
  OperationQuery<"authentication-create-guest-session">;
export type AuthCreateGuestSessionResponse =
  V3Response<"authentication-create-guest-session">;

export interface AuthDeleteSessionParams {
  session_id: string;
}
export type AuthDeleteSessionResponse =
  V3Response<"authentication-delete-session">;

export interface AuthCreateSessionFromV4TokenParams {
  access_token: string;
}
export type AuthCreateSessionFromV4TokenResponse =
  V3Response<"authentication-create-session-from-v4-token">;

export interface AuthCreateSessionParams {
  request_token: string;
}
export type AuthCreateSessionResponse =
  V3Response<"authentication-create-session">;

export type AuthCreateRequestTokenParams =
  OperationQuery<"authentication-create-request-token">;
export type AuthCreateRequestTokenResponse =
  V3Response<"authentication-create-request-token">;

export interface AuthValidateWithLoginParams {
  username: string;
  password: string;
  request_token: string;
}
export type AuthValidateWithLoginResponse =
  V3Response<"authentication-create-session-from-login">;

export function createAuthNamespace(request: Requester) {
  return {
    validate(params?: AuthValidateParams, options?: RequestOptions) {
      return callEndpoint<AuthValidateResponse>(
        request,
        "auth.validate",
        undefined,
        params,
        undefined,
        options,
      );
    },
    createGuestSession(
      params?: AuthCreateGuestSessionParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AuthCreateGuestSessionResponse>(
        request,
        "auth.createGuestSession",
        undefined,
        params,
        undefined,
        options,
      );
    },
    deleteSession(
      params: AuthDeleteSessionParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AuthDeleteSessionResponse>(
        request,
        "auth.deleteSession",
        undefined,
        undefined,
        params,
        options,
      );
    },
    createSessionFromV4Token(
      params: AuthCreateSessionFromV4TokenParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AuthCreateSessionFromV4TokenResponse>(
        request,
        "auth.createSessionFromV4Token",
        undefined,
        undefined,
        params,
        options,
      );
    },
    createSession(
      params: AuthCreateSessionParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AuthCreateSessionResponse>(
        request,
        "auth.createSession",
        undefined,
        undefined,
        params,
        options,
      );
    },
    createRequestToken(
      params?: AuthCreateRequestTokenParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AuthCreateRequestTokenResponse>(
        request,
        "auth.createRequestToken",
        undefined,
        params,
        undefined,
        options,
      );
    },
    validateWithLogin(
      params: AuthValidateWithLoginParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<AuthValidateWithLoginResponse>(
        request,
        "auth.validateWithLogin",
        undefined,
        undefined,
        params,
        options,
      );
    },
  };
}

export type AuthNamespace = ReturnType<typeof createAuthNamespace>;
