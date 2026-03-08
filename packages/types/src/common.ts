// =====================================================
// Common/Shared Types
// =====================================================

export type Nullable<T> = T | null;

export interface SelectOption {
  label: string;
  value: string;
}

export interface KeyValuePair {
  key: string;
  value: string;
}

export type Status = 'active' | 'inactive' | 'pending' | 'archived';

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface FileInfo {
  id: string;
  fileName: string;
  fileSize: number;
  contentType: string;
  url: string;
}
