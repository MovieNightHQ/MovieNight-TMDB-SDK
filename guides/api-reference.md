# @movienighthq/tmdb API Reference

Auto-generated from `src/endpoints/registry.ts` (173 operations: 152 v3 + 21 v4).

- **Access classes**:
  - `public`: catalogue data — retried automatically on GET failures, cacheable, allowed by the proxy by default.
  - `user`: private user data — retried on GET failures, never cached, requires `authorize` in the proxy and `userKey` in React hooks.
  - `write`: mutates state (including GET operations like `auth.createRequestToken`, `auth.createGuestSession`, and `v4.lists.clear`) — never retried automatically, requires `authorize` in the proxy, exposed as React mutations.

## `tmdb.account`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(accountId: number, params?: AccountDetailsParams, options?: RequestOptions)` | `Promise<AccountDetailsResponse>` | `user` | `useAccountDetails` |
| `setFavorite` | `(accountId: number, params: AccountSetFavoriteParams, options?: RequestOptions)` | `Promise<AccountSetFavoriteResponse>` | `write` | `useAccountSetFavorite` |
| `favoriteMovies` | `(accountId: number, params?: AccountFavoriteMoviesParams, options?: RequestOptions)` | `Promise<AccountFavoriteMoviesResponse>` | `user` | `useAccountFavoriteMovies` / `useAccountFavoriteMoviesInfinite` |
| `favoriteTv` | `(accountId: number, params?: AccountFavoriteTvParams, options?: RequestOptions)` | `Promise<AccountFavoriteTvResponse>` | `user` | `useAccountFavoriteTv` / `useAccountFavoriteTvInfinite` |
| `lists` | `(accountId: number, params?: AccountListsParams, options?: RequestOptions)` | `Promise<AccountListsResponse>` | `user` | `useAccountLists` / `useAccountListsInfinite` |
| `ratedMovies` | `(accountId: number, params?: AccountRatedMoviesParams, options?: RequestOptions)` | `Promise<AccountRatedMoviesResponse>` | `user` | `useAccountRatedMovies` / `useAccountRatedMoviesInfinite` |
| `ratedTv` | `(accountId: number, params?: AccountRatedTvParams, options?: RequestOptions)` | `Promise<AccountRatedTvResponse>` | `user` | `useAccountRatedTv` / `useAccountRatedTvInfinite` |
| `ratedTvEpisodes` | `(accountId: number, params?: AccountRatedTvEpisodesParams, options?: RequestOptions)` | `Promise<AccountRatedTvEpisodesResponse>` | `user` | `useAccountRatedTvEpisodes` / `useAccountRatedTvEpisodesInfinite` |
| `setWatchlist` | `(accountId: number, params: AccountSetWatchlistParams, options?: RequestOptions)` | `Promise<AccountSetWatchlistResponse>` | `write` | `useAccountSetWatchlist` |
| `watchlistMovies` | `(accountId: number, params?: AccountWatchlistMoviesParams, options?: RequestOptions)` | `Promise<AccountWatchlistMoviesResponse>` | `user` | `useAccountWatchlistMovies` / `useAccountWatchlistMoviesInfinite` |
| `watchlistTv` | `(accountId: number, params?: AccountWatchlistTvParams, options?: RequestOptions)` | `Promise<AccountWatchlistTvResponse>` | `user` | `useAccountWatchlistTv` / `useAccountWatchlistTvInfinite` |

## `tmdb.auth`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `validate` | `(params?: AuthValidateParams, options?: RequestOptions)` | `Promise<AuthValidateResponse>` | `user` | `useAuthValidate` |
| `createGuestSession` | `(params?: AuthCreateGuestSessionParams, options?: RequestOptions)` | `Promise<AuthCreateGuestSessionResponse>` | `write` | `useAuthCreateGuestSession` |
| `deleteSession` | `(params: AuthDeleteSessionParams, options?: RequestOptions)` | `Promise<AuthDeleteSessionResponse>` | `write` | `useAuthDeleteSession` |
| `createSessionFromV4Token` | `(params: AuthCreateSessionFromV4TokenParams, options?: RequestOptions)` | `Promise<AuthCreateSessionFromV4TokenResponse>` | `write` | `useAuthCreateSessionFromV4Token` |
| `createSession` | `(params: AuthCreateSessionParams, options?: RequestOptions)` | `Promise<AuthCreateSessionResponse>` | `write` | `useAuthCreateSession` |
| `createRequestToken` | `(params?: AuthCreateRequestTokenParams, options?: RequestOptions)` | `Promise<AuthCreateRequestTokenResponse>` | `write` | `useAuthCreateRequestToken` |
| `validateWithLogin` | `(params: AuthValidateWithLoginParams, options?: RequestOptions)` | `Promise<AuthValidateWithLoginResponse>` | `write` | `useAuthValidateWithLogin` |

