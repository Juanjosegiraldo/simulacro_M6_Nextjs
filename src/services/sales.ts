// Sales service layer: handles the user's purchase history.

import type { Sale } from "@/types";
import { getToken } from "./auth";

/**
 * Get the purchase history (sales) for the current user.
 */
export const getMySales = async (): Promise<Sale[]> => {
  const token = getToken();
  if (!token) return [];

  const res = await fetch("/api/sales", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch sales");

  const json = await res.json();
  return json.data || [];
};
