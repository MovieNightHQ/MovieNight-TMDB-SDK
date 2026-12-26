# 13. Hook list

One row per operation (173 hooks + 45 infinite hooks), generated from `src/endpoints/registry.ts` via `scripts/generate-react.ts`.

| Operation | Hook | Kind | Infinite hook |
|---|---|---|---|
| `account.details` | `useAccountDetails` | query (userKey) |  |
| `account.setFavorite` | `useAccountSetFavorite` | mutation |  |
| `account.favoriteMovies` | `useAccountFavoriteMovies` | query (userKey) | `useAccountFavoriteMoviesInfinite` |
| `account.favoriteTv` | `useAccountFavoriteTv` | query (userKey) | `useAccountFavoriteTvInfinite` |
| `account.lists` | `useAccountLists` | query (userKey) | `useAccountListsInfinite` |
| `account.ratedMovies` | `useAccountRatedMovies` | query (userKey) | `useAccountRatedMoviesInfinite` |
| `account.ratedTv` | `useAccountRatedTv` | query (userKey) | `useAccountRatedTvInfinite` |
| `account.ratedTvEpisodes` | `useAccountRatedTvEpisodes` | query (userKey) | `useAccountRatedTvEpisodesInfinite` |
| `account.setWatchlist` | `useAccountSetWatchlist` | mutation |  |
| `account.watchlistMovies` | `useAccountWatchlistMovies` | query (userKey) | `useAccountWatchlistMoviesInfinite` |
| `account.watchlistTv` | `useAccountWatchlistTv` | query (userKey) | `useAccountWatchlistTvInfinite` |
| `auth.validate` | `useAuthValidate` | query (userKey) |  |
| `auth.createGuestSession` | `useAuthCreateGuestSession` | mutation |  |
| `auth.deleteSession` | `useAuthDeleteSession` | mutation |  |
| `auth.createSessionFromV4Token` | `useAuthCreateSessionFromV4Token` | mutation |  |
| `auth.createSession` | `useAuthCreateSession` | mutation |  |
| `auth.createRequestToken` | `useAuthCreateRequestToken` | mutation |  |
| `auth.validateWithLogin` | `useAuthValidateWithLogin` | mutation |  |
| `certifications.movie` | `useCertificationsMovie` | query |  |
| `certifications.tv` | `useCertificationsTv` | query |  |
| `changes.movies` | `useChangesMovies` | query | `useChangesMoviesInfinite` |
| `changes.people` | `useChangesPeople` | query | `useChangesPeopleInfinite` |
| `changes.tv` | `useChangesTv` | query | `useChangesTvInfinite` |
| `collections.details` | `useCollectionsDetails` | query |  |
| `collections.images` | `useCollectionsImages` | query |  |
| `collections.translations` | `useCollectionsTranslations` | query |  |
| `companies.details` | `useCompaniesDetails` | query |  |
| `companies.alternativeNames` | `useCompaniesAlternativeNames` | query |  |
| `companies.images` | `useCompaniesImages` | query |  |
| `configuration.details` | `useConfigurationDetails` | query |  |
| `configuration.countries` | `useConfigurationCountries` | query |  |
| `configuration.jobs` | `useConfigurationJobs` | query |  |
| `configuration.languages` | `useConfigurationLanguages` | query |  |
| `configuration.primaryTranslations` | `useConfigurationPrimaryTranslations` | query |  |
| `configuration.timezones` | `useConfigurationTimezones` | query |  |
| `credits.details` | `useCreditsDetails` | query |  |
| `discover.movie` | `useDiscoverMovie` | query | `useDiscoverMovieInfinite` |
| `discover.tv` | `useDiscoverTv` | query | `useDiscoverTvInfinite` |
| `find.byExternalId` | `useFindByExternalId` | query |  |
| `genres.movie` | `useGenresMovie` | query |  |
| `genres.tv` | `useGenresTv` | query |  |
| `guestSessions.ratedMovies` | `useGuestSessionsRatedMovies` | query (userKey) | `useGuestSessionsRatedMoviesInfinite` |
| `guestSessions.ratedTv` | `useGuestSessionsRatedTv` | query (userKey) | `useGuestSessionsRatedTvInfinite` |
| `guestSessions.ratedTvEpisodes` | `useGuestSessionsRatedTvEpisodes` | query (userKey) | `useGuestSessionsRatedTvEpisodesInfinite` |
| `keywords.details` | `useKeywordsDetails` | query |  |
| `keywords.movies` | `useKeywordsMovies` | query | `useKeywordsMoviesInfinite` |
| `lists.create` | `useListsCreate` | mutation |  |
| `lists.delete` | `useListsDelete` | mutation |  |
| `lists.details` | `useListsDetails` | query (userKey) | `useListsDetailsInfinite` |
| `lists.addMovie` | `useListsAddMovie` | mutation |  |
| `lists.clear` | `useListsClear` | mutation |  |
| `lists.itemStatus` | `useListsItemStatus` | query (userKey) |  |
| `lists.removeMovie` | `useListsRemoveMovie` | mutation |  |
| `movies.latest` | `useMoviesLatest` | query |  |
| `movies.nowPlaying` | `useMoviesNowPlaying` | query | `useMoviesNowPlayingInfinite` |
| `movies.popular` | `useMoviesPopular` | query | `useMoviesPopularInfinite` |
| `movies.topRated` | `useMoviesTopRated` | query | `useMoviesTopRatedInfinite` |
| `movies.upcoming` | `useMoviesUpcoming` | query | `useMoviesUpcomingInfinite` |
| `movies.details` | `useMoviesDetails` | query |  |
| `movies.accountStates` | `useMoviesAccountStates` | query (userKey) |  |
| `movies.alternativeTitles` | `useMoviesAlternativeTitles` | query |  |
| `movies.changes` | `useMoviesChanges` | query | `useMoviesChangesInfinite` |
| `movies.credits` | `useMoviesCredits` | query |  |
| `movies.externalIds` | `useMoviesExternalIds` | query |  |
| `movies.images` | `useMoviesImages` | query |  |
| `movies.keywords` | `useMoviesKeywords` | query |  |
| `movies.lists` | `useMoviesLists` | query | `useMoviesListsInfinite` |
| `movies.deleteRating` | `useMoviesDeleteRating` | mutation |  |
| `movies.rate` | `useMoviesRate` | mutation |  |
| `movies.recommendations` | `useMoviesRecommendations` | query | `useMoviesRecommendationsInfinite` |
| `movies.releaseDates` | `useMoviesReleaseDates` | query |  |
| `movies.reviews` | `useMoviesReviews` | query | `useMoviesReviewsInfinite` |
| `movies.similar` | `useMoviesSimilar` | query | `useMoviesSimilarInfinite` |
| `movies.translations` | `useMoviesTranslations` | query |  |
| `movies.videos` | `useMoviesVideos` | query |  |
| `movies.watchProviders` | `useMoviesWatchProviders` | query |  |
| `networks.details` | `useNetworksDetails` | query |  |
| `networks.alternativeNames` | `useNetworksAlternativeNames` | query |  |
| `networks.images` | `useNetworksImages` | query |  |
| `people.latest` | `usePeopleLatest` | query |  |
| `people.popular` | `usePeoplePopular` | query | `usePeoplePopularInfinite` |
| `people.details` | `usePeopleDetails` | query |  |
| `people.changes` | `usePeopleChanges` | query | `usePeopleChangesInfinite` |
| `people.combinedCredits` | `usePeopleCombinedCredits` | query |  |
| `people.externalIds` | `usePeopleExternalIds` | query |  |
| `people.images` | `usePeopleImages` | query |  |
| `people.movieCredits` | `usePeopleMovieCredits` | query |  |
| `people.taggedImages` | `usePeopleTaggedImages` | query | `usePeopleTaggedImagesInfinite` |
| `people.translations` | `usePeopleTranslations` | query |  |
| `people.tvCredits` | `usePeopleTvCredits` | query |  |
| `reviews.details` | `useReviewsDetails` | query |  |
| `search.collections` | `useSearchCollections` | query | `useSearchCollectionsInfinite` |
| `search.companies` | `useSearchCompanies` | query | `useSearchCompaniesInfinite` |
| `search.keywords` | `useSearchKeywords` | query | `useSearchKeywordsInfinite` |
| `search.movies` | `useSearchMovies` | query | `useSearchMoviesInfinite` |
| `search.multi` | `useSearchMulti` | query | `useSearchMultiInfinite` |
| `search.people` | `useSearchPeople` | query | `useSearchPeopleInfinite` |
| `search.tv` | `useSearchTv` | query | `useSearchTvInfinite` |
| `trending.all` | `useTrendingAll` | query |  |
| `trending.movies` | `useTrendingMovies` | query |  |
| `trending.people` | `useTrendingPeople` | query |  |
| `trending.tv` | `useTrendingTv` | query |  |
| `tv.airingToday` | `useTvAiringToday` | query | `useTvAiringTodayInfinite` |
| `tv.latest` | `useTvLatest` | query |  |
| `tv.onTheAir` | `useTvOnTheAir` | query | `useTvOnTheAirInfinite` |
| `tv.popular` | `useTvPopular` | query | `useTvPopularInfinite` |
| `tv.topRated` | `useTvTopRated` | query | `useTvTopRatedInfinite` |
| `tv.details` | `useTvDetails` | query |  |
| `tv.accountStates` | `useTvAccountStates` | query (userKey) |  |
| `tv.aggregateCredits` | `useTvAggregateCredits` | query |  |
| `tv.alternativeTitles` | `useTvAlternativeTitles` | query |  |
| `tv.changes` | `useTvChanges` | query | `useTvChangesInfinite` |
| `tv.contentRatings` | `useTvContentRatings` | query |  |
| `tv.credits` | `useTvCredits` | query |  |
| `tv.episodeGroups` | `useTvEpisodeGroups` | query |  |
| `tv.externalIds` | `useTvExternalIds` | query |  |
| `tv.images` | `useTvImages` | query |  |
| `tv.keywords` | `useTvKeywords` | query |  |
| `tv.lists` | `useTvLists` | query | `useTvListsInfinite` |
| `tv.deleteRating` | `useTvDeleteRating` | mutation |  |
| `tv.rate` | `useTvRate` | mutation |  |
| `tv.recommendations` | `useTvRecommendations` | query | `useTvRecommendationsInfinite` |
| `tv.reviews` | `useTvReviews` | query | `useTvReviewsInfinite` |
| `tv.screenedTheatrically` | `useTvScreenedTheatrically` | query |  |
| `tv.similar` | `useTvSimilar` | query | `useTvSimilarInfinite` |
| `tv.translations` | `useTvTranslations` | query |  |
| `tv.videos` | `useTvVideos` | query |  |
| `tv.watchProviders` | `useTvWatchProviders` | query |  |
| `tvSeasons.changes` | `useTvSeasonsChanges` | query | `useTvSeasonsChangesInfinite` |
| `tvSeasons.details` | `useTvSeasonsDetails` | query |  |
| `tvSeasons.accountStates` | `useTvSeasonsAccountStates` | query (userKey) |  |
| `tvSeasons.aggregateCredits` | `useTvSeasonsAggregateCredits` | query |  |
| `tvSeasons.credits` | `useTvSeasonsCredits` | query |  |
| `tvSeasons.externalIds` | `useTvSeasonsExternalIds` | query |  |
| `tvSeasons.images` | `useTvSeasonsImages` | query |  |
| `tvSeasons.translations` | `useTvSeasonsTranslations` | query |  |
| `tvSeasons.videos` | `useTvSeasonsVideos` | query |  |
| `tvSeasons.watchProviders` | `useTvSeasonsWatchProviders` | query |  |
| `tvEpisodes.changes` | `useTvEpisodesChanges` | query |  |
| `tvEpisodes.details` | `useTvEpisodesDetails` | query |  |
| `tvEpisodes.accountStates` | `useTvEpisodesAccountStates` | query (userKey) |  |
| `tvEpisodes.credits` | `useTvEpisodesCredits` | query |  |
| `tvEpisodes.externalIds` | `useTvEpisodesExternalIds` | query |  |
| `tvEpisodes.images` | `useTvEpisodesImages` | query |  |
| `tvEpisodes.deleteRating` | `useTvEpisodesDeleteRating` | mutation |  |
| `tvEpisodes.rate` | `useTvEpisodesRate` | mutation |  |
| `tvEpisodes.translations` | `useTvEpisodesTranslations` | query |  |
| `tvEpisodes.videos` | `useTvEpisodesVideos` | query |  |
| `tvEpisodeGroups.details` | `useTvEpisodeGroupsDetails` | query |  |
| `watchProviders.movie` | `useWatchProvidersMovie` | query |  |
| `watchProviders.regions` | `useWatchProvidersRegions` | query |  |
| `watchProviders.tv` | `useWatchProvidersTv` | query |  |
| `v4.auth.createRequestToken` | `useV4AuthCreateRequestToken` | mutation |  |
| `v4.auth.createAccessToken` | `useV4AuthCreateAccessToken` | mutation |  |
| `v4.auth.logout` | `useV4AuthLogout` | mutation |  |
| `v4.account.lists` | `useV4AccountLists` | query (userKey) | `useV4AccountListsInfinite` |
| `v4.account.favoriteMovies` | `useV4AccountFavoriteMovies` | query (userKey) | `useV4AccountFavoriteMoviesInfinite` |
| `v4.account.favoriteTv` | `useV4AccountFavoriteTv` | query (userKey) | `useV4AccountFavoriteTvInfinite` |
| `v4.account.ratedMovies` | `useV4AccountRatedMovies` | query (userKey) | `useV4AccountRatedMoviesInfinite` |
| `v4.account.ratedTv` | `useV4AccountRatedTv` | query (userKey) | `useV4AccountRatedTvInfinite` |
| `v4.account.movieRecommendations` | `useV4AccountMovieRecommendations` | query (userKey) | `useV4AccountMovieRecommendationsInfinite` |
| `v4.account.tvRecommendations` | `useV4AccountTvRecommendations` | query (userKey) | `useV4AccountTvRecommendationsInfinite` |
| `v4.account.movieWatchlist` | `useV4AccountMovieWatchlist` | query (userKey) | `useV4AccountMovieWatchlistInfinite` |
| `v4.account.tvWatchlist` | `useV4AccountTvWatchlist` | query (userKey) | `useV4AccountTvWatchlistInfinite` |
| `v4.lists.details` | `useV4ListsDetails` | query (userKey) | `useV4ListsDetailsInfinite` |
| `v4.lists.create` | `useV4ListsCreate` | mutation |  |
| `v4.lists.update` | `useV4ListsUpdate` | mutation |  |
| `v4.lists.delete` | `useV4ListsDelete` | mutation |  |
| `v4.lists.addItems` | `useV4ListsAddItems` | mutation |  |
| `v4.lists.updateItems` | `useV4ListsUpdateItems` | mutation |  |
| `v4.lists.removeItems` | `useV4ListsRemoveItems` | mutation |  |
| `v4.lists.clear` | `useV4ListsClear` | mutation |  |
| `v4.lists.itemStatus` | `useV4ListsItemStatus` | query (userKey) |  |
