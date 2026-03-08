// =====================================================
// User Types
// =====================================================

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  isActive: boolean;
  emailConfirmed: boolean;
  roles: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roles?: string[];
}

export interface UpdateUserRequest {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  roles?: string[];
}

export interface UserSummary {
  id: string;
  fullName: string;
  email: string;
  isActive: boolean;
  roles: string[];
}
