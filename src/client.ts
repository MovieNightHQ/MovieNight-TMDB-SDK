import {
  type ResolvedClientConfig,
  type Requester,
  createRequester,
} from "./core/request.js";
import type { RetryConfig } from "./core/retry.js";
import {
  type AccountNamespace,
  createAccountNamespace,
} from "./endpoints/v3/account.js";
import {
  type AuthNamespace,
  createAuthNamespace,
} from "./endpoints/v3/auth.js";
import {
  type CertificationsNamespace,
  createCertificationsNamespace,
} from "./endpoints/v3/certifications.js";
import {
  type ChangesNamespace,
  createChangesNamespace,
} from "./endpoints/v3/changes.js";
import {
  type CollectionsNamespace,
  createCollectionsNamespace,
} from "./endpoints/v3/collections.js";
import {
  type CompaniesNamespace,
  createCompaniesNamespace,
} from "./endpoints/v3/companies.js";
import {
  type ConfigurationNamespace,
  createConfigurationNamespace,
} from "./endpoints/v3/configuration.js";
import {
  type CreditsNamespace,
  createCreditsNamespace,
} from "./endpoints/v3/credits.js";
import {
  type DiscoverNamespace,
  createDiscoverNamespace,
} from "./endpoints/v3/discover.js";
import {
  type FindNamespace,
  createFindNamespace,
} from "./endpoints/v3/find.js";
import {
  type GenresNamespace,
  createGenresNamespace,
} from "./endpoints/v3/genres.js";
import {
  type GuestSessionsNamespace,
  createGuestSessionsNamespace,
} from "./endpoints/v3/guestSessions.js";
import {
  type KeywordsNamespace,
  createKeywordsNamespace,
} from "./endpoints/v3/keywords.js";
import {
  type ListsNamespace,
  createListsNamespace,
} from "./endpoints/v3/lists.js";
import {
  type MoviesNamespace,
  createMoviesNamespace,
} from "./endpoints/v3/movies.js";
import {
  type NetworksNamespace,
  createNetworksNamespace,
} from "./endpoints/v3/networks.js";
import {
  type PeopleNamespace,
  createPeopleNamespace,
} from "./endpoints/v3/people.js";
import {
  type ReviewsNamespace,
  createReviewsNamespace,
} from "./endpoints/v3/reviews.js";
import {
  type SearchNamespace,
  createSearchNamespace,
} from "./endpoints/v3/search.js";
import {
  type TrendingNamespace,
  createTrendingNamespace,
} from "./endpoints/v3/trending.js";
import {
  type TvNamespace,
  createTvNamespace,
} from "./endpoints/v3/tv.js";
import {
  type TvEpisodeGroupsNamespace,
  createTvEpisodeGroupsNamespace,
} from "./endpoints/v3/tvEpisodeGroups.js";
import {
  type TvEpisodesNamespace,
  createTvEpisodesNamespace,
} from "./endpoints/v3/tvEpisodes.js";
import {
  type TvSeasonsNamespace,
  createTvSeasonsNamespace,
} from "./endpoints/v3/tvSeasons.js";
import {
  type WatchProvidersNamespace,
  createWatchProvidersNamespace,
} from "./endpoints/v3/watchProviders.js";
import {
  type V4AccountNamespace,
  createV4AccountNamespace,
} from "./endpoints/v4/account.js";
import {
  type V4AuthNamespace,
  createV4AuthNamespace,
} from "./endpoints/v4/auth.js";
import {
  type V4ListsNamespace,
  createV4ListsNamespace,
} from "./endpoints/v4/lists.js";

const DEFAULT_BASE_URL = "https://api.themoviedb.org";
const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_RETRY_ATTEMPTS = 2;
const DEFAULT_RETRY_BASE_DELAY_MS = 500;

export interface TMDBConfig {
  accessToken?: string;
  baseUrl?: string;
  language?: string;
  region?: string;
  timeoutMs?: number;
  retry?: RetryConfig;
  fetch?: typeof fetch;
  headers?: Record<string, string> | (() => Promise<Record<string, string>>);
}

export interface TMDBClientConfig {
  readonly language?: string;
  readonly region?: string;
}

