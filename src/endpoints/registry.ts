import type { AccessLevel } from "../core/retry.js";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export interface EndpointEntry {
  /** Dot-separated operation id, e.g. "movies.details" or "v4.lists.create" */
  readonly id: string;
  readonly version: 3 | 4;
  readonly method: HttpMethod;
  readonly path: string;
  readonly access: AccessLevel;
  readonly supportsLanguage?: boolean;
  readonly supportsRegion?: boolean;
  readonly hasBody?: boolean;
}

export const ENDPOINT_REGISTRY = [
  // v3: account (11)
  { id: "account.details", version: 3, method: "GET", path: "/3/account/{account_id}", access: "user" },
  { id: "account.setFavorite", version: 3, method: "POST", path: "/3/account/{account_id}/favorite", access: "write", hasBody: true },
  { id: "account.favoriteMovies", version: 3, method: "GET", path: "/3/account/{account_id}/favorite/movies", access: "user", supportsLanguage: true },
  { id: "account.favoriteTv", version: 3, method: "GET", path: "/3/account/{account_id}/favorite/tv", access: "user", supportsLanguage: true },
  { id: "account.lists", version: 3, method: "GET", path: "/3/account/{account_id}/lists", access: "user" },
  { id: "account.ratedMovies", version: 3, method: "GET", path: "/3/account/{account_id}/rated/movies", access: "user", supportsLanguage: true },
  { id: "account.ratedTv", version: 3, method: "GET", path: "/3/account/{account_id}/rated/tv", access: "user", supportsLanguage: true },
  { id: "account.ratedTvEpisodes", version: 3, method: "GET", path: "/3/account/{account_id}/rated/tv/episodes", access: "user", supportsLanguage: true },
  { id: "account.setWatchlist", version: 3, method: "POST", path: "/3/account/{account_id}/watchlist", access: "write", hasBody: true },
  { id: "account.watchlistMovies", version: 3, method: "GET", path: "/3/account/{account_id}/watchlist/movies", access: "user", supportsLanguage: true },
  { id: "account.watchlistTv", version: 3, method: "GET", path: "/3/account/{account_id}/watchlist/tv", access: "user", supportsLanguage: true },

  // v3: auth (7)
  { id: "auth.validate", version: 3, method: "GET", path: "/3/authentication", access: "user" },
  { id: "auth.createGuestSession", version: 3, method: "GET", path: "/3/authentication/guest_session/new", access: "write" },
  { id: "auth.deleteSession", version: 3, method: "DELETE", path: "/3/authentication/session", access: "write", hasBody: true },
  { id: "auth.createSessionFromV4Token", version: 3, method: "POST", path: "/3/authentication/session/convert/4", access: "write", hasBody: true },
  { id: "auth.createSession", version: 3, method: "POST", path: "/3/authentication/session/new", access: "write", hasBody: true },
  { id: "auth.createRequestToken", version: 3, method: "GET", path: "/3/authentication/token/new", access: "write" },
  { id: "auth.validateWithLogin", version: 3, method: "POST", path: "/3/authentication/token/validate_with_login", access: "write", hasBody: true },

  // v3: certifications (2)
  { id: "certifications.movie", version: 3, method: "GET", path: "/3/certification/movie/list", access: "public" },
  { id: "certifications.tv", version: 3, method: "GET", path: "/3/certification/tv/list", access: "public" },

  // v3: changes (3)
  { id: "changes.movies", version: 3, method: "GET", path: "/3/movie/changes", access: "public" },
  { id: "changes.people", version: 3, method: "GET", path: "/3/person/changes", access: "public" },
  { id: "changes.tv", version: 3, method: "GET", path: "/3/tv/changes", access: "public" },

  // v3: collections (3)
  { id: "collections.details", version: 3, method: "GET", path: "/3/collection/{collection_id}", access: "public", supportsLanguage: true },
  { id: "collections.images", version: 3, method: "GET", path: "/3/collection/{collection_id}/images", access: "public", supportsLanguage: true },
  { id: "collections.translations", version: 3, method: "GET", path: "/3/collection/{collection_id}/translations", access: "public" },

  // v3: companies (3)
  { id: "companies.details", version: 3, method: "GET", path: "/3/company/{company_id}", access: "public" },
  { id: "companies.alternativeNames", version: 3, method: "GET", path: "/3/company/{company_id}/alternative_names", access: "public" },
  { id: "companies.images", version: 3, method: "GET", path: "/3/company/{company_id}/images", access: "public" },

  // v3: configuration (6)
  { id: "configuration.details", version: 3, method: "GET", path: "/3/configuration", access: "public" },
  { id: "configuration.countries", version: 3, method: "GET", path: "/3/configuration/countries", access: "public", supportsLanguage: true },
  { id: "configuration.jobs", version: 3, method: "GET", path: "/3/configuration/jobs", access: "public" },
  { id: "configuration.languages", version: 3, method: "GET", path: "/3/configuration/languages", access: "public" },
  { id: "configuration.primaryTranslations", version: 3, method: "GET", path: "/3/configuration/primary_translations", access: "public" },
  { id: "configuration.timezones", version: 3, method: "GET", path: "/3/configuration/timezones", access: "public" },

  // v3: credits (1)
  { id: "credits.details", version: 3, method: "GET", path: "/3/credit/{credit_id}", access: "public", supportsLanguage: true },

  // v3: discover (2)
  { id: "discover.movie", version: 3, method: "GET", path: "/3/discover/movie", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "discover.tv", version: 3, method: "GET", path: "/3/discover/tv", access: "public", supportsLanguage: true },

  // v3: find (1)
  { id: "find.byExternalId", version: 3, method: "GET", path: "/3/find/{external_id}", access: "public", supportsLanguage: true },

  // v3: genres (2)
  { id: "genres.movie", version: 3, method: "GET", path: "/3/genre/movie/list", access: "public", supportsLanguage: true },
  { id: "genres.tv", version: 3, method: "GET", path: "/3/genre/tv/list", access: "public", supportsLanguage: true },

  // v3: guestSessions (3)
  { id: "guestSessions.ratedMovies", version: 3, method: "GET", path: "/3/guest_session/{guest_session_id}/rated/movies", access: "user", supportsLanguage: true },
  { id: "guestSessions.ratedTv", version: 3, method: "GET", path: "/3/guest_session/{guest_session_id}/rated/tv", access: "user", supportsLanguage: true },
  { id: "guestSessions.ratedTvEpisodes", version: 3, method: "GET", path: "/3/guest_session/{guest_session_id}/rated/tv/episodes", access: "user", supportsLanguage: true },

  // v3: keywords (2)
  { id: "keywords.details", version: 3, method: "GET", path: "/3/keyword/{keyword_id}", access: "public" },
  { id: "keywords.movies", version: 3, method: "GET", path: "/3/keyword/{keyword_id}/movies", access: "public", supportsLanguage: true },

  // v3: lists (7)
  { id: "lists.create", version: 3, method: "POST", path: "/3/list", access: "write", hasBody: true },
  { id: "lists.delete", version: 3, method: "DELETE", path: "/3/list/{list_id}", access: "write" },
  { id: "lists.details", version: 3, method: "GET", path: "/3/list/{list_id}", access: "user", supportsLanguage: true },
  { id: "lists.addMovie", version: 3, method: "POST", path: "/3/list/{list_id}/add_item", access: "write", hasBody: true },
  { id: "lists.clear", version: 3, method: "POST", path: "/3/list/{list_id}/clear", access: "write" },
  { id: "lists.itemStatus", version: 3, method: "GET", path: "/3/list/{list_id}/item_status", access: "user", supportsLanguage: true },
  { id: "lists.removeMovie", version: 3, method: "POST", path: "/3/list/{list_id}/remove_item", access: "write", hasBody: true },

  // v3: movies (23)
  { id: "movies.latest", version: 3, method: "GET", path: "/3/movie/latest", access: "public" },
  { id: "movies.nowPlaying", version: 3, method: "GET", path: "/3/movie/now_playing", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "movies.popular", version: 3, method: "GET", path: "/3/movie/popular", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "movies.topRated", version: 3, method: "GET", path: "/3/movie/top_rated", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "movies.upcoming", version: 3, method: "GET", path: "/3/movie/upcoming", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "movies.details", version: 3, method: "GET", path: "/3/movie/{movie_id}", access: "public", supportsLanguage: true },
  { id: "movies.accountStates", version: 3, method: "GET", path: "/3/movie/{movie_id}/account_states", access: "user" },
  { id: "movies.alternativeTitles", version: 3, method: "GET", path: "/3/movie/{movie_id}/alternative_titles", access: "public" },
  { id: "movies.changes", version: 3, method: "GET", path: "/3/movie/{movie_id}/changes", access: "public" },
  { id: "movies.credits", version: 3, method: "GET", path: "/3/movie/{movie_id}/credits", access: "public", supportsLanguage: true },
  { id: "movies.externalIds", version: 3, method: "GET", path: "/3/movie/{movie_id}/external_ids", access: "public" },
  { id: "movies.images", version: 3, method: "GET", path: "/3/movie/{movie_id}/images", access: "public", supportsLanguage: true },
  { id: "movies.keywords", version: 3, method: "GET", path: "/3/movie/{movie_id}/keywords", access: "public" },
  { id: "movies.lists", version: 3, method: "GET", path: "/3/movie/{movie_id}/lists", access: "public", supportsLanguage: true },
  { id: "movies.deleteRating", version: 3, method: "DELETE", path: "/3/movie/{movie_id}/rating", access: "write" },
  { id: "movies.rate", version: 3, method: "POST", path: "/3/movie/{movie_id}/rating", access: "write", hasBody: true },
  { id: "movies.recommendations", version: 3, method: "GET", path: "/3/movie/{movie_id}/recommendations", access: "public", supportsLanguage: true },
  { id: "movies.releaseDates", version: 3, method: "GET", path: "/3/movie/{movie_id}/release_dates", access: "public" },
  { id: "movies.reviews", version: 3, method: "GET", path: "/3/movie/{movie_id}/reviews", access: "public", supportsLanguage: true },
  { id: "movies.similar", version: 3, method: "GET", path: "/3/movie/{movie_id}/similar", access: "public", supportsLanguage: true },
  { id: "movies.translations", version: 3, method: "GET", path: "/3/movie/{movie_id}/translations", access: "public" },
  { id: "movies.videos", version: 3, method: "GET", path: "/3/movie/{movie_id}/videos", access: "public", supportsLanguage: true },
  { id: "movies.watchProviders", version: 3, method: "GET", path: "/3/movie/{movie_id}/watch/providers", access: "public" },

  // v3: networks (3)
  { id: "networks.details", version: 3, method: "GET", path: "/3/network/{network_id}", access: "public" },
  { id: "networks.alternativeNames", version: 3, method: "GET", path: "/3/network/{network_id}/alternative_names", access: "public" },
  { id: "networks.images", version: 3, method: "GET", path: "/3/network/{network_id}/images", access: "public" },

  // v3: people (11)
  { id: "people.latest", version: 3, method: "GET", path: "/3/person/latest", access: "public" },
  { id: "people.popular", version: 3, method: "GET", path: "/3/person/popular", access: "public", supportsLanguage: true },
  { id: "people.details", version: 3, method: "GET", path: "/3/person/{person_id}", access: "public", supportsLanguage: true },
  { id: "people.changes", version: 3, method: "GET", path: "/3/person/{person_id}/changes", access: "public" },
  { id: "people.combinedCredits", version: 3, method: "GET", path: "/3/person/{person_id}/combined_credits", access: "public", supportsLanguage: true },
  { id: "people.externalIds", version: 3, method: "GET", path: "/3/person/{person_id}/external_ids", access: "public" },
  { id: "people.images", version: 3, method: "GET", path: "/3/person/{person_id}/images", access: "public" },
  { id: "people.movieCredits", version: 3, method: "GET", path: "/3/person/{person_id}/movie_credits", access: "public", supportsLanguage: true },
  { id: "people.taggedImages", version: 3, method: "GET", path: "/3/person/{person_id}/tagged_images", access: "public" },
  { id: "people.translations", version: 3, method: "GET", path: "/3/person/{person_id}/translations", access: "public" },
  { id: "people.tvCredits", version: 3, method: "GET", path: "/3/person/{person_id}/tv_credits", access: "public", supportsLanguage: true },

  // v3: reviews (1)
  { id: "reviews.details", version: 3, method: "GET", path: "/3/review/{review_id}", access: "public" },

  // v3: search (7)
  { id: "search.collections", version: 3, method: "GET", path: "/3/search/collection", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "search.companies", version: 3, method: "GET", path: "/3/search/company", access: "public" },
  { id: "search.keywords", version: 3, method: "GET", path: "/3/search/keyword", access: "public" },
  { id: "search.movies", version: 3, method: "GET", path: "/3/search/movie", access: "public", supportsLanguage: true, supportsRegion: true },
  { id: "search.multi", version: 3, method: "GET", path: "/3/search/multi", access: "public", supportsLanguage: true },
  { id: "search.people", version: 3, method: "GET", path: "/3/search/person", access: "public", supportsLanguage: true },
  { id: "search.tv", version: 3, method: "GET", path: "/3/search/tv", access: "public", supportsLanguage: true },

  // v3: trending (4)
  { id: "trending.all", version: 3, method: "GET", path: "/3/trending/all/{time_window}", access: "public", supportsLanguage: true },
  { id: "trending.movies", version: 3, method: "GET", path: "/3/trending/movie/{time_window}", access: "public", supportsLanguage: true },
  { id: "trending.people", version: 3, method: "GET", path: "/3/trending/person/{time_window}", access: "public", supportsLanguage: true },
  { id: "trending.tv", version: 3, method: "GET", path: "/3/trending/tv/{time_window}", access: "public", supportsLanguage: true },

  // v3: tv (26)
  { id: "tv.airingToday", version: 3, method: "GET", path: "/3/tv/airing_today", access: "public", supportsLanguage: true },
  { id: "tv.latest", version: 3, method: "GET", path: "/3/tv/latest", access: "public" },
  { id: "tv.onTheAir", version: 3, method: "GET", path: "/3/tv/on_the_air", access: "public", supportsLanguage: true },
  { id: "tv.popular", version: 3, method: "GET", path: "/3/tv/popular", access: "public", supportsLanguage: true },
  { id: "tv.topRated", version: 3, method: "GET", path: "/3/tv/top_rated", access: "public", supportsLanguage: true },
  { id: "tv.details", version: 3, method: "GET", path: "/3/tv/{series_id}", access: "public", supportsLanguage: true },
  { id: "tv.accountStates", version: 3, method: "GET", path: "/3/tv/{series_id}/account_states", access: "user" },
  { id: "tv.aggregateCredits", version: 3, method: "GET", path: "/3/tv/{series_id}/aggregate_credits", access: "public", supportsLanguage: true },
  { id: "tv.alternativeTitles", version: 3, method: "GET", path: "/3/tv/{series_id}/alternative_titles", access: "public" },
  { id: "tv.changes", version: 3, method: "GET", path: "/3/tv/{series_id}/changes", access: "public" },
  { id: "tv.contentRatings", version: 3, method: "GET", path: "/3/tv/{series_id}/content_ratings", access: "public" },
  { id: "tv.credits", version: 3, method: "GET", path: "/3/tv/{series_id}/credits", access: "public", supportsLanguage: true },
  { id: "tv.episodeGroups", version: 3, method: "GET", path: "/3/tv/{series_id}/episode_groups", access: "public" },
  { id: "tv.externalIds", version: 3, method: "GET", path: "/3/tv/{series_id}/external_ids", access: "public" },
  { id: "tv.images", version: 3, method: "GET", path: "/3/tv/{series_id}/images", access: "public", supportsLanguage: true },
  { id: "tv.keywords", version: 3, method: "GET", path: "/3/tv/{series_id}/keywords", access: "public" },
  { id: "tv.lists", version: 3, method: "GET", path: "/3/tv/{series_id}/lists", access: "public", supportsLanguage: true },
  { id: "tv.deleteRating", version: 3, method: "DELETE", path: "/3/tv/{series_id}/rating", access: "write" },
  { id: "tv.rate", version: 3, method: "POST", path: "/3/tv/{series_id}/rating", access: "write", hasBody: true },
  { id: "tv.recommendations", version: 3, method: "GET", path: "/3/tv/{series_id}/recommendations", access: "public", supportsLanguage: true },
  { id: "tv.reviews", version: 3, method: "GET", path: "/3/tv/{series_id}/reviews", access: "public", supportsLanguage: true },
  { id: "tv.screenedTheatrically", version: 3, method: "GET", path: "/3/tv/{series_id}/screened_theatrically", access: "public" },
  { id: "tv.similar", version: 3, method: "GET", path: "/3/tv/{series_id}/similar", access: "public", supportsLanguage: true },
  { id: "tv.translations", version: 3, method: "GET", path: "/3/tv/{series_id}/translations", access: "public" },
  { id: "tv.videos", version: 3, method: "GET", path: "/3/tv/{series_id}/videos", access: "public", supportsLanguage: true },
  { id: "tv.watchProviders", version: 3, method: "GET", path: "/3/tv/{series_id}/watch/providers", access: "public" },

  // v3: tvSeasons (10)
  { id: "tvSeasons.changes", version: 3, method: "GET", path: "/3/tv/season/{season_id}/changes", access: "public" },
  { id: "tvSeasons.details", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}", access: "public", supportsLanguage: true },
  { id: "tvSeasons.accountStates", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/account_states", access: "user" },
  { id: "tvSeasons.aggregateCredits", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/aggregate_credits", access: "public", supportsLanguage: true },
  { id: "tvSeasons.credits", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/credits", access: "public", supportsLanguage: true },
  { id: "tvSeasons.externalIds", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/external_ids", access: "public" },
  { id: "tvSeasons.images", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/images", access: "public", supportsLanguage: true },
  { id: "tvSeasons.translations", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/translations", access: "public" },
  { id: "tvSeasons.videos", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/videos", access: "public", supportsLanguage: true },
  { id: "tvSeasons.watchProviders", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/watch/providers", access: "public", supportsLanguage: true },

  // v3: tvEpisodes (10)
  { id: "tvEpisodes.changes", version: 3, method: "GET", path: "/3/tv/episode/{episode_id}/changes", access: "public" },
  { id: "tvEpisodes.details", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}", access: "public", supportsLanguage: true },
  { id: "tvEpisodes.accountStates", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states", access: "user" },
  { id: "tvEpisodes.credits", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits", access: "public", supportsLanguage: true },
  { id: "tvEpisodes.externalIds", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids", access: "public" },
  { id: "tvEpisodes.images", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images", access: "public", supportsLanguage: true },
  { id: "tvEpisodes.deleteRating", version: 3, method: "DELETE", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating", access: "write" },
  { id: "tvEpisodes.rate", version: 3, method: "POST", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating", access: "write", hasBody: true },
  { id: "tvEpisodes.translations", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations", access: "public" },
  { id: "tvEpisodes.videos", version: 3, method: "GET", path: "/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos", access: "public", supportsLanguage: true },

  // v3: tvEpisodeGroups (1)
  { id: "tvEpisodeGroups.details", version: 3, method: "GET", path: "/3/tv/episode_group/{tv_episode_group_id}", access: "public" },

  // v3: watchProviders (3)
  { id: "watchProviders.movie", version: 3, method: "GET", path: "/3/watch/providers/movie", access: "public", supportsLanguage: true },
  { id: "watchProviders.regions", version: 3, method: "GET", path: "/3/watch/providers/regions", access: "public", supportsLanguage: true },
  { id: "watchProviders.tv", version: 3, method: "GET", path: "/3/watch/providers/tv", access: "public", supportsLanguage: true },

  // v4: auth (3)
  { id: "v4.auth.createRequestToken", version: 4, method: "POST", path: "/4/auth/request_token", access: "write", hasBody: true },
  { id: "v4.auth.createAccessToken", version: 4, method: "POST", path: "/4/auth/access_token", access: "write", hasBody: true },
  { id: "v4.auth.logout", version: 4, method: "DELETE", path: "/4/auth/access_token", access: "write", hasBody: true },

  // v4: account (9)
  { id: "v4.account.lists", version: 4, method: "GET", path: "/4/account/{account_object_id}/lists", access: "user", supportsLanguage: true },
  { id: "v4.account.favoriteMovies", version: 4, method: "GET", path: "/4/account/{account_object_id}/movie/favorites", access: "user", supportsLanguage: true },
  { id: "v4.account.favoriteTv", version: 4, method: "GET", path: "/4/account/{account_object_id}/tv/favorites", access: "user", supportsLanguage: true },
  { id: "v4.account.ratedMovies", version: 4, method: "GET", path: "/4/account/{account_object_id}/movie/rated", access: "user", supportsLanguage: true },
  { id: "v4.account.ratedTv", version: 4, method: "GET", path: "/4/account/{account_object_id}/tv/rated", access: "user", supportsLanguage: true },
  { id: "v4.account.movieRecommendations", version: 4, method: "GET", path: "/4/account/{account_object_id}/movie/recommendations", access: "user", supportsLanguage: true },
  { id: "v4.account.tvRecommendations", version: 4, method: "GET", path: "/4/account/{account_object_id}/tv/recommendations", access: "user", supportsLanguage: true },
  { id: "v4.account.movieWatchlist", version: 4, method: "GET", path: "/4/account/{account_object_id}/movie/watchlist", access: "user", supportsLanguage: true },
  { id: "v4.account.tvWatchlist", version: 4, method: "GET", path: "/4/account/{account_object_id}/tv/watchlist", access: "user", supportsLanguage: true },

  // v4: lists (9)
  { id: "v4.lists.details", version: 4, method: "GET", path: "/4/list/{list_id}", access: "user", supportsLanguage: true },
  { id: "v4.lists.create", version: 4, method: "POST", path: "/4/list", access: "write", hasBody: true },
  { id: "v4.lists.update", version: 4, method: "PUT", path: "/4/list/{list_id}", access: "write", hasBody: true },
  { id: "v4.lists.delete", version: 4, method: "DELETE", path: "/4/list/{list_id}", access: "write" },
  { id: "v4.lists.addItems", version: 4, method: "POST", path: "/4/list/{list_id}/items", access: "write", hasBody: true },
  { id: "v4.lists.updateItems", version: 4, method: "PUT", path: "/4/list/{list_id}/items", access: "write", hasBody: true },
  { id: "v4.lists.removeItems", version: 4, method: "DELETE", path: "/4/list/{list_id}/items", access: "write", hasBody: true },
  { id: "v4.lists.clear", version: 4, method: "GET", path: "/4/list/{list_id}/clear", access: "write" },
  { id: "v4.lists.itemStatus", version: 4, method: "GET", path: "/4/list/{list_id}/item_status", access: "user" },
] as const satisfies readonly EndpointEntry[];

export type EndpointId = (typeof ENDPOINT_REGISTRY)[number]["id"];

export const ENDPOINT_BY_ID: ReadonlyMap<string, EndpointEntry> = new Map(
  ENDPOINT_REGISTRY.map((entry) => [entry.id, entry]),
);
