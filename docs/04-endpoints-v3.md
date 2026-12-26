# Endpoints: API v3 (152 operations)

Each row is one SDK method. `Access` drives retry, cache and proxy rules:

- `public`: catalogue data. Safe to retry, cache and proxy.
- `user`: reads private or user data. Retry allowed; never cache; blocked by the proxy by default.
- `write`: changes state (including some GETs). Never retry automatically; blocked by the proxy by default.

Argument order: path parameters as positional arguments, then one object holding query and body fields, then `RequestOptions`.
In `Query`, `?` means optional. TMDB parameter names are kept unchanged, including dots (`vote_average.gte`).
All 152 operations are verified against TMDB's official OpenAPI spec (`npm run check:coverage`).

## tmdb.account

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/account/{account_id}` | `session_id?` |  | user |
| `setFavorite` | POST | `/3/account/{account_id}/favorite` | `session_id?` | yes | write |
| `favoriteMovies` | GET | `/3/account/{account_id}/favorite/movies` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |
| `favoriteTv` | GET | `/3/account/{account_id}/favorite/tv` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |
| `lists` | GET | `/3/account/{account_id}/lists` | `page?`, `session_id?` |  | user |
| `ratedMovies` | GET | `/3/account/{account_id}/rated/movies` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |
| `ratedTv` | GET | `/3/account/{account_id}/rated/tv` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |
| `ratedTvEpisodes` | GET | `/3/account/{account_id}/rated/tv/episodes` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |
| `setWatchlist` | POST | `/3/account/{account_id}/watchlist` | `session_id?` | yes | write |
| `watchlistMovies` | GET | `/3/account/{account_id}/watchlist/movies` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |
| `watchlistTv` | GET | `/3/account/{account_id}/watchlist/tv` | `language?`, `page?`, `session_id?`, `sort_by?` |  | user |

## tmdb.auth

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `validate` | GET | `/3/authentication` |  |  | user |
| `createGuestSession` | GET | `/3/authentication/guest_session/new` |  |  | write |
| `deleteSession` | DELETE | `/3/authentication/session` |  | yes | write |
| `createSessionFromV4Token` | POST | `/3/authentication/session/convert/4` |  | yes | write |
| `createSession` | POST | `/3/authentication/session/new` |  | yes | write |
| `createRequestToken` | GET | `/3/authentication/token/new` |  |  | write |
| `validateWithLogin` | POST | `/3/authentication/token/validate_with_login` |  | yes | write |

## tmdb.certifications

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `movie` | GET | `/3/certification/movie/list` |  |  | public |
| `tv` | GET | `/3/certification/tv/list` |  |  | public |

## tmdb.changes

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `movies` | GET | `/3/movie/changes` | `end_date?`, `page?`, `start_date?` |  | public |
| `people` | GET | `/3/person/changes` | `end_date?`, `page?`, `start_date?` |  | public |
| `tv` | GET | `/3/tv/changes` | `end_date?`, `page?`, `start_date?` |  | public |

## tmdb.collections

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/collection/{collection_id}` | `language?` |  | public |
| `images` | GET | `/3/collection/{collection_id}/images` | `include_image_language?`, `language?` |  | public |
| `translations` | GET | `/3/collection/{collection_id}/translations` |  |  | public |

## tmdb.companies

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/company/{company_id}` |  |  | public |
| `alternativeNames` | GET | `/3/company/{company_id}/alternative_names` |  |  | public |
| `images` | GET | `/3/company/{company_id}/images` |  |  | public |

## tmdb.configuration

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/configuration` |  |  | public |
| `countries` | GET | `/3/configuration/countries` | `language?` |  | public |
| `jobs` | GET | `/3/configuration/jobs` |  |  | public |
| `languages` | GET | `/3/configuration/languages` |  |  | public |
| `primaryTranslations` | GET | `/3/configuration/primary_translations` |  |  | public |
| `timezones` | GET | `/3/configuration/timezones` |  |  | public |

