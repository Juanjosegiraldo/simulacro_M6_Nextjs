// Cart service layer: handles shopping cart operations

import type { Cart, CartItem } from "@/types";
import { getToken } from "./auth";

/**
 * Get current user's cart
 */
export const getCart = async (): Promise<Cart | null> => {
  const token = getToken();
  if (!token) return null;

  const res = await fetch("/api/cart", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch cart");

  const json = await res.json();
  return json.data;
};

/**
 * Add item to cart
 */
export const addToCart = async (
  productId: string,
  quantity: number,
  price: number
): Promise<Cart> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch("/api/cart/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ productId, quantity, price }),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to add item to cart");
  }
  return json.data;
};

/**
 * Remove item from cart
 */
export const removeFromCart = async (productId: string): Promise<Cart> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`/api/cart/remove/${productId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to remove item from cart");
  }
  return json.data;
};

/**
 * Clear entire cart
 */
export const clearCart = async (): Promise<void> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch("/api/cart/clear", {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Failed to clear cart");
  }
};

/**
 * Checkout: complete purchase from cart
 */
export const checkout = async (): Promise<string> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to complete checkout");
  }
  return json.data.saleId;
};
