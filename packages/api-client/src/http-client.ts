import { apiConfig, authConfig } from '@fmh/config';
import type { BaseResponse } from '@fmh/types';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  params?: Record<string, unknown>;
}

class ApiClientError extends Error {
  constructor(
    public statusCode: number,
    public errors: string[],
    message: string,
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

/**
 * Core HTTP client for communicating with the backend API.
 * Handles authentication tokens, error mapping, and response parsing.
 */
class HttpClient {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || apiConfig.baseUrl;
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(authConfig.tokenKey);
  }

  private buildUrl(path: string, params?: Record<string, unknown>): string {
    const url = new URL(`${this.baseUrl}${path}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          url.searchParams.set(key, String(value));
        }
      });
    }
    return url.toString();
  }

  private async request<T>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: RequestOptions,
  ): Promise<BaseResponse<T>> {
    const token = this.getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options?.headers,
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const config: RequestInit = {
      method,
      headers,
      signal: options?.signal,
    };

    if (body && method !== 'GET') {
      config.body = JSON.stringify(body);
    }

    const url = this.buildUrl(path, options?.params);

    const response = await fetch(url, config);
    const data: BaseResponse<T> = await response.json();

    if (!response.ok) {
      throw new ApiClientError(
        response.status,
        data.errors || [data.message],
        data.message || 'An error occurred',
      );
    }

    return data;
  }

  async get<T>(path: string, options?: RequestOptions): Promise<BaseResponse<T>> {
    return this.request<T>('GET', path, undefined, options);
  }

  async post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<BaseResponse<T>> {
    return this.request<T>('POST', path, body, options);
  }

  async put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<BaseResponse<T>> {
    return this.request<T>('PUT', path, body, options);
  }

  async patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<BaseResponse<T>> {
    return this.request<T>('PATCH', path, body, options);
  }

  async delete<T>(path: string, options?: RequestOptions): Promise<BaseResponse<T>> {
    return this.request<T>('DELETE', path, undefined, options);
  }
}

export const httpClient = new HttpClient();
export { HttpClient, ApiClientError };
