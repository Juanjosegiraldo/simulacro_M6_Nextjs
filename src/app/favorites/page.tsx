"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import ProductCard from "@/components/ProductCard";
import { getFavorites } from "@/services/favorites";
import { getCurrentUser } from "@/services/auth";
import type { Product } from "@/types";

// Favorites page: displays user's favorite products (requires authentication)
export default function FavoritesPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        setIsLoading(true);
        const userData = await getCurrentUser();

        if (!userData) {
          router.push("/login");
          return;
        }

        const favProducts = await getFavorites();
        setProducts(favProducts);
      } catch (err) {
        console.error("Failed to load favorites:", err);
        setError(t("error"));
      } finally {
        setIsLoading(false);
      }
    };

    loadFavorites();
  }, [router, t]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t("loading")}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{t("favoriteProducts")}</h1>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* No Favorites */}
        {products.length === 0 && (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-600 text-lg">{t("noFavorites")}</p>
          </div>
        )}

        {/* Favorites Grid */}
        {products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isFavorited
                onFavoriteChange={(productId, fav) => {
                  // Remove the card from this view when un-favorited.
                  if (!fav) {
                    setProducts((prev) =>
                      prev.filter((p) => p._id !== productId)
                    );
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
