"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { getCart } from "@/services/cart";
import { useAuth } from "./AuthContext";

// Keeps a reactive count of items in the cart so the Navbar badge updates
// after adding, removing or checking out — without a full page reload.
type CartContextValue = {
  count: number;
  refreshCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [count, setCount] = useState(0);

  const refreshCart = useCallback(async () => {
    try {
      const cart = await getCart();
      const total =
        cart?.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
      setCount(total);
    } catch {
      setCount(0);
    }
  }, []);

  // Reload the cart whenever the logged-in user changes.
  useEffect(() => {
    if (user) {
      refreshCart();
    } else {
      setCount(0);
    }
  }, [user, refreshCart]);

  return (
    <CartContext.Provider value={{ count, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