## `tmdb.certifications`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `movie` | `(params?: CertificationsMovieParams, options?: RequestOptions)` | `Promise<CertificationsMovieResponse>` | `public` | `useCertificationsMovie` |
| `tv` | `(params?: CertificationsTvParams, options?: RequestOptions)` | `Promise<CertificationsTvResponse>` | `public` | `useCertificationsTv` |

## `tmdb.changes`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `movies` | `(params?: ChangesMoviesParams, options?: RequestOptions)` | `Promise<ChangesMoviesResponse>` | `public` | `useChangesMovies` / `useChangesMoviesInfinite` |
| `people` | `(params?: ChangesPeopleParams, options?: RequestOptions)` | `Promise<ChangesPeopleResponse>` | `public` | `useChangesPeople` / `useChangesPeopleInfinite` |
| `tv` | `(params?: ChangesTvParams, options?: RequestOptions)` | `Promise<ChangesTvResponse>` | `public` | `useChangesTv` / `useChangesTvInfinite` |

## `tmdb.collections`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(collectionId: number, params?: CollectionsDetailsParams, options?: RequestOptions)` | `Promise<CollectionsDetailsResponse>` | `public` | `useCollectionsDetails` |
| `images` | `(collectionId: number, params?: CollectionsImagesParams, options?: RequestOptions)` | `Promise<CollectionsImagesResponse>` | `public` | `useCollectionsImages` |
| `translations` | `(collectionId: number, params?: CollectionsTranslationsParams, options?: RequestOptions)` | `Promise<CollectionsTranslationsResponse>` | `public` | `useCollectionsTranslations` |

## `tmdb.companies`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(companyId: number, params?: CompaniesDetailsParams, options?: RequestOptions)` | `Promise<CompaniesDetailsResponse>` | `public` | `useCompaniesDetails` |
| `alternativeNames` | `(companyId: number, params?: CompaniesAlternativeNamesParams, options?: RequestOptions)` | `Promise<CompaniesAlternativeNamesResponse>` | `public` | `useCompaniesAlternativeNames` |
| `images` | `(companyId: number, params?: CompaniesImagesParams, options?: RequestOptions)` | `Promise<CompaniesImagesResponse>` | `public` | `useCompaniesImages` |

## `tmdb.configuration`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(params?: ConfigurationDetailsParams, options?: RequestOptions)` | `Promise<ConfigurationDetailsResponse>` | `public` | `useConfigurationDetails` |
| `countries` | `(params?: ConfigurationCountriesParams, options?: RequestOptions)` | `Promise<ConfigurationCountriesResponse>` | `public` | `useConfigurationCountries` |
| `jobs` | `(params?: ConfigurationJobsParams, options?: RequestOptions)` | `Promise<ConfigurationJobsResponse>` | `public` | `useConfigurationJobs` |
| `languages` | `(params?: ConfigurationLanguagesParams, options?: RequestOptions)` | `Promise<ConfigurationLanguagesResponse>` | `public` | `useConfigurationLanguages` |
| `primaryTranslations` | `(params?: ConfigurationPrimaryTranslationsParams, options?: RequestOptions)` | `Promise<ConfigurationPrimaryTranslationsResponse>` | `public` | `useConfigurationPrimaryTranslations` |
| `timezones` | `(params?: ConfigurationTimezonesParams, options?: RequestOptions)` | `Promise<ConfigurationTimezonesResponse>` | `public` | `useConfigurationTimezones` |

## `tmdb.credits`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(creditId: string, params?: CreditsDetailsParams, options?: RequestOptions)` | `Promise<CreditsDetailsResponse>` | `public` | `useCreditsDetails` |

## `tmdb.discover`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `movie` | `(params?: DiscoverMovieParams, options?: RequestOptions)` | `Promise<DiscoverMovieResponse>` | `public` | `useDiscoverMovie` / `useDiscoverMovieInfinite` |
| `tv` | `(params?: DiscoverTvParams, options?: RequestOptions)` | `Promise<DiscoverTvResponse>` | `public` | `useDiscoverTv` / `useDiscoverTvInfinite` |

## `tmdb.find`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `byExternalId` | `(externalId: string, params: FindByExternalIdParams, options?: RequestOptions)` | `Promise<FindByExternalIdResponse>` | `public` | `useFindByExternalId` |

## `tmdb.genres`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `movie` | `(params?: GenresMovieParams, options?: RequestOptions)` | `Promise<GenresMovieResponse>` | `public` | `useGenresMovie` |
| `tv` | `(params?: GenresTvParams, options?: RequestOptions)` | `Promise<GenresTvResponse>` | `public` | `useGenresTv` |

