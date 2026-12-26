const TMDB_MAX_PAGE = 500;

export interface PaginatedResponse<T> {
  page?: number;
  total_pages?: number;
  results?: T[];
}

export interface PaginateOptions {
  maxPages?: number;
  startPage?: number;
}

export async function* paginate<T>(
  fetchPage: (page: number) => Promise<PaginatedResponse<T>>,
  options?: PaginateOptions,
): AsyncGenerator<T, void, undefined> {
  const startPage = options?.startPage ?? 1;
  const maxPages = options?.maxPages ?? Number.POSITIVE_INFINITY;

  if (maxPages <= 0) {
    return;
  }

  let fetchedPages = 0;
  let page = startPage;

  while (fetchedPages < maxPages && page <= TMDB_MAX_PAGE) {
    const response = await fetchPage(page);
    const items = response.results ?? [];

    for (const item of items) {
      yield item;
    }

    fetchedPages++;

    const totalPages = response.total_pages ?? 1;
    if (page >= totalPages || items.length === 0) {
      break;
    }

    page++;
  }
}
