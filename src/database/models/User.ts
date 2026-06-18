import mongoose, { Schema, model } from "mongoose";

// User schema for authentication and profile information
const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Export or retrieve existing model to avoid redefining in hot reloads
export const User =
  mongoose.models.User || model("User", userSchema);