## `tmdb.guestSessions`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `ratedMovies` | `(guestSessionId: string, params?: GuestSessionsRatedMoviesParams, options?: RequestOptions)` | `Promise<GuestSessionsRatedMoviesResponse>` | `user` | `useGuestSessionsRatedMovies` / `useGuestSessionsRatedMoviesInfinite` |
| `ratedTv` | `(guestSessionId: string, params?: GuestSessionsRatedTvParams, options?: RequestOptions)` | `Promise<GuestSessionsRatedTvResponse>` | `user` | `useGuestSessionsRatedTv` / `useGuestSessionsRatedTvInfinite` |
| `ratedTvEpisodes` | `(guestSessionId: string, params?: GuestSessionsRatedTvEpisodesParams, options?: RequestOptions)` | `Promise<GuestSessionsRatedTvEpisodesResponse>` | `user` | `useGuestSessionsRatedTvEpisodes` / `useGuestSessionsRatedTvEpisodesInfinite` |

## `tmdb.keywords`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(keywordId: number, params?: KeywordsDetailsParams, options?: RequestOptions)` | `Promise<KeywordsDetailsResponse>` | `public` | `useKeywordsDetails` |
| `movies` | `(keywordId: number, params?: KeywordsMoviesParams, options?: RequestOptions)` | `Promise<KeywordsMoviesResponse>` | `public` | `useKeywordsMovies` / `useKeywordsMoviesInfinite` |

## `tmdb.lists`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `create` | `(params: ListsCreateParams, options?: RequestOptions)` | `Promise<ListsCreateResponse>` | `write` | `useListsCreate` |
| `delete` | `(listId: number, params: ListsDeleteParams, options?: RequestOptions)` | `Promise<ListsDeleteResponse>` | `write` | `useListsDelete` |
| `details` | `(listId: number, params?: ListsDetailsParams, options?: RequestOptions)` | `Promise<ListsDetailsResponse>` | `user` | `useListsDetails` / `useListsDetailsInfinite` |
| `addMovie` | `(listId: number, params: ListsAddMovieParams, options?: RequestOptions)` | `Promise<ListsAddMovieResponse>` | `write` | `useListsAddMovie` |
| `clear` | `(listId: number, params: ListsClearParams, options?: RequestOptions)` | `Promise<ListsClearResponse>` | `write` | `useListsClear` |
| `itemStatus` | `(listId: number, params?: ListsItemStatusParams, options?: RequestOptions)` | `Promise<ListsItemStatusResponse>` | `user` | `useListsItemStatus` |
| `removeMovie` | `(listId: number, params: ListsRemoveMovieParams, options?: RequestOptions)` | `Promise<ListsRemoveMovieResponse>` | `write` | `useListsRemoveMovie` |

