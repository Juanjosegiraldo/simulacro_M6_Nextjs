import mongoose, { Schema, model } from "mongoose";

// Product schema for e-commerce catalog
const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    extendedDescription: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    specifications: {
      type: Map,
      of: String,
      default: {},
    },
    category: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  { timestamps: true }
);

// Export or retrieve existing model to avoid redefining in hot reloads
export const Product =
  mongoose.models.Product || model("Product", productSchema);
