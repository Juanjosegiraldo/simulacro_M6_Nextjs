"use client";

import { ReactNode, useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n/config";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

// Providers wrapper: wraps entire app with i18n, auth and cart context.
export default function Providers({ children }: { children: ReactNode }) {
  // Apply the user's stored language only after hydration. Server and client
  // both render "en" first; this switch happens on the client post-mount.
  useEffect(() => {
    const stored = localStorage.getItem("language");
    if (stored && stored !== i18n.language) {
      i18n.changeLanguage(stored);
    }
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </AuthProvider>
    </I18nextProvider>
  );
}