## `tmdb.movies`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `latest` | `(params?: MoviesLatestParams, options?: RequestOptions)` | `Promise<MoviesLatestResponse>` | `public` | `useMoviesLatest` |
| `nowPlaying` | `(params?: MoviesNowPlayingParams, options?: RequestOptions)` | `Promise<MoviesNowPlayingResponse>` | `public` | `useMoviesNowPlaying` / `useMoviesNowPlayingInfinite` |
| `popular` | `(params?: MoviesPopularParams, options?: RequestOptions)` | `Promise<MoviesPopularResponse>` | `public` | `useMoviesPopular` / `useMoviesPopularInfinite` |
| `topRated` | `(params?: MoviesTopRatedParams, options?: RequestOptions)` | `Promise<MoviesTopRatedResponse>` | `public` | `useMoviesTopRated` / `useMoviesTopRatedInfinite` |
| `upcoming` | `(params?: MoviesUpcomingParams, options?: RequestOptions)` | `Promise<MoviesUpcomingResponse>` | `public` | `useMoviesUpcoming` / `useMoviesUpcomingInfinite` |
| `details` | `(movieId: number, params?: MoviesDetailsParams, options?: RequestOptions)` | `Promise<MoviesDetailsResponse>` | `public` | `useMoviesDetails` |
| `accountStates` | `(movieId: number, params?: MoviesAccountStatesParams, options?: RequestOptions)` | `Promise<MoviesAccountStatesResponse>` | `user` | `useMoviesAccountStates` |
| `alternativeTitles` | `(movieId: number, params?: MoviesAlternativeTitlesParams, options?: RequestOptions)` | `Promise<MoviesAlternativeTitlesResponse>` | `public` | `useMoviesAlternativeTitles` |
| `changes` | `(movieId: number, params?: MoviesChangesParams, options?: RequestOptions)` | `Promise<MoviesChangesResponse>` | `public` | `useMoviesChanges` / `useMoviesChangesInfinite` |
| `credits` | `(movieId: number, params?: MoviesCreditsParams, options?: RequestOptions)` | `Promise<MoviesCreditsResponse>` | `public` | `useMoviesCredits` |
| `externalIds` | `(movieId: number, params?: MoviesExternalIdsParams, options?: RequestOptions)` | `Promise<MoviesExternalIdsResponse>` | `public` | `useMoviesExternalIds` |
| `images` | `(movieId: number, params?: MoviesImagesParams, options?: RequestOptions)` | `Promise<MoviesImagesResponse>` | `public` | `useMoviesImages` |
| `keywords` | `(movieId: number, params?: MoviesKeywordsParams, options?: RequestOptions)` | `Promise<MoviesKeywordsResponse>` | `public` | `useMoviesKeywords` |
| `lists` | `(movieId: number, params?: MoviesListsParams, options?: RequestOptions)` | `Promise<MoviesListsResponse>` | `public` | `useMoviesLists` / `useMoviesListsInfinite` |
| `deleteRating` | `(movieId: number, params?: MoviesDeleteRatingParams, options?: RequestOptions)` | `Promise<MoviesDeleteRatingResponse>` | `write` | `useMoviesDeleteRating` |
| `rate` | `(movieId: number, params: MoviesRateParams, options?: RequestOptions)` | `Promise<MoviesRateResponse>` | `write` | `useMoviesRate` |
| `recommendations` | `(movieId: number, params?: MoviesRecommendationsParams, options?: RequestOptions)` | `Promise<MoviesRecommendationsResponse>` | `public` | `useMoviesRecommendations` / `useMoviesRecommendationsInfinite` |
| `releaseDates` | `(movieId: number, params?: MoviesReleaseDatesParams, options?: RequestOptions)` | `Promise<MoviesReleaseDatesResponse>` | `public` | `useMoviesReleaseDates` |
| `reviews` | `(movieId: number, params?: MoviesReviewsParams, options?: RequestOptions)` | `Promise<MoviesReviewsResponse>` | `public` | `useMoviesReviews` / `useMoviesReviewsInfinite` |
| `similar` | `(movieId: number, params?: MoviesSimilarParams, options?: RequestOptions)` | `Promise<MoviesSimilarResponse>` | `public` | `useMoviesSimilar` / `useMoviesSimilarInfinite` |
| `translations` | `(movieId: number, params?: MoviesTranslationsParams, options?: RequestOptions)` | `Promise<MoviesTranslationsResponse>` | `public` | `useMoviesTranslations` |
| `videos` | `(movieId: number, params?: MoviesVideosParams, options?: RequestOptions)` | `Promise<MoviesVideosResponse>` | `public` | `useMoviesVideos` |
| `watchProviders` | `(movieId: number, params?: MoviesWatchProvidersParams, options?: RequestOptions)` | `Promise<MoviesWatchProvidersResponse>` | `public` | `useMoviesWatchProviders` |

## `tmdb.networks`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(networkId: number, params?: NetworksDetailsParams, options?: RequestOptions)` | `Promise<NetworksDetailsResponse>` | `public` | `useNetworksDetails` |
| `alternativeNames` | `(networkId: number, params?: NetworksAlternativeNamesParams, options?: RequestOptions)` | `Promise<NetworksAlternativeNamesResponse>` | `public` | `useNetworksAlternativeNames` |
| `images` | `(networkId: number, params?: NetworksImagesParams, options?: RequestOptions)` | `Promise<NetworksImagesResponse>` | `public` | `useNetworksImages` |

