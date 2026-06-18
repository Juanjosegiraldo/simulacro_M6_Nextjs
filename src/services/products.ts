// Product service layer: handles product catalog operations

import type { Product } from "@/types";
import { getToken } from "./auth";

// Shape of the data needed to register a new product.
export type NewProductInput = {
  name: string;
  description: string;
  extendedDescription: string;
  price: number;
  stock: number;
  category: string;
  rating: number;
  specifications: Record<string, string>;
  image: File;
};

/**
 * Register a new product. Sends multipart/form-data so the image file is
 * uploaded to Cloudinary on the server. Requires an authenticated user.
 */
export const createProduct = async (
  input: NewProductInput
): Promise<Product> => {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const formData = new FormData();
  formData.append("name", input.name);
  formData.append("description", input.description);
  formData.append("extendedDescription", input.extendedDescription);
  formData.append("price", String(input.price));
  formData.append("stock", String(input.stock));
  formData.append("category", input.category);
  formData.append("rating", String(input.rating));
  formData.append("specifications", JSON.stringify(input.specifications));
  formData.append("image", input.image);

  const res = await fetch("/api/products", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to create product");
  }
  return json.data;
};

/**
 * Fetch all products for the catalog
 */
export const getAllProducts = async (): Promise<Product[]> => {
  const res = await fetch("/api/products");
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to fetch products");
  }
  return json.data || [];
};

/**
 * Fetch a single product by ID
 */
export const getProductById = async (id: string): Promise<Product | null> => {
  const res = await fetch(`/api/products/${id}`);
  if (res.status === 404) {
    return null;
  }
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to fetch product");
  }
  return json.data;
};

/**
 * Search products by category
 */
export const getProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  const res = await fetch(`/api/products?category=${encodeURIComponent(category)}`);
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Failed to fetch products");
  }
  return json.data || [];
};
