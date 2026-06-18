// Authentication service layer: handles all user-related operations

import type { AuthResponse, User } from "@/types";

/**
 * Register a new user with email and password
 */
export const registerUser = async (
  email: string,
  name: string,
  password: string
): Promise<AuthResponse> => {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, password }),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to register");
  }
  return json.data;
};

/**
 * Login user with email and password
 */
export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to login");
  }
  return json.data;
};

/**
 * Verify JWT token and get current user
 */
export const getCurrentUser = async (): Promise<User | null> => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  const res = await fetch("/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) return null;
  if (!res.ok) throw new Error("Failed to get current user");

  const json = await res.json();
  return json.data;
};

/**
 * Logout current user
 */
export const logoutUser = (): void => {
  localStorage.removeItem("token");
};

/**
 * Get JWT token from localStorage
 */
export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};
