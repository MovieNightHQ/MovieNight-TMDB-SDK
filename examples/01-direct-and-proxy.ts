import {
  TMDBAuthError,
  TMDBError,
  TMDBNotFoundError,
  TMDBRateLimitError,
  TMDBTimeoutError,
  createTMDB,
} from "@movienighthq/tmdb";

// Direct mode (server only — never expose your Read Access Token in client code)
export const serverTmdb = createTMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
  language: "en-US",
  region: "US",
  timeoutMs: 10_000,
  retry: { attempts: 2, baseDelayMs: 500 },
});

// Proxy mode (safe for browsers, React Native, Electron, and Tauri)
export const clientTmdb = createTMDB({
  baseUrl: "https://example.com/api/tmdb",
  language: "en-US",
  region: "US",
});

export async function fetchMovieSafely(movieId: number) {
  const controller = new AbortController();

  try {
    return await serverTmdb.movies.details(
      movieId,
      { append_to_response: ["credits", "videos"] },
      { signal: controller.signal, timeoutMs: 5_000 },
    );
  } catch (error) {
    if (error instanceof TMDBNotFoundError) {
      return null;
    }
    if (error instanceof TMDBAuthError) {
      throw new Error("Invalid TMDB Read Access Token");
    }
    if (error instanceof TMDBRateLimitError) {
      throw new Error(`Rate limited. Retry after ${error.retryAfterMs ?? 0}ms`);
    }
    if (error instanceof TMDBTimeoutError) {
      throw new Error(`Request timed out after ${error.timeoutMs}ms`);
    }
    if (error instanceof TMDBError) {
      throw new Error(`TMDB error: ${error.message}`);
    }
    throw error;
  }
}
