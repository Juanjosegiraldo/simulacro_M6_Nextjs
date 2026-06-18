import mongoose, { Schema, model } from "mongoose";

// Favorites schema to track user's favorite products
const favoriteSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    productId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Compound index to prevent duplicate favorites per user
favoriteSchema.index({ userId: 1, productId: 1 }, { unique: true });

// Export or retrieve existing model to avoid redefining in hot reloads
export const Favorite =
  mongoose.models.Favorite || model("Favorite", favoriteSchema);
