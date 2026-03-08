import type { QueryParams } from '@fmh/types';

/**
 * Builds query string from params object, omitting undefined/null values.
 */
export function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });
  const qs = searchParams.toString();
  return qs ? `?${qs}` : '';
}

/**
 * Builds query string from standard QueryParams.
 */
export function buildPaginationQuery(params: Partial<QueryParams>): string {
  return buildQueryString({
    pageNumber: params.pageNumber,
    pageSize: params.pageSize,
    sortBy: params.sortBy,
    sortDirection: params.sortDirection,
    searchTerm: params.searchTerm,
  });
}

/**
 * Joins URL path segments safely.
 */
export function joinUrl(...segments: string[]): string {
  return segments
    .map((s, i) => {
      if (i === 0) return s.replace(/\/+$/, '');
      return s.replace(/^\/+/, '').replace(/\/+$/, '');
    })
    .filter(Boolean)
    .join('/');
}
