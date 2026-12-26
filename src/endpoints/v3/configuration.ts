import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type ConfigurationDetailsParams = OperationQuery<"configuration-details">;
export type ConfigurationDetailsResponse = V3Response<"configuration-details">;

export type ConfigurationCountriesParams = OperationQuery<"configuration-countries">;
export type ConfigurationCountriesResponse = V3Response<"configuration-countries">;

export type ConfigurationJobsParams = OperationQuery<"configuration-jobs">;
export type ConfigurationJobsResponse = V3Response<"configuration-jobs">;

export type ConfigurationLanguagesParams = OperationQuery<"configuration-languages">;
export type ConfigurationLanguagesResponse = V3Response<"configuration-languages">;

export type ConfigurationPrimaryTranslationsParams = OperationQuery<"configuration-primary-translations">;
export type ConfigurationPrimaryTranslationsResponse = V3Response<"configuration-primary-translations">;

export type ConfigurationTimezonesParams = OperationQuery<"configuration-timezones">;
export type ConfigurationTimezonesResponse = V3Response<"configuration-timezones">;

export function createConfigurationNamespace(request: Requester) {
  return {
    details(params?: ConfigurationDetailsParams, options?: RequestOptions) {
      return callEndpoint<ConfigurationDetailsResponse>(
        request,
        "configuration.details",
        undefined,
        params,
        undefined,
        options,
      );
    },
    countries(params?: ConfigurationCountriesParams, options?: RequestOptions) {
      return callEndpoint<ConfigurationCountriesResponse>(
        request,
        "configuration.countries",
        undefined,
        params,
        undefined,
        options,
      );
    },
    jobs(params?: ConfigurationJobsParams, options?: RequestOptions) {
      return callEndpoint<ConfigurationJobsResponse>(
        request,
        "configuration.jobs",
        undefined,
        params,
        undefined,
        options,
      );
    },
    languages(params?: ConfigurationLanguagesParams, options?: RequestOptions) {
      return callEndpoint<ConfigurationLanguagesResponse>(
        request,
        "configuration.languages",
        undefined,
        params,
        undefined,
        options,
      );
    },
    primaryTranslations(
      params?: ConfigurationPrimaryTranslationsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<ConfigurationPrimaryTranslationsResponse>(
        request,
        "configuration.primaryTranslations",
        undefined,
        params,
        undefined,
        options,
      );
    },
    timezones(params?: ConfigurationTimezonesParams, options?: RequestOptions) {
      return callEndpoint<ConfigurationTimezonesResponse>(
        request,
        "configuration.timezones",
        undefined,
        params,
        undefined,
        options,
      );
    },
  };
}

export type ConfigurationNamespace = ReturnType<typeof createConfigurationNamespace>;
