export class TMDBError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class TMDBHttpError extends TMDBError {
  readonly status: number;
  readonly statusCode: number | undefined;

  constructor(
    status: number,
    message: string,
    statusCode?: number,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.status = status;
    this.statusCode = statusCode;
  }
}

export class TMDBAuthError extends TMDBHttpError {
  constructor(message: string, statusCode?: number, options?: ErrorOptions) {
    super(401, message, statusCode, options);
  }
}

export class TMDBNotFoundError extends TMDBHttpError {
  constructor(message: string, statusCode?: number, options?: ErrorOptions) {
    super(404, message, statusCode, options);
  }
}

export class TMDBRateLimitError extends TMDBHttpError {
  readonly retryAfterMs: number | undefined;

  constructor(
    message: string,
    statusCode?: number,
    retryAfterMs?: number,
    options?: ErrorOptions,
  ) {
    super(429, message, statusCode, options);
    this.retryAfterMs = retryAfterMs;
  }
}

export class TMDBNetworkError extends TMDBError {
  constructor(message = "Network request failed", options?: ErrorOptions) {
    super(message, options);
  }
}

export class TMDBTimeoutError extends TMDBError {
  readonly timeoutMs: number;

  constructor(timeoutMs: number, options?: ErrorOptions) {
    super(`Request timed out after ${timeoutMs}ms`, options);
    this.timeoutMs = timeoutMs;
  }
}

export class TMDBParseError extends TMDBError {
  constructor(message = "Failed to parse JSON response", options?: ErrorOptions) {
    super(message, options);
  }
}

export function parseRetryAfterMs(headerValue: string | null): number | undefined {
  if (!headerValue) return undefined;
  const trimmed = headerValue.trim();
  if (!trimmed) return undefined;

  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    const seconds = Number(trimmed);
    return Number.isFinite(seconds) && seconds >= 0
      ? Math.round(seconds * 1000)
      : undefined;
  }

  const dateMs = Date.parse(trimmed);
  if (!Number.isNaN(dateMs)) {
    const diff = dateMs - Date.now();
    return diff > 0 ? diff : 0;
  }

  return undefined;
}