## `tmdb.people`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `latest` | `(params?: PeopleLatestParams, options?: RequestOptions)` | `Promise<PeopleLatestResponse>` | `public` | `usePeopleLatest` |
| `popular` | `(params?: PeoplePopularParams, options?: RequestOptions)` | `Promise<PeoplePopularResponse>` | `public` | `usePeoplePopular` / `usePeoplePopularInfinite` |
| `details` | `(personId: number, params?: PeopleDetailsParams, options?: RequestOptions)` | `Promise<PeopleDetailsResponse>` | `public` | `usePeopleDetails` |
| `changes` | `(personId: number, params?: PeopleChangesParams, options?: RequestOptions)` | `Promise<PeopleChangesResponse>` | `public` | `usePeopleChanges` / `usePeopleChangesInfinite` |
| `combinedCredits` | `(personId: number, params?: PeopleCombinedCreditsParams, options?: RequestOptions)` | `Promise<PeopleCombinedCreditsResponse>` | `public` | `usePeopleCombinedCredits` |
| `externalIds` | `(personId: number, params?: PeopleExternalIdsParams, options?: RequestOptions)` | `Promise<PeopleExternalIdsResponse>` | `public` | `usePeopleExternalIds` |
| `images` | `(personId: number, params?: PeopleImagesParams, options?: RequestOptions)` | `Promise<PeopleImagesResponse>` | `public` | `usePeopleImages` |
| `movieCredits` | `(personId: number, params?: PeopleMovieCreditsParams, options?: RequestOptions)` | `Promise<PeopleMovieCreditsResponse>` | `public` | `usePeopleMovieCredits` |
| `taggedImages` | `(personId: number, params?: PeopleTaggedImagesParams, options?: RequestOptions)` | `Promise<PeopleTaggedImagesResponse>` | `public` | `usePeopleTaggedImages` / `usePeopleTaggedImagesInfinite` |
| `translations` | `(personId: number, params?: PeopleTranslationsParams, options?: RequestOptions)` | `Promise<PeopleTranslationsResponse>` | `public` | `usePeopleTranslations` |
| `tvCredits` | `(personId: number, params?: PeopleTvCreditsParams, options?: RequestOptions)` | `Promise<PeopleTvCreditsResponse>` | `public` | `usePeopleTvCredits` |

## `tmdb.reviews`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(reviewId: string, params?: ReviewsDetailsParams, options?: RequestOptions)` | `Promise<ReviewsDetailsResponse>` | `public` | `useReviewsDetails` |

## `tmdb.search`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `collections` | `(params: SearchCollectionsParams, options?: RequestOptions)` | `Promise<SearchCollectionsResponse>` | `public` | `useSearchCollections` / `useSearchCollectionsInfinite` |
| `companies` | `(params: SearchCompaniesParams, options?: RequestOptions)` | `Promise<SearchCompaniesResponse>` | `public` | `useSearchCompanies` / `useSearchCompaniesInfinite` |
| `keywords` | `(params: SearchKeywordsParams, options?: RequestOptions)` | `Promise<SearchKeywordsResponse>` | `public` | `useSearchKeywords` / `useSearchKeywordsInfinite` |
| `movies` | `(params: SearchMoviesParams, options?: RequestOptions)` | `Promise<SearchMoviesResponse>` | `public` | `useSearchMovies` / `useSearchMoviesInfinite` |
| `multi` | `(params: SearchMultiParams, options?: RequestOptions)` | `Promise<SearchMultiResponse>` | `public` | `useSearchMulti` / `useSearchMultiInfinite` |
| `people` | `(params: SearchPeopleParams, options?: RequestOptions)` | `Promise<SearchPeopleResponse>` | `public` | `useSearchPeople` / `useSearchPeopleInfinite` |
| `tv` | `(params: SearchTvParams, options?: RequestOptions)` | `Promise<SearchTvResponse>` | `public` | `useSearchTv` / `useSearchTvInfinite` |

## `tmdb.trending`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `all` | `(timeWindow: TrendingTimeWindow, params?: TrendingAllParams, options?: RequestOptions)` | `Promise<TrendingAllResponse>` | `public` | `useTrendingAll` |
| `movies` | `(timeWindow: TrendingTimeWindow, params?: TrendingMoviesParams, options?: RequestOptions)` | `Promise<TrendingMoviesResponse>` | `public` | `useTrendingMovies` |
| `people` | `(timeWindow: TrendingTimeWindow, params?: TrendingPeopleParams, options?: RequestOptions)` | `Promise<TrendingPeopleResponse>` | `public` | `useTrendingPeople` |
| `tv` | `(timeWindow: TrendingTimeWindow, params?: TrendingTvParams, options?: RequestOptions)` | `Promise<TrendingTvResponse>` | `public` | `useTrendingTv` |