## tmdb.credits

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/credit/{credit_id}` | `language?` |  | public |

## tmdb.discover

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `movie` | GET | `/3/discover/movie` | `certification?`, `certification.gte?`, `certification.lte?`, `certification_country?`, `include_adult?`, `include_video?`, `language?`, `page?`, `primary_release_year?`, `primary_release_date.gte?`, `primary_release_date.lte?`, `region?`, `release_date.gte?`, `release_date.lte?`, `sort_by?`, `vote_average.gte?`, `vote_average.lte?`, `vote_count.gte?`, `vote_count.lte?`, `watch_region?`, `with_cast?`, `with_companies?`, `with_crew?`, `with_genres?`, `with_keywords?`, `with_origin_country?`, `with_original_language?`, `with_people?`, `with_release_type?`, `with_runtime.gte?`, `with_runtime.lte?`, `with_watch_monetization_types?`, `with_watch_providers?`, `without_companies?`, `without_genres?`, `without_keywords?`, `without_watch_providers?`, `year?` |  | public |
| `tv` | GET | `/3/discover/tv` | `air_date.gte?`, `air_date.lte?`, `first_air_date_year?`, `first_air_date.gte?`, `first_air_date.lte?`, `include_adult?`, `include_null_first_air_dates?`, `language?`, `page?`, `screened_theatrically?`, `sort_by?`, `timezone?`, `vote_average.gte?`, `vote_average.lte?`, `vote_count.gte?`, `vote_count.lte?`, `watch_region?`, `with_companies?`, `with_genres?`, `with_keywords?`, `with_networks?`, `with_origin_country?`, `with_original_language?`, `with_runtime.gte?`, `with_runtime.lte?`, `with_status?`, `with_watch_monetization_types?`, `with_watch_providers?`, `without_companies?`, `without_genres?`, `without_keywords?`, `without_watch_providers?`, `with_type?` |  | public |

## tmdb.find

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `byExternalId` | GET | `/3/find/{external_id}` | `external_source`, `language?` |  | public |

## tmdb.genres

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `movie` | GET | `/3/genre/movie/list` | `language?` |  | public |
| `tv` | GET | `/3/genre/tv/list` | `language?` |  | public |

## tmdb.guestSessions

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `ratedMovies` | GET | `/3/guest_session/{guest_session_id}/rated/movies` | `language?`, `page?`, `sort_by?` |  | user |
| `ratedTv` | GET | `/3/guest_session/{guest_session_id}/rated/tv` | `language?`, `page?`, `sort_by?` |  | user |
| `ratedTvEpisodes` | GET | `/3/guest_session/{guest_session_id}/rated/tv/episodes` | `language?`, `page?`, `sort_by?` |  | user |

## tmdb.keywords

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/keyword/{keyword_id}` |  |  | public |
| `movies` | GET | `/3/keyword/{keyword_id}/movies` | `include_adult?`, `language?`, `page?` |  | public |

## tmdb.lists

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `create` | POST | `/3/list` | `session_id` | yes | write |
| `delete` | DELETE | `/3/list/{list_id}` | `session_id` |  | write |
| `details` | GET | `/3/list/{list_id}` | `language?`, `page?` |  | user |
| `addMovie` | POST | `/3/list/{list_id}/add_item` | `session_id` | yes | write |
| `clear` | POST | `/3/list/{list_id}/clear` | `session_id`, `confirm` |  | write |
| `itemStatus` | GET | `/3/list/{list_id}/item_status` | `language?`, `movie_id?` |  | user |
| `removeMovie` | POST | `/3/list/{list_id}/remove_item` | `session_id` | yes | write |

## tmdb.movies

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `latest` | GET | `/3/movie/latest` |  |  | public |
| `nowPlaying` | GET | `/3/movie/now_playing` | `language?`, `page?`, `region?` |  | public |
| `popular` | GET | `/3/movie/popular` | `language?`, `page?`, `region?` |  | public |
| `topRated` | GET | `/3/movie/top_rated` | `language?`, `page?`, `region?` |  | public |
| `upcoming` | GET | `/3/movie/upcoming` | `language?`, `page?`, `region?` |  | public |
| `details` | GET | `/3/movie/{movie_id}` | `append_to_response?`, `language?` |  | public |
| `accountStates` | GET | `/3/movie/{movie_id}/account_states` | `session_id?`, `guest_session_id?` |  | user |
| `alternativeTitles` | GET | `/3/movie/{movie_id}/alternative_titles` | `country?` |  | public |
| `changes` | GET | `/3/movie/{movie_id}/changes` | `end_date?`, `page?`, `start_date?` |  | public |
| `credits` | GET | `/3/movie/{movie_id}/credits` | `language?` |  | public |
| `externalIds` | GET | `/3/movie/{movie_id}/external_ids` |  |  | public |
| `images` | GET | `/3/movie/{movie_id}/images` | `include_image_language?`, `language?` |  | public |
| `keywords` | GET | `/3/movie/{movie_id}/keywords` |  |  | public |
| `lists` | GET | `/3/movie/{movie_id}/lists` | `language?`, `page?` |  | public |
| `deleteRating` | DELETE | `/3/movie/{movie_id}/rating` | `guest_session_id?`, `session_id?` |  | write |
| `rate` | POST | `/3/movie/{movie_id}/rating` | `guest_session_id?`, `session_id?` | yes | write |
| `recommendations` | GET | `/3/movie/{movie_id}/recommendations` | `language?`, `page?` |  | public |
| `releaseDates` | GET | `/3/movie/{movie_id}/release_dates` |  |  | public |
| `reviews` | GET | `/3/movie/{movie_id}/reviews` | `language?`, `page?` |  | public |
| `similar` | GET | `/3/movie/{movie_id}/similar` | `language?`, `page?` |  | public |
| `translations` | GET | `/3/movie/{movie_id}/translations` |  |  | public |
| `videos` | GET | `/3/movie/{movie_id}/videos` | `language?` |  | public |
| `watchProviders` | GET | `/3/movie/{movie_id}/watch/providers` |  |  | public |

