import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export type ReviewsDetailsParams = OperationQuery<"review-details">;
export type ReviewsDetailsResponse = V3Response<"review-details">;

export function createReviewsNamespace(request: Requester) {
  return {
    details(
      reviewId: string,
      params?: ReviewsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<ReviewsDetailsResponse>(
        request,
        "reviews.details",
        { review_id: reviewId },
        params,
        undefined,
        options,
      );
    },
  };
}

export type ReviewsNamespace = ReturnType<typeof createReviewsNamespace>;
