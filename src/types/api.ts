export interface ApiErrorData {
  message?: string;
  status?: number;
  error?: string;
  path?: string;
  timestamp?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}
