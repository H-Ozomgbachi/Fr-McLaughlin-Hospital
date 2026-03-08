import type { BaseResponse, PaginatedData } from '@fmh/types';

/**
 * Creates a mock successful BaseResponse.
 */
export function mockSuccessResponse<T>(data: T, message = 'Success'): BaseResponse<T> {
  return {
    success: true,
    message,
    data,
    errors: [],
    timestamp: new Date().toISOString(),
  };
}

/**
 * Creates a mock error BaseResponse.
 */
export function mockErrorResponse(
  message = 'An error occurred',
  errors: string[] = [],
): BaseResponse<null> {
  return {
    success: false,
    message,
    data: null,
    errors,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Creates a mock paginated response.
 */
export function mockPaginatedResponse<T>(
  items: T[],
  totalCount?: number,
  pageNumber = 1,
  pageSize = 10,
): BaseResponse<PaginatedData<T>> {
  const total = totalCount ?? items.length;
  const totalPages = Math.ceil(total / pageSize);

  return mockSuccessResponse({
    items,
    pageNumber,
    pageSize,
    totalCount: total,
    totalPages,
    hasPreviousPage: pageNumber > 1,
    hasNextPage: pageNumber < totalPages,
  });
}
