import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Favorite } from "@/database/models/Favorite";
import { Product } from "@/database/models/Product";
import jwt from "jsonwebtoken";

// Get favorites endpoint: retrieves all favorite products for user
export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret"
    ) as { userId: string };

    await connectDB();

    // Get all favorite product IDs for user
    const favorites = await Favorite.find(
      { userId: decoded.userId },
      "productId"
    ).lean();

    const productIds = favorites.map((fav: any) => fav.productId);

    // Fetch full product details
    const products = await Product.find({ _id: { $in: productIds } }).lean();

    return NextResponse.json(
      {
        success: true,
        data: products,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get favorites error:", error);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
}
