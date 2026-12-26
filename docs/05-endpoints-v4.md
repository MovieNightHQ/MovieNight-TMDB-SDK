# 05. Endpoints: API v4 (21 operations)

Namespaces live under `tmdb.v4`. `account_object_id` is a string, returned as `account_id` when you create a user access token via `tmdb.v4.auth.createAccessToken`.

## `tmdb.v4.auth`
| Method | HTTP | Path | Body | Token | Access |
|---|---|---|---|---|---|
| `createRequestToken` | POST | `/4/auth/request_token` | `redirect_to?` | app | write |
| `createAccessToken` | POST | `/4/auth/access_token` | `request_token` | app | write |
| `logout` | DELETE | `/4/auth/access_token` | `access_token` | app | write |

## `tmdb.v4.account`
All `GET`, user access token via `RequestOptions.accessToken`. Query: `page?`, `language?` (and `sort_by?` on favorites, rated, and watchlist).

| Method | Path |
|---|---|
| `lists` | `/4/account/{account_object_id}/lists` |
| `favoriteMovies` | `/4/account/{account_object_id}/movie/favorites` |
| `favoriteTv` | `/4/account/{account_object_id}/tv/favorites` |
| `ratedMovies` | `/4/account/{account_object_id}/movie/rated` |
| `ratedTv` | `/4/account/{account_object_id}/tv/rated` |
| `movieRecommendations` | `/4/account/{account_object_id}/movie/recommendations` |
| `tvRecommendations` | `/4/account/{account_object_id}/tv/recommendations` |
| `movieWatchlist` | `/4/account/{account_object_id}/movie/watchlist` |
| `tvWatchlist` | `/4/account/{account_object_id}/tv/watchlist` |

## `tmdb.v4.lists`
User access token for mutations and private lists (app token works for public list details).

| Method | HTTP | Path | Query / Body | Access |
|---|---|---|---|---|
| `details` | GET | `/4/list/{list_id}` | `page?`, `language?`, `sort_by?` | user |
| `create` | POST | `/4/list` | `name`, `iso_639_1`, `description?`, `iso_3166_1?`, `public?` | write |
| `update` | PUT | `/4/list/{list_id}` | `name?`, `description?`, `public?`, `sort_by?` | write |
| `delete` | DELETE | `/4/list/{list_id}` | | write |
| `addItems` | POST | `/4/list/{list_id}/items` | `items: {media_type, media_id}[]` | write |
| `updateItems` | PUT | `/4/list/{list_id}/items` | `items: {media_type, media_id, comment?}[]` | write |
| `removeItems` | DELETE | `/4/list/{list_id}/items` | `items: {media_type, media_id}[]` | write |
| `clear` | GET | `/4/list/{list_id}/clear` | | **write** (a GET that deletes items) |
| `itemStatus` | GET | `/4/list/{list_id}/item_status` | `media_id`, `media_type` | user |

`media_type` is `"movie" | "tv"`. All v4 types are defined in `src/types/v4.ts`.