## `tmdb.tv`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `airingToday` | `(params?: TvAiringTodayParams, options?: RequestOptions)` | `Promise<TvAiringTodayResponse>` | `public` | `useTvAiringToday` / `useTvAiringTodayInfinite` |
| `latest` | `(params?: TvLatestParams, options?: RequestOptions)` | `Promise<TvLatestResponse>` | `public` | `useTvLatest` |
| `onTheAir` | `(params?: TvOnTheAirParams, options?: RequestOptions)` | `Promise<TvOnTheAirResponse>` | `public` | `useTvOnTheAir` / `useTvOnTheAirInfinite` |
| `popular` | `(params?: TvPopularParams, options?: RequestOptions)` | `Promise<TvPopularResponse>` | `public` | `useTvPopular` / `useTvPopularInfinite` |
| `topRated` | `(params?: TvTopRatedParams, options?: RequestOptions)` | `Promise<TvTopRatedResponse>` | `public` | `useTvTopRated` / `useTvTopRatedInfinite` |
| `details` | `(seriesId: number, params?: TvDetailsParams, options?: RequestOptions)` | `Promise<TvDetailsResponse>` | `public` | `useTvDetails` |
| `accountStates` | `(seriesId: number, params?: TvAccountStatesParams, options?: RequestOptions)` | `Promise<TvAccountStatesResponse>` | `user` | `useTvAccountStates` |
| `aggregateCredits` | `(seriesId: number, params?: TvAggregateCreditsParams, options?: RequestOptions)` | `Promise<TvAggregateCreditsResponse>` | `public` | `useTvAggregateCredits` |
| `alternativeTitles` | `(seriesId: number, params?: TvAlternativeTitlesParams, options?: RequestOptions)` | `Promise<TvAlternativeTitlesResponse>` | `public` | `useTvAlternativeTitles` |
| `changes` | `(seriesId: number, params?: TvChangesParams, options?: RequestOptions)` | `Promise<TvChangesResponse>` | `public` | `useTvChanges` / `useTvChangesInfinite` |
| `contentRatings` | `(seriesId: number, params?: TvContentRatingsParams, options?: RequestOptions)` | `Promise<TvContentRatingsResponse>` | `public` | `useTvContentRatings` |
| `credits` | `(seriesId: number, params?: TvCreditsParams, options?: RequestOptions)` | `Promise<TvCreditsResponse>` | `public` | `useTvCredits` |
| `episodeGroups` | `(seriesId: number, params?: TvEpisodeGroupsParams, options?: RequestOptions)` | `Promise<TvEpisodeGroupsResponse>` | `public` | `useTvEpisodeGroups` |
| `externalIds` | `(seriesId: number, params?: TvExternalIdsParams, options?: RequestOptions)` | `Promise<TvExternalIdsResponse>` | `public` | `useTvExternalIds` |
| `images` | `(seriesId: number, params?: TvImagesParams, options?: RequestOptions)` | `Promise<TvImagesResponse>` | `public` | `useTvImages` |
| `keywords` | `(seriesId: number, params?: TvKeywordsParams, options?: RequestOptions)` | `Promise<TvKeywordsResponse>` | `public` | `useTvKeywords` |
| `lists` | `(seriesId: number, params?: TvListsParams, options?: RequestOptions)` | `Promise<TvListsResponse>` | `public` | `useTvLists` / `useTvListsInfinite` |
| `deleteRating` | `(seriesId: number, params?: TvDeleteRatingParams, options?: RequestOptions)` | `Promise<TvDeleteRatingResponse>` | `write` | `useTvDeleteRating` |
| `rate` | `(seriesId: number, params: TvRateParams, options?: RequestOptions)` | `Promise<TvRateResponse>` | `write` | `useTvRate` |
| `recommendations` | `(seriesId: number, params?: TvRecommendationsParams, options?: RequestOptions)` | `Promise<TvRecommendationsResponse>` | `public` | `useTvRecommendations` / `useTvRecommendationsInfinite` |
| `reviews` | `(seriesId: number, params?: TvReviewsParams, options?: RequestOptions)` | `Promise<TvReviewsResponse>` | `public` | `useTvReviews` / `useTvReviewsInfinite` |
| `screenedTheatrically` | `(seriesId: number, params?: TvScreenedTheatricallyParams, options?: RequestOptions)` | `Promise<TvScreenedTheatricallyResponse>` | `public` | `useTvScreenedTheatrically` |
| `similar` | `(seriesId: number, params?: TvSimilarParams, options?: RequestOptions)` | `Promise<TvSimilarResponse>` | `public` | `useTvSimilar` / `useTvSimilarInfinite` |
| `translations` | `(seriesId: number, params?: TvTranslationsParams, options?: RequestOptions)` | `Promise<TvTranslationsResponse>` | `public` | `useTvTranslations` |
| `videos` | `(seriesId: number, params?: TvVideosParams, options?: RequestOptions)` | `Promise<TvVideosResponse>` | `public` | `useTvVideos` |
| `watchProviders` | `(seriesId: number, params?: TvWatchProvidersParams, options?: RequestOptions)` | `Promise<TvWatchProvidersResponse>` | `public` | `useTvWatchProviders` |

