"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

// Navbar component: main navigation with reactive user info, cart badge and
// language selector. Reads auth/cart state from context so it updates
// immediately after login, logout, or cart changes.
export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const { user, loading, logout } = useAuth();
  const { count } = useCart();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("language", lng);
  };

  const linkClass = (href: string) =>
    `hover:text-blue-600 transition-colors ${
      pathname === href ? "text-blue-600 font-semibold" : "text-gray-700"
    }`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-3">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          🛒 {t("ecommerce")}
        </Link>

        {/* Center Links */}
        <div className="flex gap-5 items-center">
          <Link href="/" className={linkClass("/")}>
            {t("home")}
          </Link>
          {user && (
            <>
              <Link href="/favorites" className={linkClass("/favorites")}>
                ★ {t("favorites")}
              </Link>
              <Link
                href="/cart"
                className={`relative ${linkClass("/cart")}`}
              >
                {t("cart")}
                {count > 0 && (
                  <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </Link>
              <Link href="/orders" className={linkClass("/orders")}>
                {t("orders")}
              </Link>
              <Link href="/admin/products" className={linkClass("/admin/products")}>
                {t("addProduct")}
              </Link>
            </>
          )}
        </div>

        {/* Right Section: User & Language */}
        <div className="flex gap-3 items-center">
          {/* Language Selector */}
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="pt">PT</option>
          </select>

          {/* User Info & Auth — reactive via context */}
          {loading ? null : user ? (
            <div className="flex gap-3 items-center">
              <span className="text-sm font-medium hidden sm:inline">
                👋 {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
              >
                {t("logout")}
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                href="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                {t("login")}
              </Link>
              <Link
                href="/register"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
              >
                {t("register")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
