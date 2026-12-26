import {
  TMDBAuthError,
  TMDBHttpError,
  TMDBNetworkError,
  TMDBNotFoundError,
  TMDBParseError,
  TMDBRateLimitError,
  TMDBTimeoutError,
  parseRetryAfterMs,
} from "./errors.js";
import {
  type AccessLevel,
  type RetryConfig,
  canRetryOperation,
  computeRetryDelayMs,
  isRetryableError,
  sleepWithAbort,
} from "./retry.js";

export type QueryValue =
  | string
  | number
  | boolean
  | readonly (string | number)[]
  | undefined;

export interface RequestOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  retry?: false | RetryConfig;
  accessToken?: string;
  headers?: Record<string, string>;
  next?: unknown;
  cache?: RequestCache;
}

export interface RequestSpec {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  access: AccessLevel;
  query?: Record<string, QueryValue>;
  body?: unknown;
  supportsLanguage?: boolean;
  supportsRegion?: boolean;
  options?: RequestOptions;
}

export interface ResolvedClientConfig {
  readonly accessToken: string | undefined;
  readonly baseUrl: string;
  readonly language: string | undefined;
  readonly region: string | undefined;
  readonly timeoutMs: number;
  readonly retry: { readonly attempts: number; readonly baseDelayMs: number };
  readonly fetch: typeof fetch;
  readonly headers:
    | Record<string, string>
    | (() => Promise<Record<string, string>>)
    | undefined;
}

function serializeQuery(query: Record<string, QueryValue>): string {
  const parts: string[] = [];
  for (const key of Object.keys(query)) {
    const value = query[key];
    if (value === undefined) continue;
    const serialized = Array.isArray(value) ? value.join(",") : String(value);
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(serialized)}`);
  }
  return parts.length > 0 ? `?${parts.join("&")}` : "";
}

interface TMDBErrorPayload {
  status_code?: number;
  status_message?: string;
}

function parseErrorPayload(text: string): TMDBErrorPayload | undefined {
  if (!text) return undefined;
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed === "object" && parsed !== null) {
      return parsed as TMDBErrorPayload;
    }
  } catch {
    // Non-JSON error body (e.g., proxy or CDN HTML)
  }
  return undefined;
}

export type Requester = <T>(spec: RequestSpec) => Promise<T>;

export function createRequester(config: ResolvedClientConfig): Requester {
  return async function request<T>(spec: RequestSpec): Promise<T> {
    const options = spec.options;
    const callerSignal = options?.signal;

    if (callerSignal?.aborted) {
      throw callerSignal.reason;
    }

    const query: Record<string, QueryValue> = { ...spec.query };
    if (
      spec.supportsLanguage &&
      query.language === undefined &&
      config.language !== undefined
    ) {
      query.language = config.language;
    }
    if (
      spec.supportsRegion &&
      query.region === undefined &&
      config.region !== undefined
    ) {
      query.region = config.region;
    }

    const url = `${config.baseUrl}${spec.path}${serializeQuery(query)}`;
    const timeoutMs = options?.timeoutMs ?? config.timeoutMs;

    const retryAllowed =
      canRetryOperation(spec.method, spec.access) && options?.retry !== false;
    const maxRetries = retryAllowed
      ? (options?.retry && typeof options.retry === "object"
          ? options.retry.attempts
          : undefined) ?? config.retry.attempts
      : 0;
    const baseDelayMs =
      (options?.retry && typeof options.retry === "object"
        ? options.retry.baseDelayMs
        : undefined) ?? config.retry.baseDelayMs;

    const configHeaders =
      typeof config.headers === "function"
        ? await config.headers()
        : config.headers;

    const headers: Record<string, string> = {
      Accept: "application/json",
      ...configHeaders,
    };

    if (spec.body !== undefined) {
      headers["Content-Type"] = "application/json;charset=utf-8";
    }

    if (config.accessToken !== undefined) {
      const token = options?.accessToken ?? config.accessToken;
      headers["Authorization"] = `Bearer ${token}`;
    } else if (options?.accessToken !== undefined) {
      headers["x-tmdb-user-token"] = options.accessToken;
    }

    if (options?.headers) {
      Object.assign(headers, options.headers);
    }

    const serializedBody =
      spec.body !== undefined ? JSON.stringify(spec.body) : undefined;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      if (callerSignal?.aborted) {
        throw callerSignal.reason;
      }

      const controller = new AbortController();
      let timedOut = false;
      let callerAborted = false;

      const onCallerAbort = () => {
        callerAborted = true;
        controller.abort(callerSignal?.reason);
      };

      if (callerSignal) {
        callerSignal.addEventListener("abort", onCallerAbort, { once: true });
      }

      const timer =
        timeoutMs > 0
          ? setTimeout(() => {
              timedOut = true;
              controller.abort();
            }, timeoutMs)
          : undefined;

      try {
        const init: RequestInit & { next?: unknown } = {
          method: spec.method,
          headers,
          signal: controller.signal,
        };
        if (serializedBody !== undefined) {
          init.body = serializedBody;
        }
        if (options?.cache !== undefined) {
          init.cache = options.cache;
        }
        if (options?.next !== undefined) {
          init.next = options.next;
        }

        let response: Response;
        try {
          response = await config.fetch(url, init);
        } catch (err) {
          if (callerAborted || callerSignal?.aborted) {
            throw callerSignal?.reason ?? err;
          }
          if (timedOut) {
            throw new TMDBTimeoutError(timeoutMs, { cause: err });
          }
          throw new TMDBNetworkError("Network request failed", { cause: err });
        }

        if (response.status === 204) {
          return undefined as T;
        }

        const text = await response.text();

        if (!response.ok) {
          const payload = parseErrorPayload(text);
          const statusCode = payload?.status_code;
          const message =
            payload?.status_message ??
            `TMDB request failed with status ${response.status}`;

          if (response.status === 401) {
            throw new TMDBAuthError(message, statusCode);
          }
          if (response.status === 404) {
            throw new TMDBNotFoundError(message, statusCode);
          }
          if (response.status === 429) {
            const retryAfterMs = parseRetryAfterMs(
              response.headers.get("retry-after"),
            );
            throw new TMDBRateLimitError(message, statusCode, retryAfterMs);
          }
          throw new TMDBHttpError(response.status, message, statusCode);
        }

        if (!text) {
          return undefined as T;
        }

        try {
          return JSON.parse(text) as T;
        } catch (err) {
          throw new TMDBParseError("Failed to parse JSON response", {
            cause: err,
          });
        }
      } catch (err) {
        if (callerAborted || callerSignal?.aborted) {
          throw callerSignal?.reason ?? err;
        }

        const canRetry =
          attempt < maxRetries && retryAllowed && isRetryableError(err);
        if (!canRetry) {
          throw err;
        }

        const delayMs = computeRetryDelayMs(err, attempt, baseDelayMs);
        await sleepWithAbort(delayMs, callerSignal);
      } finally {
        if (timer !== undefined) {
          clearTimeout(timer);
        }
        if (callerSignal) {
          callerSignal.removeEventListener("abort", onCallerAbort);
        }
      }
    }

    throw new TMDBErrorUnreachable();
  };
}

class TMDBErrorUnreachable extends Error {
  constructor() {
    super("Unreachable retry loop exit");
  }
}
