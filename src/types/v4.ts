export type V4MediaType = "movie" | "tv";

export type V4SortBy =
  | "created_at.asc"
  | "created_at.desc"
  | "release_date.asc"
  | "release_date.desc"
  | "title.asc"
  | "title.desc"
  | "vote_average.asc"
  | "vote_average.desc";

export type V4ListSortBy =
  | "original_order.asc"
  | "original_order.desc"
  | "release_date.asc"
  | "release_date.desc"
  | "title.asc"
  | "title.desc"
  | "vote_average.asc"
  | "vote_average.desc";

export interface V4StatusResponse {
  status_code: number;
  status_message: string;
  success: boolean;
}

// --- v4.auth ---

export interface V4AuthCreateRequestTokenParams {
  redirect_to?: string;
}

export interface V4AuthCreateRequestTokenResponse {
  request_token: string;
  status_code: number;
  status_message: string;
  success: boolean;
}

export interface V4AuthCreateAccessTokenParams {
  request_token: string;
}

export interface V4AuthCreateAccessTokenResponse {
  access_token: string;
  account_id: string;
  status_code: number;
  status_message: string;
  success: boolean;
}

export interface V4AuthLogoutParams {
  access_token: string;
}

export type V4AuthLogoutResponse = V4StatusResponse;

// --- v4.account ---

export interface V4AccountPaginatedParams {
  page?: number;
  language?: string;
}

export interface V4AccountSortableParams extends V4AccountPaginatedParams {
  sort_by?: V4SortBy;
}

export interface V4PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface V4AccountListSummary {
  account_object_id: string;
  adult: number;
  average_rating: number;
  backdrop_path: string | null;
  created_at: string;
  description: string;
  featured: number;
  id: number;
  iso_3166_1: string;
  iso_639_1: string;
  name: string;
  number_of_items: number;
  poster_path: string | null;
  public: number;
  revenue: string;
  runtime: number;
  sort_by: number;
  updated_at: string;
}

export interface V4MovieListItem {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  media_type?: "movie";
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  account_rating?: {
    created_at: string;
    value: number;
  };
}

export interface V4TvListItem {
  adult: boolean;
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  id: number;
  media_type?: "tv";
  name: string;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  vote_average: number;
  vote_count: number;
  account_rating?: {
    created_at: string;
    value: number;
  };
}

export type V4AccountListsParams = V4AccountPaginatedParams;
export type V4AccountListsResponse = V4PaginatedResponse<V4AccountListSummary>;

export type V4AccountFavoriteMoviesParams = V4AccountSortableParams;
export type V4AccountFavoriteMoviesResponse = V4PaginatedResponse<V4MovieListItem>;

export type V4AccountFavoriteTvParams = V4AccountSortableParams;
export type V4AccountFavoriteTvResponse = V4PaginatedResponse<V4TvListItem>;

export type V4AccountRatedMoviesParams = V4AccountSortableParams;
export type V4AccountRatedMoviesResponse = V4PaginatedResponse<V4MovieListItem>;

export type V4AccountRatedTvParams = V4AccountSortableParams;
export type V4AccountRatedTvResponse = V4PaginatedResponse<V4TvListItem>;

export type V4AccountMovieRecommendationsParams = V4AccountPaginatedParams;
export type V4AccountMovieRecommendationsResponse = V4PaginatedResponse<V4MovieListItem>;

export type V4AccountTvRecommendationsParams = V4AccountPaginatedParams;
export type V4AccountTvRecommendationsResponse = V4PaginatedResponse<V4TvListItem>;

export type V4AccountMovieWatchlistParams = V4AccountSortableParams;
export type V4AccountMovieWatchlistResponse = V4PaginatedResponse<V4MovieListItem>;

export type V4AccountTvWatchlistParams = V4AccountSortableParams;
export type V4AccountTvWatchlistResponse = V4PaginatedResponse<V4TvListItem>;

// --- v4.lists ---

export interface V4ListsDetailsParams {
  page?: number;
  language?: string;
  sort_by?: V4ListSortBy;
}

export interface V4ListsDetailsResponse {
  average_rating: number;
  backdrop_path: string | null;
  comments: Record<string, string | null>;
  created_by: {
    avatar_path: string | null;
    gravatar_hash: string;
    id: string;
    name: string;
    username: string;
  };
  description: string;
  id: number;
  iso_3166_1: string;
  iso_639_1: string;
  name: string;
  object_ids: Record<string, string>;
  page: number;
  poster_path: string | null;
  public: boolean;
  results: (V4MovieListItem | V4TvListItem)[];
  revenue: number;
  runtime: number;
  sort_by: string;
  total_pages: number;
  total_results: number;
}

export interface V4ListsCreateParams {
  name: string;
  iso_639_1: string;
  description?: string;
  iso_3166_1?: string;
  public?: boolean;
}

export interface V4ListsCreateResponse extends V4StatusResponse {
  id: number;
}

export interface V4ListsUpdateParams {
  name?: string;
  description?: string;
  public?: boolean;
  sort_by?: V4ListSortBy;
}

export type V4ListsUpdateResponse = V4StatusResponse;

export type V4ListsDeleteResponse = V4StatusResponse;

export interface V4ListItemInput {
  media_type: V4MediaType;
  media_id: number;
}

export interface V4ListItemUpdateInput extends V4ListItemInput {
  comment?: string;
}

export interface V4ListsAddItemsParams {
  items: V4ListItemInput[];
}

export interface V4ListItemResult {
  media_id: number;
  media_type: V4MediaType;
  success: boolean;
  error?: string[];
}

export interface V4ListsItemsMutationResponse extends V4StatusResponse {
  results: V4ListItemResult[];
}

export type V4ListsAddItemsResponse = V4ListsItemsMutationResponse;

export interface V4ListsUpdateItemsParams {
  items: V4ListItemUpdateInput[];
}

export type V4ListsUpdateItemsResponse = V4ListsItemsMutationResponse;

export interface V4ListsRemoveItemsParams {
  items: V4ListItemInput[];
}

export type V4ListsRemoveItemsResponse = V4ListsItemsMutationResponse;

export interface V4ListsClearResponse extends V4StatusResponse {
  id: number;
  items_deleted: number;
}

export interface V4ListsItemStatusParams {
  media_id: number;
  media_type: V4MediaType;
}

export interface V4ListsItemStatusResponse extends V4StatusResponse {
  id: number;
  media_id: number;
  media_type: V4MediaType;
}
