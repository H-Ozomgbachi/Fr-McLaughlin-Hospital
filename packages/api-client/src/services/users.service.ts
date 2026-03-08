import type {
  CreateUserRequest,
  PaginatedData,
  QueryParams,
  UpdateUserRequest,
  User,
  UserSummary,
} from '@fmh/types';

import { httpClient } from '../http-client';

const USERS_BASE = '/users';

export const usersApi = {
  getAll: (params?: Partial<QueryParams>) =>
    httpClient.get<PaginatedData<UserSummary>>(USERS_BASE, { params: params as Record<string, unknown> }),

  getById: (id: string) =>
    httpClient.get<User>(`${USERS_BASE}/${id}`),

  create: (data: CreateUserRequest) =>
    httpClient.post<User>(USERS_BASE, data),

  update: (id: string, data: UpdateUserRequest) =>
    httpClient.put<User>(`${USERS_BASE}/${id}`, data),

  delete: (id: string) =>
    httpClient.delete(`${USERS_BASE}/${id}`),

  activate: (id: string) =>
    httpClient.patch(`${USERS_BASE}/${id}/activate`),

  deactivate: (id: string) =>
    httpClient.patch(`${USERS_BASE}/${id}/deactivate`),
};
