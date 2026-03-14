/**
 * User Types
 */

export type UserRole = 'teacher' | 'student';

export interface User {
  id: number;
  email: string;
  username: string;
  fullName: string | null;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserDto {
  email: string;
  username: string;
  password: string;
  fullName?: string;
  role?: UserRole;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  type: 'bearer';
  token: string;
  user: User;
}