## `tmdb.tvSeasons`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `changes` | `(seasonId: number, params?: TvSeasonsChangesParams, options?: RequestOptions)` | `Promise<TvSeasonsChangesResponse>` | `public` | `useTvSeasonsChanges` / `useTvSeasonsChangesInfinite` |
| `details` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsDetailsParams, options?: RequestOptions)` | `Promise<TvSeasonsDetailsResponse>` | `public` | `useTvSeasonsDetails` |
| `accountStates` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsAccountStatesParams, options?: RequestOptions)` | `Promise<TvSeasonsAccountStatesResponse>` | `user` | `useTvSeasonsAccountStates` |
| `aggregateCredits` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsAggregateCreditsParams, options?: RequestOptions)` | `Promise<TvSeasonsAggregateCreditsResponse>` | `public` | `useTvSeasonsAggregateCredits` |
| `credits` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsCreditsParams, options?: RequestOptions)` | `Promise<TvSeasonsCreditsResponse>` | `public` | `useTvSeasonsCredits` |
| `externalIds` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsExternalIdsParams, options?: RequestOptions)` | `Promise<TvSeasonsExternalIdsResponse>` | `public` | `useTvSeasonsExternalIds` |
| `images` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsImagesParams, options?: RequestOptions)` | `Promise<TvSeasonsImagesResponse>` | `public` | `useTvSeasonsImages` |
| `translations` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsTranslationsParams, options?: RequestOptions)` | `Promise<TvSeasonsTranslationsResponse>` | `public` | `useTvSeasonsTranslations` |
| `videos` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsVideosParams, options?: RequestOptions)` | `Promise<TvSeasonsVideosResponse>` | `public` | `useTvSeasonsVideos` |
| `watchProviders` | `(seriesId: number, seasonNumber: number, params?: TvSeasonsWatchProvidersParams, options?: RequestOptions)` | `Promise<TvSeasonsWatchProvidersResponse>` | `public` | `useTvSeasonsWatchProviders` |

## `tmdb.tvEpisodes`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `changes` | `(episodeId: number, params?: TvEpisodesChangesParams, options?: RequestOptions)` | `Promise<TvEpisodesChangesResponse>` | `public` | `useTvEpisodesChanges` |
| `details` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesDetailsParams, options?: RequestOptions)` | `Promise<TvEpisodesDetailsResponse>` | `public` | `useTvEpisodesDetails` |
| `accountStates` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesAccountStatesParams, options?: RequestOptions)` | `Promise<TvEpisodesAccountStatesResponse>` | `user` | `useTvEpisodesAccountStates` |
| `credits` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesCreditsParams, options?: RequestOptions)` | `Promise<TvEpisodesCreditsResponse>` | `public` | `useTvEpisodesCredits` |
| `externalIds` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesExternalIdsParams, options?: RequestOptions)` | `Promise<TvEpisodesExternalIdsResponse>` | `public` | `useTvEpisodesExternalIds` |
| `images` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesImagesParams, options?: RequestOptions)` | `Promise<TvEpisodesImagesResponse>` | `public` | `useTvEpisodesImages` |
| `deleteRating` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesDeleteRatingParams, options?: RequestOptions)` | `Promise<TvEpisodesDeleteRatingResponse>` | `write` | `useTvEpisodesDeleteRating` |
| `rate` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params: TvEpisodesRateParams, options?: RequestOptions)` | `Promise<TvEpisodesRateResponse>` | `write` | `useTvEpisodesRate` |
| `translations` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesTranslationsParams, options?: RequestOptions)` | `Promise<TvEpisodesTranslationsResponse>` | `public` | `useTvEpisodesTranslations` |
| `videos` | `(seriesId: number, seasonNumber: number, episodeNumber: number, params?: TvEpisodesVideosParams, options?: RequestOptions)` | `Promise<TvEpisodesVideosResponse>` | `public` | `useTvEpisodesVideos` |

## `tmdb.tvEpisodeGroups`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(tvEpisodeGroupId: string, params?: TvEpisodeGroupsDetailsParams, options?: RequestOptions)` | `Promise<TvEpisodeGroupsDetailsResponse>` | `public` | `useTvEpisodeGroupsDetails` |

## `tmdb.watchProviders`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `movie` | `(params?: WatchProvidersMovieParams, options?: RequestOptions)` | `Promise<WatchProvidersMovieResponse>` | `public` | `useWatchProvidersMovie` |
| `regions` | `(params?: WatchProvidersRegionsParams, options?: RequestOptions)` | `Promise<WatchProvidersRegionsResponse>` | `public` | `useWatchProvidersRegions` |
| `tv` | `(params?: WatchProvidersTvParams, options?: RequestOptions)` | `Promise<WatchProvidersTvResponse>` | `public` | `useWatchProvidersTv` |

## `tmdb.v4.auth`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `createRequestToken` | `(params?: V4AuthCreateRequestTokenParams, options?: RequestOptions)` | `Promise<V4AuthCreateRequestTokenResponse>` | `write` | `useV4AuthCreateRequestToken` |
| `createAccessToken` | `(params: V4AuthCreateAccessTokenParams, options?: RequestOptions)` | `Promise<V4AuthCreateAccessTokenResponse>` | `write` | `useV4AuthCreateAccessToken` |
| `logout` | `(params: V4AuthLogoutParams, options?: RequestOptions)` | `Promise<V4AuthLogoutResponse>` | `write` | `useV4AuthLogout` |

