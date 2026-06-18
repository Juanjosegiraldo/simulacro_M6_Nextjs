"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { getCart, removeFromCart, checkout } from "@/services/cart";
import { getAllProducts } from "@/services/products";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import type { Cart, Product } from "@/types";

// Shopping cart page: displays cart items (with product details) and checkout.
export default function CartPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { user, loading: authLoading } = useAuth();
  const { refreshCart } = useCart();
  const [cart, setCart] = useState<Cart | null>(null);
  const [productMap, setProductMap] = useState<Record<string, Product>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Guard: only authenticated users can see their cart.
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    const loadCart = async () => {
      try {
        setIsLoading(true);
        const [cartData, products] = await Promise.all([
          getCart(),
          getAllProducts(),
        ]);
        setCart(cartData);
        const map: Record<string, Product> = {};
        products.forEach((p) => (map[p._id] = p));
        setProductMap(map);
      } catch (err) {
        console.error("Failed to load cart:", err);
        setError(t("error"));
      } finally {
        setIsLoading(false);
      }
    };
    loadCart();
  }, [user, t]);

  const handleRemove = async (productId: string) => {
    try {
      const updatedCart = await removeFromCart(productId);
      setCart(updatedCart);
      await refreshCart();
    } catch (err) {
      console.error("Failed to remove item:", err);
      setError(t("error"));
    }
  };

  const handleCheckout = async () => {
    if (!cart || cart.items.length === 0) {
      setError(t("emptyCart"));
      return;
    }

    try {
      setIsCheckingOut(true);
      await checkout();
      await refreshCart();
      alert(t("purchaseSuccess"));
      setCart(null);
      router.push("/orders");
    } catch (err: any) {
      console.error("Checkout failed:", err);
      setError(err.message || t("error"));
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t("loading")}</p>
      </div>
    );
  }

  const total =
    cart?.items.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">{t("shoppingCart")}</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {!cart || cart.items.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow">
            <p className="text-gray-600 text-lg mb-4">{t("emptyCart")}</p>
            <Link href="/" className="text-blue-600 hover:underline">
              {t("continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 bg-white rounded-lg p-6 shadow">
              <div className="space-y-4">
                {cart.items.map((item) => {
                  const product = productMap[item.productId];
                  return (
                    <div
                      key={item.productId}
                      className="flex justify-between items-center border-b pb-4 gap-3"
                    >
                      <div className="flex items-center gap-3">
                        {product?.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.image}
                            alt={product?.name || item.productId}
                            className="w-16 h-16 object-cover rounded"
                          />
                        )}
                        <div>
                          <p className="font-semibold">
                            {product?.name ||
                              `#${item.productId.slice(-6)}`}
                          </p>
                          <p className="text-gray-600 text-sm">
                            {t("quantity")}: {item.quantity}
                          </p>
                          <p className="text-green-600 font-semibold">
                            ${item.price.toFixed(2)} {t("each")}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemove(item.productId)}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                      >
                        {t("remove")}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg p-6 h-fit shadow">
              <h2 className="text-xl font-bold mb-4">{t("orderSummary")}</h2>
              <div className="space-y-3 mb-6 border-b pb-6">
                <div className="flex justify-between">
                  <span>{t("subtotal")}:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("tax")}:</span>
                  <span>${(total * 0.1).toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold mb-6">
                <span>{t("total")}:</span>
                <span>${(total * 1.1).toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:opacity-50 font-semibold"
              >
                {isCheckingOut ? t("loading") : t("checkout")}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
