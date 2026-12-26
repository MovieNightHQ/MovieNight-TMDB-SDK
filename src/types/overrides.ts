import type { operations } from "./generated/v3.js";

/**
 * Helper to extract the 200 JSON response type from a generated OpenAPI operation.
 */
type RawOperationResponse<Op extends keyof operations> =
  operations[Op] extends {
    responses: { 200: { content: { "application/json": infer R } } };
  }
    ? R
    : operations[Op] extends {
          responses: { 201: { content: { "application/json": infer R } } };
        }
      ? R
      : unknown;

/**
 * Helper to extract query parameters from a generated OpenAPI operation.
 */
export type OperationQuery<Op extends keyof operations> =
  operations[Op] extends { parameters: { query?: infer Q } }
    ? Exclude<Q, undefined>
    : Record<string, never>;

/**
 * Helper to extract JSON request body from a generated OpenAPI operation.
 */
export type OperationBody<Op extends keyof operations> =
  operations[Op] extends {
    requestBody?: { content: { "application/json": infer B } };
  }
    ? Exclude<B, undefined>
    : never;

/**
 * Image path fields in TMDB responses are often typed as `string | undefined`
 * in the OpenAPI spec, even though TMDB returns `null` when absent.
 */
type ImagePathKey =
  | "poster_path"
  | "backdrop_path"
  | "profile_path"
  | "still_path"
  | "logo_path"
  | "file_path"
  | "avatar_path";

/**
 * Recursively normalizes image path properties so they allow `null`.
 */
export type WithNullableImages<T> = T extends (infer U)[]
  ? WithNullableImages<U>[]
  : T extends object
    ? {
        [K in keyof T]: K extends ImagePathKey
          ? Exclude<T[K], undefined> | null
          : WithNullableImages<T[K]>;
      }
    : T;

/**
 * Marks specific top-level keys of `T` as `Exclude<T[K], undefined> | null`.
 */
export type WithNullable<T, K extends keyof T> = Omit<T, K> & {
  [P in K]: Exclude<T[P], undefined> | null;
};

/**
 * Per-operation response overrides for fields where TMDB's OpenAPI spec
 * omits `null` or has inaccurate types.
 */
export interface OperationResponseOverrides {
  "movie-details": WithNullable<
    WithNullableImages<RawOperationResponse<"movie-details">>,
    | "belongs_to_collection"
    | "homepage"
    | "imdb_id"
    | "overview"
    | "tagline"
    | "release_date"
  >;
  "tv-series-details": WithNullable<
    WithNullableImages<RawOperationResponse<"tv-series-details">>,
    | "homepage"
    | "overview"
    | "tagline"
    | "first_air_date"
    | "last_air_date"
    | "last_episode_to_air"
    | "next_episode_to_air"
  >;
  "person-details": WithNullable<
    WithNullableImages<RawOperationResponse<"person-details">>,
    | "biography"
    | "birthday"
    | "deathday"
    | "homepage"
    | "imdb_id"
    | "place_of_birth"
  >;
}

/**
 * Final resolved response type for a v3 OpenAPI operation, applying manual
 * overrides and nullable image path normalization.
 */
export type V3Response<Op extends keyof operations> =
  Op extends keyof OperationResponseOverrides
    ? OperationResponseOverrides[Op]
    : WithNullableImages<RawOperationResponse<Op>>;
