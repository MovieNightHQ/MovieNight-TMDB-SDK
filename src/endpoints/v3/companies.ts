import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type CompaniesDetailsParams = OperationQuery<"company-details">;
export type CompaniesDetailsResponse = V3Response<"company-details">;

export type CompaniesAlternativeNamesParams =
  OperationQuery<"company-alternative-names">;
export type CompaniesAlternativeNamesResponse =
  V3Response<"company-alternative-names">;

export type CompaniesImagesParams = OperationQuery<"company-images">;
export type CompaniesImagesResponse = V3Response<"company-images">;

export function createCompaniesNamespace(request: Requester) {
  return {
    details(
      companyId: number,
      params?: CompaniesDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CompaniesDetailsResponse>(
        request,
        "companies.details",
        { company_id: companyId },
        params,
        undefined,
        options,
      );
    },
    alternativeNames(
      companyId: number,
      params?: CompaniesAlternativeNamesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CompaniesAlternativeNamesResponse>(
        request,
        "companies.alternativeNames",
        { company_id: companyId },
        params,
        undefined,
        options,
      );
    },
    images(
      companyId: number,
      params?: CompaniesImagesParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<CompaniesImagesResponse>(
        request,
        "companies.images",
        { company_id: companyId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type CompaniesNamespace = ReturnType<typeof createCompaniesNamespace>;
