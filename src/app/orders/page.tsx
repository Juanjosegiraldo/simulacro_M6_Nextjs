"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { getMySales } from "@/services/sales";
import { getAllProducts } from "@/services/products";
import { useAuth } from "@/context/AuthContext";
import type { Sale, Product } from "@/types";

// Orders page: shows the authenticated user's purchase history. Useful for
// the customer to review past purchases and request returns/refunds.
export default function OrdersPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { user, loading: authLoading } = useAuth();
  const [sales, setSales] = useState<Sale[]>([]);
  const [productMap, setProductMap] = useState<Record<string, Product>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Guard: only authenticated users can see their orders.
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        setIsLoading(true);
        const [salesData, products] = await Promise.all([
          getMySales(),
          getAllProducts(),
        ]);
        setSales(salesData);
        // Build an id -> product map to display names/images per item.
        const map: Record<string, Product> = {};
        products.forEach((p) => (map[p._id] = p));
        setProductMap(map);
      } catch (err) {
        console.error("Failed to load orders:", err);
        setError(t("error"));
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [user, t]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t("loading")}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">{t("myOrders")}</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {sales.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow">
            <p className="text-gray-600 text-lg mb-4">{t("noOrders")}</p>
            <Link href="/" className="text-blue-600 hover:underline">
              {t("backToHome")}
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {sales.map((sale) => {
              const created =
                (sale as unknown as { createdAt?: string }).createdAt ||
                sale.saleDate;
              return (
                <div
                  key={sale._id}
                  className="bg-white rounded-lg shadow p-5"
                >
                  <div className="flex flex-wrap justify-between items-center border-b pb-3 mb-3 gap-2">
                    <div>
                      <p className="text-sm text-gray-500">
                        {t("orderId")}: {sale._id.slice(-8)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {created
                          ? new Date(created).toLocaleString()
                          : ""}
                      </p>
                    </div>
                    <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full capitalize">
                      {sale.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {sale.items.map((item, idx) => {
                      const product = productMap[item.productId];
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-3 text-sm"
                        >
                          {product?.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={product.image}
                              alt={product?.name || item.productId}
                              className="w-12 h-12 object-cover rounded"
                            />
                          )}
                          <span className="flex-1">
                            {product?.name || `#${item.productId.slice(-6)}`}
                          </span>
                          <span className="text-gray-600">
                            x{item.quantity}
                          </span>
                          <span className="text-green-600 font-semibold w-20 text-right">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between font-bold mt-3 pt-3 border-t">
                    <span>{t("total")}:</span>
                    <span className="text-green-600">
                      ${sale.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
