// Favorites service layer: handles user's favorite products

import type { Product } from "@/types";
import { getToken } from "./auth";

/**
 * Get all favorite products for current user
 */
export const getFavorites = async (): Promise<Product[]> => {
  const token = getToken();
  if (!token) return [];

  const res = await fetch("/api/favorites", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch favorites");

  const json = await res.json();
  return json.data || [];
};

/**
 * Toggle favorite status of a product
 */
export const toggleFavorite = async (productId: string): Promise<boolean> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`/api/favorites/${productId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to toggle favorite");
  }
  return json.data.isFavorite;
};

/**
 * Check if product is favorited by current user
 */
export const isFavorited = async (productId: string): Promise<boolean> => {
  const token = getToken();
  if (!token) return false;

  const res = await fetch(`/api/favorites/check/${productId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) return false;

  const json = await res.json();
  return json.data.isFavorite;
};
