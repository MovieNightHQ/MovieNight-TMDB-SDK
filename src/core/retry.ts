import {
  TMDBHttpError,
  TMDBNetworkError,
  TMDBRateLimitError,
  TMDBTimeoutError,
} from "./errors.js";

export type AccessLevel = "public" | "user" | "write";

export interface RetryConfig {
  /** Number of retries after the initial attempt. Default: 2. */
  attempts?: number;
  /** Base delay in milliseconds for exponential backoff. Default: 500. */
  baseDelayMs?: number;
}

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

export function canRetryOperation(method: string, access: AccessLevel): boolean {
  return method.toUpperCase() === "GET" && access !== "write";
}

export function isRetryableError(error: unknown): boolean {
  if (error instanceof TMDBNetworkError || error instanceof TMDBTimeoutError) {
    return true;
  }
  if (error instanceof TMDBHttpError) {
    return RETRYABLE_STATUSES.has(error.status);
  }
  return false;
}

export function computeRetryDelayMs(
  error: unknown,
  attempt: number,
  baseDelayMs: number,
): number {
  if (error instanceof TMDBRateLimitError && error.retryAfterMs !== undefined) {
    return error.retryAfterMs;
  }
  const exponential = baseDelayMs * 2 ** attempt;
  const jitter = 0.5 + Math.random() * 0.5;
  return Math.round(exponential * jitter);
}

export function sleepWithAbort(
  ms: number,
  signal?: AbortSignal,
): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(signal.reason);
  }
  if (ms <= 0) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
