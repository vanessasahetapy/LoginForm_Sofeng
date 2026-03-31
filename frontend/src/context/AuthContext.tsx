// ============================================================
// src/context/AuthContext.tsx
// Global state untuk autentikasi — pakai React Context
// ============================================================

import React, { createContext, useContext, useState, useCallback } from "react";
import type { User, AuthState, LoginCredentials, ApiResponse, LoginResponse } from "../types/auth";

// ---- Shape context ----
interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<ApiResponse<LoginResponse>>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// ============================================================
// SIMULASI API (ganti dengan fetch ke Laravel di produksi)
// ============================================================
const FAKE_USERS: Record<string, { password: string; user: User }> = {
  "admin@email.com": {
    password: "password123",
    user: {
      id: 1,
      name: "Admin Utama",
      email: "admin@email.com",
      role: "admin",
      createdAt: "2024-01-01",
    },
  },
  "budi@email.com": {
    password: "rahasia456",
    user: {
      id: 2,
      name: "Budi Santoso",
      email: "budi@email.com",
      role: "manager",
      createdAt: "2024-03-15",
    },
  },
};

async function apiLogin(credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> {
  // Simulasi network delay
  await new Promise((r) => setTimeout(r, 900));

  const record = FAKE_USERS[credentials.email.toLowerCase()];
  if (!record || record.password !== credentials.password) {
    return {
      success: false,
      errors: { general: "Email atau password salah." },
    };
  }

  return {
    success: true,
    data: {
      user: record.user,
      token: "fake-jwt-token-" + Date.now(),
      expiresAt: new Date(Date.now() + 86400000).toISOString(),
    },
  };
}

// ============================================================
// PROVIDER
// ============================================================
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  const login = useCallback(async (credentials: LoginCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    const result = await apiLogin(credentials);

    if (result.success && result.data) {
      // Simpan token (di produksi gunakan httpOnly cookie)
      localStorage.setItem("auth_token", result.data.token);
      setState({
        user: result.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      setState((prev) => ({ ...prev, isLoading: false }));
    }

    return result;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("auth_token");
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ============================================================
// CUSTOM HOOK
// ============================================================
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return ctx;
}
