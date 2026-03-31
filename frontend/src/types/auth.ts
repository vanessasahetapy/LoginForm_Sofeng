// ============================================================
// src/types/auth.ts
// Semua tipe data untuk sistem autentikasi
// ============================================================

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role: "admin" | "user" | "manager";
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ValidationErrors {
  email?: string;
  password?: string;
  general?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ValidationErrors;
}

export interface LoginResponse {
  user: User;
  token: string;
  expiresAt: string;
}
