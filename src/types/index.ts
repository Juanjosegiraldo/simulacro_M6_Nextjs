// User type for authentication
export type User = {
  _id: string;
  email: string;
  name: string;
  password?: string; // hashed password, never sent to client
  createdAt: Date;
};

// Product in catalog
export type Product = {
  _id: string;
  name: string;
  description: string;
  extendedDescription: string; // Only shown in detail page
  price: number;
  image: string;
  stock: number;
  specifications?: Record<string, string>;
  category: string;
  rating: number;
  createdAt: Date;
};

// Cart item
export type CartItem = {
  productId: string;
  quantity: number;
  price: number;
};

// User's cart
export type Cart = {
  _id: string;
  userId: string;
  items: CartItem[];
  updatedAt: Date;
};

// User's favorites
export type Favorite = {
  _id: string;
  userId: string;
  productId: string;
  addedAt: Date;
};

// Sales record
export type Sale = {
  _id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: "pending" | "completed" | "cancelled";
  saleDate: Date;
};

// Auth response
export type AuthResponse = {
  token: string;
  user: User;
};

// Generic API response
export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
