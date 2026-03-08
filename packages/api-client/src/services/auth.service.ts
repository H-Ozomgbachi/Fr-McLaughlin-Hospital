import type {
  AuthTokens,
  AuthUser,
  ChangePasswordRequest,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
} from '@fmh/types';

import { httpClient } from '../http-client';

const AUTH_BASE = '/auth';

export const authApi = {
  login: (data: LoginRequest) =>
    httpClient.post<AuthTokens>(`${AUTH_BASE}/login`, data),

  register: (data: RegisterRequest) =>
    httpClient.post<AuthTokens>(`${AUTH_BASE}/register`, data),

  refreshToken: (refreshToken: string) =>
    httpClient.post<AuthTokens>(`${AUTH_BASE}/refresh`, { refreshToken }),

  me: () =>
    httpClient.get<AuthUser>(`${AUTH_BASE}/me`),

  forgotPassword: (data: ForgotPasswordRequest) =>
    httpClient.post(`${AUTH_BASE}/forgot-password`, data),

  resetPassword: (data: ResetPasswordRequest) =>
    httpClient.post(`${AUTH_BASE}/reset-password`, data),

  changePassword: (data: ChangePasswordRequest) =>
    httpClient.post(`${AUTH_BASE}/change-password`, data),

  logout: () =>
    httpClient.post(`${AUTH_BASE}/logout`),
};
