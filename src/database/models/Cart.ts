import mongoose, { Schema, model } from "mongoose";

// Cart schema to store user shopping carts
const cartItemSchema = new Schema(
  {
    productId: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const cartSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
    },
    items: [cartItemSchema],
  },
  { timestamps: true }
);

// Export or retrieve existing model to avoid redefining in hot reloads
export const Cart =
  mongoose.models.Cart || model("Cart", cartSchema);