export interface TMDBClient {
  readonly config: TMDBClientConfig;
  readonly request: Requester;
  readonly account: AccountNamespace;
  readonly auth: AuthNamespace;
  readonly certifications: CertificationsNamespace;
  readonly changes: ChangesNamespace;
  readonly collections: CollectionsNamespace;
  readonly companies: CompaniesNamespace;
  readonly configuration: ConfigurationNamespace;
  readonly credits: CreditsNamespace;
  readonly discover: DiscoverNamespace;
  readonly find: FindNamespace;
  readonly genres: GenresNamespace;
  readonly guestSessions: GuestSessionsNamespace;
  readonly keywords: KeywordsNamespace;
  readonly lists: ListsNamespace;
  readonly movies: MoviesNamespace;
  readonly networks: NetworksNamespace;
  readonly people: PeopleNamespace;
  readonly reviews: ReviewsNamespace;
  readonly search: SearchNamespace;
  readonly trending: TrendingNamespace;
  readonly tv: TvNamespace;
  readonly tvSeasons: TvSeasonsNamespace;
  readonly tvEpisodes: TvEpisodesNamespace;
  readonly tvEpisodeGroups: TvEpisodeGroupsNamespace;
  readonly watchProviders: WatchProvidersNamespace;
  readonly v4: {
    readonly auth: V4AuthNamespace;
    readonly account: V4AccountNamespace;
    readonly lists: V4ListsNamespace;
  };
}

export function createTMDB(config: TMDBConfig): TMDBClient {
  if (!config.accessToken && !config.baseUrl) {
    throw new Error(
      "createTMDB requires either `accessToken` (direct mode) or `baseUrl` (proxy mode).",
    );
  }

  const fetchImpl = config.fetch ?? globalThis.fetch;
  if (typeof fetchImpl !== "function") {
    throw new Error(
      "No `fetch` implementation found. Provide `fetch` in createTMDB config.",
    );
  }

  const rawBaseUrl = config.baseUrl ?? DEFAULT_BASE_URL;
  const baseUrl = rawBaseUrl.replace(/\/+$/, "");

  const resolved: ResolvedClientConfig = {
    accessToken: config.accessToken,
    baseUrl,
    language: config.language,
    region: config.region,
    timeoutMs: config.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    retry: {
      attempts: config.retry?.attempts ?? DEFAULT_RETRY_ATTEMPTS,
      baseDelayMs: config.retry?.baseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS,
    },
    fetch: fetchImpl,
    headers: config.headers,
  };

  const request = createRequester(resolved);

  const publicConfig: TMDBClientConfig = {
    ...(config.language !== undefined ? { language: config.language } : {}),
    ...(config.region !== undefined ? { region: config.region } : {}),
  };

  return {
    config: publicConfig,
    request,
    account: createAccountNamespace(request),
    auth: createAuthNamespace(request),
    certifications: createCertificationsNamespace(request),
    changes: createChangesNamespace(request),
    collections: createCollectionsNamespace(request),
    companies: createCompaniesNamespace(request),
    configuration: createConfigurationNamespace(request),
    credits: createCreditsNamespace(request),
    discover: createDiscoverNamespace(request),
    find: createFindNamespace(request),
    genres: createGenresNamespace(request),
    guestSessions: createGuestSessionsNamespace(request),
    keywords: createKeywordsNamespace(request),
    lists: createListsNamespace(request),
    movies: createMoviesNamespace(request),
    networks: createNetworksNamespace(request),
    people: createPeopleNamespace(request),
    reviews: createReviewsNamespace(request),
    search: createSearchNamespace(request),
    trending: createTrendingNamespace(request),
    tv: createTvNamespace(request),
    tvSeasons: createTvSeasonsNamespace(request),
    tvEpisodes: createTvEpisodesNamespace(request),
    tvEpisodeGroups: createTvEpisodeGroupsNamespace(request),
    watchProviders: createWatchProvidersNamespace(request),
    v4: {
      auth: createV4AuthNamespace(request),
      account: createV4AccountNamespace(request),
      lists: createV4ListsNamespace(request),
    },
  };
}
