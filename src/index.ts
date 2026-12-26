export {
  createTMDB,
  type TMDBClient,
  type TMDBClientConfig,
  type TMDBConfig,
} from "./client.js";
export {
  TMDBAuthError,
  TMDBError,
  TMDBHttpError,
  TMDBNetworkError,
  TMDBNotFoundError,
  TMDBParseError,
  TMDBRateLimitError,
  TMDBTimeoutError,
} from "./core/errors.js";
export type { RequestOptions, RequestSpec, Requester } from "./core/request.js";
export type { AccessLevel, RetryConfig } from "./core/retry.js";
export {
  ENDPOINT_BY_ID,
  ENDPOINT_REGISTRY,
  type EndpointEntry,
  type EndpointId,
  type HttpMethod,
} from "./endpoints/registry.js";

export * from "./endpoints/v3/account.js";
export * from "./endpoints/v3/auth.js";
export * from "./endpoints/v3/certifications.js";
export * from "./endpoints/v3/changes.js";
export * from "./endpoints/v3/collections.js";
export * from "./endpoints/v3/companies.js";
export * from "./endpoints/v3/configuration.js";
export * from "./endpoints/v3/credits.js";
export * from "./endpoints/v3/discover.js";
export * from "./endpoints/v3/find.js";
export * from "./endpoints/v3/genres.js";
export * from "./endpoints/v3/guestSessions.js";
export * from "./endpoints/v3/keywords.js";
export * from "./endpoints/v3/lists.js";
export * from "./endpoints/v3/movies.js";
export * from "./endpoints/v3/networks.js";
export * from "./endpoints/v3/people.js";
export * from "./endpoints/v3/reviews.js";
export * from "./endpoints/v3/search.js";
export * from "./endpoints/v3/trending.js";
export * from "./endpoints/v3/tv.js";
export * from "./endpoints/v3/tvEpisodeGroups.js";
export * from "./endpoints/v3/tvEpisodes.js";
export * from "./endpoints/v3/tvSeasons.js";
export * from "./endpoints/v3/watchProviders.js";
export type { V4AccountNamespace } from "./endpoints/v4/account.js";
export type { V4AuthNamespace } from "./endpoints/v4/auth.js";
export type { V4ListsNamespace } from "./endpoints/v4/lists.js";
export * from "./types/v4.js";

export {
  paginate,
  type PaginateOptions,
  type PaginatedResponse,
} from "./core/paginate.js";
export {
  IMAGE_BASE_URL,
  IMAGE_SIZES,
  imageUrl,
  type BackdropSize,
  type ImageKind,
  type ImageSize,
  type LogoSize,
  type PosterSize,
  type ProfileSize,
  type StillSize,
} from "./images.js";
export type {
  AppendResult,
  MovieAppendKey,
  MovieAppendMap,
  PersonAppendKey,
  PersonAppendMap,
  TvAppendKey,
  TvAppendMap,
  TvEpisodeAppendKey,
  TvEpisodeAppendMap,
  TvSeasonAppendKey,
  TvSeasonAppendMap,
} from "./types/append.js";
export const VERSION = "0.1.1";