## tmdb.networks

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/network/{network_id}` |  |  | public |
| `alternativeNames` | GET | `/3/network/{network_id}/alternative_names` |  |  | public |
| `images` | GET | `/3/network/{network_id}/images` |  |  | public |

## tmdb.people

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `latest` | GET | `/3/person/latest` |  |  | public |
| `popular` | GET | `/3/person/popular` | `language?`, `page?` |  | public |
| `details` | GET | `/3/person/{person_id}` | `append_to_response?`, `language?` |  | public |
| `changes` | GET | `/3/person/{person_id}/changes` | `end_date?`, `page?`, `start_date?` |  | public |
| `combinedCredits` | GET | `/3/person/{person_id}/combined_credits` | `language?` |  | public |
| `externalIds` | GET | `/3/person/{person_id}/external_ids` |  |  | public |
| `images` | GET | `/3/person/{person_id}/images` |  |  | public |
| `movieCredits` | GET | `/3/person/{person_id}/movie_credits` | `language?` |  | public |
| `taggedImages` | GET | `/3/person/{person_id}/tagged_images` | `page?` |  | public |
| `translations` | GET | `/3/person/{person_id}/translations` |  |  | public |
| `tvCredits` | GET | `/3/person/{person_id}/tv_credits` | `language?` |  | public |

## tmdb.reviews

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/review/{review_id}` |  |  | public |

## tmdb.search

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `collections` | GET | `/3/search/collection` | `query`, `include_adult?`, `language?`, `page?`, `region?` |  | public |
| `companies` | GET | `/3/search/company` | `query`, `page?` |  | public |
| `keywords` | GET | `/3/search/keyword` | `query`, `page?` |  | public |
| `movies` | GET | `/3/search/movie` | `query`, `include_adult?`, `language?`, `primary_release_year?`, `page?`, `region?`, `year?` |  | public |
| `multi` | GET | `/3/search/multi` | `query`, `include_adult?`, `language?`, `page?` |  | public |
| `people` | GET | `/3/search/person` | `query`, `include_adult?`, `language?`, `page?` |  | public |
| `tv` | GET | `/3/search/tv` | `query`, `first_air_date_year?`, `include_adult?`, `language?`, `page?`, `year?` |  | public |

## tmdb.trending

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `all` | GET | `/3/trending/all/{time_window}` | `language?` |  | public |
| `movies` | GET | `/3/trending/movie/{time_window}` | `language?` |  | public |
| `people` | GET | `/3/trending/person/{time_window}` | `language?` |  | public |
| `tv` | GET | `/3/trending/tv/{time_window}` | `language?` |  | public |

