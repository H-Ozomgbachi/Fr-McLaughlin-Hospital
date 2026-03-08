// =====================================================
// Base API Response Types
// =====================================================

export interface BaseResponse<T = null> {
  success: boolean;
  message: string;
  data: T | null;
  errors: string[];
  timestamp: string;
}

export interface PaginatedResponse<T> extends BaseResponse<PaginatedData<T>> {}

export interface PaginatedData<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
}

// =====================================================
// Pagination & Query Params
// =====================================================

export interface PaginationParams {
  pageNumber: number;
  pageSize: number;
}

export interface SortParams {
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}

export interface SearchParams {
  searchTerm?: string;
}

export interface QueryParams extends PaginationParams, SortParams, SearchParams {}
