# Decisions & Verification Notes

## v4 API Verification (`docs/05-endpoints-v4.md`)
- **`POST /4/auth/access_token`**: Confirmed response returns `access_token` and `account_id` (which is the `account_object_id` string used in `/4/account/{account_object_id}/*`).
- **`GET /4/account/{account_object_id}/tv/recommendations`**: Confirmed path and query params (`page?`, `language?`).
- **`sort_by` on `v4.account`**: Confirmed `sort_by?` is supported on `favoriteMovies`, `favoriteTv`, `ratedMovies`, `ratedTv`, `movieWatchlist`, `tvWatchlist`.
- **`GET /4/list/{list_id}/clear`**: Kept as `access: "write"` (never retried automatically, blocked by proxy by default) since it mutates state.