## tmdb.tv

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `airingToday` | GET | `/3/tv/airing_today` | `language?`, `page?`, `timezone?` |  | public |
| `latest` | GET | `/3/tv/latest` |  |  | public |
| `onTheAir` | GET | `/3/tv/on_the_air` | `language?`, `page?`, `timezone?` |  | public |
| `popular` | GET | `/3/tv/popular` | `language?`, `page?` |  | public |
| `topRated` | GET | `/3/tv/top_rated` | `language?`, `page?` |  | public |
| `details` | GET | `/3/tv/{series_id}` | `append_to_response?`, `language?` |  | public |
| `accountStates` | GET | `/3/tv/{series_id}/account_states` | `session_id?`, `guest_session_id?` |  | user |
| `aggregateCredits` | GET | `/3/tv/{series_id}/aggregate_credits` | `language?` |  | public |
| `alternativeTitles` | GET | `/3/tv/{series_id}/alternative_titles` |  |  | public |
| `changes` | GET | `/3/tv/{series_id}/changes` | `end_date?`, `page?`, `start_date?` |  | public |
| `contentRatings` | GET | `/3/tv/{series_id}/content_ratings` |  |  | public |
| `credits` | GET | `/3/tv/{series_id}/credits` | `language?` |  | public |
| `episodeGroups` | GET | `/3/tv/{series_id}/episode_groups` |  |  | public |
| `externalIds` | GET | `/3/tv/{series_id}/external_ids` |  |  | public |
| `images` | GET | `/3/tv/{series_id}/images` | `include_image_language?`, `language?` |  | public |
| `keywords` | GET | `/3/tv/{series_id}/keywords` |  |  | public |
| `lists` | GET | `/3/tv/{series_id}/lists` | `language?`, `page?` |  | public |
| `deleteRating` | DELETE | `/3/tv/{series_id}/rating` | `guest_session_id?`, `session_id?` |  | write |
| `rate` | POST | `/3/tv/{series_id}/rating` | `guest_session_id?`, `session_id?` | yes | write |
| `recommendations` | GET | `/3/tv/{series_id}/recommendations` | `language?`, `page?` |  | public |
| `reviews` | GET | `/3/tv/{series_id}/reviews` | `language?`, `page?` |  | public |
| `screenedTheatrically` | GET | `/3/tv/{series_id}/screened_theatrically` |  |  | public |
| `similar` | GET | `/3/tv/{series_id}/similar` | `language?`, `page?` |  | public |
| `translations` | GET | `/3/tv/{series_id}/translations` |  |  | public |
| `videos` | GET | `/3/tv/{series_id}/videos` | `include_video_language?`, `language?` |  | public |
| `watchProviders` | GET | `/3/tv/{series_id}/watch/providers` |  |  | public |

## tmdb.tvSeasons

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `changes` | GET | `/3/tv/season/{season_id}/changes` | `end_date?`, `page?`, `start_date?` |  | public |
| `details` | GET | `/3/tv/{series_id}/season/{season_number}` | `append_to_response?`, `language?` |  | public |
| `accountStates` | GET | `/3/tv/{series_id}/season/{season_number}/account_states` | `session_id?`, `guest_session_id?` |  | user |
| `aggregateCredits` | GET | `/3/tv/{series_id}/season/{season_number}/aggregate_credits` | `language?` |  | public |
| `credits` | GET | `/3/tv/{series_id}/season/{season_number}/credits` | `language?` |  | public |
| `externalIds` | GET | `/3/tv/{series_id}/season/{season_number}/external_ids` |  |  | public |
| `images` | GET | `/3/tv/{series_id}/season/{season_number}/images` | `include_image_language?`, `language?` |  | public |
| `translations` | GET | `/3/tv/{series_id}/season/{season_number}/translations` |  |  | public |
| `videos` | GET | `/3/tv/{series_id}/season/{season_number}/videos` | `include_video_language?`, `language?` |  | public |
| `watchProviders` | GET | `/3/tv/{series_id}/season/{season_number}/watch/providers` | `language?` |  | public |

## tmdb.tvEpisodes

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `changes` | GET | `/3/tv/episode/{episode_id}/changes` |  |  | public |
| `details` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}` | `append_to_response?`, `language?` |  | public |
| `accountStates` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states` | `session_id?`, `guest_session_id?` |  | user |
| `credits` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits` | `language?` |  | public |
| `externalIds` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids` |  |  | public |
| `images` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images` | `include_image_language?`, `language?` |  | public |
| `deleteRating` | DELETE | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating` | `guest_session_id?`, `session_id?` |  | write |
| `rate` | POST | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating` | `guest_session_id?`, `session_id?` | yes | write |
| `translations` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations` |  |  | public |
| `videos` | GET | `/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos` | `include_video_language?`, `language?` |  | public |

## tmdb.tvEpisodeGroups

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `details` | GET | `/3/tv/episode_group/{tv_episode_group_id}` |  |  | public |

## tmdb.watchProviders

| Method | HTTP | Path | Query | Body | Access |
|---|---|---|---|---|---|
| `movie` | GET | `/3/watch/providers/movie` | `language?`, `watch_region?` |  | public |
| `regions` | GET | `/3/watch/providers/regions` | `language?` |  | public |
| `tv` | GET | `/3/watch/providers/tv` | `language?`, `watch_region?` |  | public |
