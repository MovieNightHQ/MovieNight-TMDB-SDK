import type { V3Response } from "./overrides.js";

export interface MovieAppendMap {
  account_states: V3Response<"movie-account-states">;
  alternative_titles: V3Response<"movie-alternative-titles">;
  changes: V3Response<"movie-changes">;
  credits: V3Response<"movie-credits">;
  external_ids: V3Response<"movie-external-ids">;
  images: V3Response<"movie-images">;
  keywords: V3Response<"movie-keywords">;
  lists: V3Response<"movie-lists">;
  recommendations: V3Response<"movie-recommendations">;
  release_dates: V3Response<"movie-release-dates">;
  reviews: V3Response<"movie-reviews">;
  similar: V3Response<"movie-similar">;
  translations: V3Response<"movie-translations">;
  videos: V3Response<"movie-videos">;
  "watch/providers": V3Response<"movie-watch-providers">;
}

export type MovieAppendKey = keyof MovieAppendMap;

export interface TvAppendMap {
  account_states: V3Response<"tv-series-account-states">;
  aggregate_credits: V3Response<"tv-series-aggregate-credits">;
  alternative_titles: V3Response<"tv-series-alternative-titles">;
  changes: V3Response<"tv-series-changes">;
  content_ratings: V3Response<"tv-series-content-ratings">;
  credits: V3Response<"tv-series-credits">;
  episode_groups: V3Response<"tv-series-episode-groups">;
  external_ids: V3Response<"tv-series-external-ids">;
  images: V3Response<"tv-series-images">;
  keywords: V3Response<"tv-series-keywords">;
  lists: V3Response<"lists-copy">;
  recommendations: V3Response<"tv-series-recommendations">;
  reviews: V3Response<"tv-series-reviews">;
  screened_theatrically: V3Response<"tv-series-screened-theatrically">;
  similar: V3Response<"tv-series-similar">;
  translations: V3Response<"tv-series-translations">;
  videos: V3Response<"tv-series-videos">;
  "watch/providers": V3Response<"tv-series-watch-providers">;
}

export type TvAppendKey = keyof TvAppendMap;

export interface TvSeasonAppendMap {
  account_states: V3Response<"tv-season-account-states">;
  aggregate_credits: V3Response<"tv-season-aggregate-credits">;
  credits: V3Response<"tv-season-credits">;
  external_ids: V3Response<"tv-season-external-ids">;
  images: V3Response<"tv-season-images">;
  translations: V3Response<"tv-season-translations">;
  videos: V3Response<"tv-season-videos">;
  "watch/providers": V3Response<"tv-season-watch-providers">;
}

export type TvSeasonAppendKey = keyof TvSeasonAppendMap;

export interface TvEpisodeAppendMap {
  account_states: V3Response<"tv-episode-account-states">;
  credits: V3Response<"tv-episode-credits">;
  external_ids: V3Response<"tv-episode-external-ids">;
  images: V3Response<"tv-episode-images">;
  translations: V3Response<"tv-episode-translations">;
  videos: V3Response<"tv-episode-videos">;
}

export type TvEpisodeAppendKey = keyof TvEpisodeAppendMap;

export interface PersonAppendMap {
  changes: V3Response<"person-changes">;
  combined_credits: V3Response<"person-combined-credits">;
  external_ids: V3Response<"person-external-ids">;
  images: V3Response<"person-images">;
  movie_credits: V3Response<"person-movie-credits">;
  tagged_images: V3Response<"person-tagged-images">;
  translations: V3Response<"translations">;
  tv_credits: V3Response<"person-tv-credits">;
}

export type PersonAppendKey = keyof PersonAppendMap;

export type AppendResult<
  Base,
  Map,
  Keys extends readonly (keyof Map)[],
> = Keys["length"] extends 0
  ? Base
  : Base & {
      [P in Keys[number]]: Map[P];
    };
