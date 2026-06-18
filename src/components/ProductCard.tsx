"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toggleFavorite } from "@/services/favorites";
import { getToken } from "@/services/auth";
import type { Product } from "@/types";

// ProductCard component: reusable product display (props) with a favorite
// star overlay that toggles on/off. Visible without logging in; the star
// redirects to login when the user isn't authenticated.
interface ProductCardProps {
  product: Product;
  isFavorited?: boolean;
  onFavoriteChange?: (productId: string, isFavorited: boolean) => void;
}

export default function ProductCard({
  product,
  isFavorited = false,
  onFavoriteChange,
}: ProductCardProps) {
  const router = useRouter();
  const [favorited, setFavorited] = useState(isFavorited);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // If the user isn't logged in, send them to login instead of failing.
    if (!getToken()) {
      router.push("/login");
      return;
    }

    setIsLoading(true);
    try {
      const newState = await toggleFavorite(product._id);
      setFavorited(newState);
      onFavoriteChange?.(product._id, newState);
    } catch (error) {
      console.error("Error toggling favorite:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Link href={`/products/${product._id}`}>
      <div className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
        {/* Product Image + favorite star overlay */}
        <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={handleToggleFavorite}
            disabled={isLoading}
            aria-label="toggle favorite"
            className="absolute top-2 right-2 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center text-xl hover:scale-110 transition-transform"
            style={{ color: favorited ? "#FFB400" : "#9ca3af" }}
          >
            {favorited ? "★" : "☆"}
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-1">
          <span className="text-xs text-gray-400 uppercase tracking-wide">
            {product.category}
          </span>
          <h3 className="text-lg font-semibold truncate">{product.name}</h3>
          <p className="text-gray-600 text-sm truncate mb-3">
            {product.description}
          </p>

          {/* Price and Rating */}
          <div className="flex justify-between items-center mt-auto">
            <span className="text-xl font-bold text-green-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-yellow-500">
              ★ {product.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
