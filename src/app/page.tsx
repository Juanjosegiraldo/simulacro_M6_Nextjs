"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/services/products";
import { getFavorites } from "@/services/favorites";
import { useAuth } from "@/context/AuthContext";
import type { Product } from "@/types";

// Home page: displays the product catalog (visible without logging in).
export default function Home() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error("Failed to load products:", err);
        setError(t("error"));
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [t]);

  // When logged in, know which products are already favorited so the star
  // shows the correct state on the catalog.
  useEffect(() => {
    if (!user) {
      setFavoriteIds(new Set());
      return;
    }
    getFavorites()
      .then((favs) => setFavoriteIds(new Set(favs.map((p) => p._id))))
      .catch(() => setFavoriteIds(new Set()));
  }, [user]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl font-bold mb-2">{t("allProducts")}</h1>
          <p className="text-blue-100">{t("productCatalog")}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-600">{t("loading")}</p>
          </div>
        )}

        {!isLoading && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isFavorited={favoriteIds.has(product._id)}
              />
            ))}
          </div>
        )}

        {!isLoading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">{t("noProducts")}</p>
          </div>
        )}
      </div>
    </main>
  );
}
