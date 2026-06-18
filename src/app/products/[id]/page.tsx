"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { getProductById } from "@/services/products";
import { addToCart } from "@/services/cart";
import { getCurrentUser } from "@/services/auth";
import { useCart } from "@/context/CartContext";
import type { Product, User } from "@/types";

// Product detail page: shows full product information
export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Unwrap the params promise (Next.js 16 async params)
  const { id } = use(params);
  const router = useRouter();
  const { t } = useTranslation();
  const { refreshCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [productData, userData] = await Promise.all([
          getProductById(id),
          getCurrentUser(),
        ]);
        setProduct(productData);
        setUser(userData);

        if (!productData) {
          setError("Product not found");
        }
      } catch (err) {
        console.error("Failed to load product:", err);
        setError(t("error"));
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [id, t]);

  const handleAddToCart = async () => {
    if (!user) {
      router.push("/login?redirect=/products/" + id);
      return;
    }

    try {
      setIsAdding(true);
      if (product) {
        await addToCart(product._id, quantity, product.price);
        await refreshCart();
        alert(t("success"));
        router.push("/cart");
      }
    } catch (err) {
      console.error("Failed to add to cart:", err);
      setError(t("error"));
    } finally {
      setIsAdding(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t("loading")}</p>
      </div>
    );
  }

  if (!product || error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-600 mb-4">{error || "Product not found"}</p>
        <Link href="/" className="text-blue-600 hover:underline">
          {t("backToHome")}
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Link */}
        <Link href="/" className="text-blue-600 hover:underline mb-6 block">
          ← {t("backToHome")}
        </Link>

        {/* Product Content */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-gray-100 rounded-lg">
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-96 object-contain"
              />
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-gray-600 text-lg mb-4">{product.category}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl text-yellow-500">
                  ★ {product.rating.toFixed(1)}
                </span>
              </div>

              {/* Price */}
              <div className="text-4xl font-bold text-green-600 mb-6">
                ${product.price.toFixed(2)}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">{t("description")}</h3>
                <p className="text-gray-700">{product.description}</p>
              </div>

              {/* Extended Description */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">
                  {t("extendedDescription")}
                </h3>
                <p className="text-gray-700">{product.extendedDescription}</p>
              </div>

              {/* Stock */}
              <div className="mb-6">
                <p className="text-gray-700">
                  {t("stock")}: <strong>{product.stock}</strong>
                </p>
              </div>

              {/* Specifications */}
              {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">{t("specifications")}</h3>
                  <ul className="space-y-2">
                    {Object.entries(product.specifications).map(
                      ([key, value]) => (
                        <li key={key} className="text-gray-700">
                          <strong>{key}:</strong> {value}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {/* Quantity & Add to Cart */}
              {product.stock > 0 ? (
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <label htmlFor="quantity" className="font-semibold">
                      {t("quantity")}:
                    </label>
                    <input
                      id="quantity"
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="border rounded px-3 py-2 w-16"
                    />
                  </div>
                  <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className="bg-blue-600 text-white px-8 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                  >
                    {isAdding ? t("loading") : t("addToCart")}
                  </button>
                </div>
              ) : (
                <div className="bg-red-100 text-red-700 px-4 py-2 rounded">
                  {t("outOfStock")}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