## `tmdb.v4.account`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `lists` | `(accountObjectId: string, params?: V4AccountListsParams, options?: RequestOptions)` | `Promise<V4AccountListsResponse>` | `user` | `useV4AccountLists` / `useV4AccountListsInfinite` |
| `favoriteMovies` | `(accountObjectId: string, params?: V4AccountFavoriteMoviesParams, options?: RequestOptions)` | `Promise<V4AccountFavoriteMoviesResponse>` | `user` | `useV4AccountFavoriteMovies` / `useV4AccountFavoriteMoviesInfinite` |
| `favoriteTv` | `(accountObjectId: string, params?: V4AccountFavoriteTvParams, options?: RequestOptions)` | `Promise<V4AccountFavoriteTvResponse>` | `user` | `useV4AccountFavoriteTv` / `useV4AccountFavoriteTvInfinite` |
| `ratedMovies` | `(accountObjectId: string, params?: V4AccountRatedMoviesParams, options?: RequestOptions)` | `Promise<V4AccountRatedMoviesResponse>` | `user` | `useV4AccountRatedMovies` / `useV4AccountRatedMoviesInfinite` |
| `ratedTv` | `(accountObjectId: string, params?: V4AccountRatedTvParams, options?: RequestOptions)` | `Promise<V4AccountRatedTvResponse>` | `user` | `useV4AccountRatedTv` / `useV4AccountRatedTvInfinite` |
| `movieRecommendations` | `(accountObjectId: string, params?: V4AccountMovieRecommendationsParams, options?: RequestOptions)` | `Promise<V4AccountMovieRecommendationsResponse>` | `user` | `useV4AccountMovieRecommendations` / `useV4AccountMovieRecommendationsInfinite` |
| `tvRecommendations` | `(accountObjectId: string, params?: V4AccountTvRecommendationsParams, options?: RequestOptions)` | `Promise<V4AccountTvRecommendationsResponse>` | `user` | `useV4AccountTvRecommendations` / `useV4AccountTvRecommendationsInfinite` |
| `movieWatchlist` | `(accountObjectId: string, params?: V4AccountMovieWatchlistParams, options?: RequestOptions)` | `Promise<V4AccountMovieWatchlistResponse>` | `user` | `useV4AccountMovieWatchlist` / `useV4AccountMovieWatchlistInfinite` |
| `tvWatchlist` | `(accountObjectId: string, params?: V4AccountTvWatchlistParams, options?: RequestOptions)` | `Promise<V4AccountTvWatchlistResponse>` | `user` | `useV4AccountTvWatchlist` / `useV4AccountTvWatchlistInfinite` |

## `tmdb.v4.lists`

| Method | Parameters | Return Type | Access | React Hook |
|---|---|---|---|---|
| `details` | `(listId: number, params?: V4ListsDetailsParams, options?: RequestOptions)` | `Promise<V4ListsDetailsResponse>` | `user` | `useV4ListsDetails` / `useV4ListsDetailsInfinite` |
| `create` | `(params: V4ListsCreateParams, options?: RequestOptions)` | `Promise<V4ListsCreateResponse>` | `write` | `useV4ListsCreate` |
| `update` | `(listId: number, params: V4ListsUpdateParams, options?: RequestOptions)` | `Promise<V4ListsUpdateResponse>` | `write` | `useV4ListsUpdate` |
| `delete` | `(listId: number, options?: RequestOptions)` | `Promise<V4ListsDeleteResponse>` | `write` | `useV4ListsDelete` |
| `addItems` | `(listId: number, params: V4ListsAddItemsParams, options?: RequestOptions)` | `Promise<V4ListsAddItemsResponse>` | `write` | `useV4ListsAddItems` |
| `updateItems` | `(listId: number, params: V4ListsUpdateItemsParams, options?: RequestOptions)` | `Promise<V4ListsUpdateItemsResponse>` | `write` | `useV4ListsUpdateItems` |
| `removeItems` | `(listId: number, params: V4ListsRemoveItemsParams, options?: RequestOptions)` | `Promise<V4ListsRemoveItemsResponse>` | `write` | `useV4ListsRemoveItems` |
| `clear` | `(listId: number, options?: RequestOptions)` | `Promise<V4ListsClearResponse>` | `write` | `useV4ListsClear` |
| `itemStatus` | `(listId: number, params: V4ListsItemStatusParams, options?: RequestOptions)` | `Promise<V4ListsItemStatusResponse>` | `user` | `useV4ListsItemStatus` |
