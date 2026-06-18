import mongoose, { Schema, model } from "mongoose";

// Sale item schema for purchase history
const saleItemSchema = new Schema(
  {
    productId: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

// Sales schema to track all purchases
const saleSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    items: [saleItemSchema],
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled"],
      default: "completed",
    },
  },
  { timestamps: true }
);

// Export or retrieve existing model to avoid redefining in hot reloads
export const Sale =
  mongoose.models.Sale || model("Sale", saleSchema);
