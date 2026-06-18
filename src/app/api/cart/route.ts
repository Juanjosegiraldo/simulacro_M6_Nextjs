import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Cart } from "@/database/models/Cart";
import jwt from "jsonwebtoken";

// Get cart endpoint: retrieves user's shopping cart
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

    const cart = await Cart.findOne({ userId: decoded.userId }).lean();
    if (!cart) {
      return NextResponse.json(
        { success: true, data: { items: [], userId: decoded.userId } },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { success: true, data: cart },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get cart error:", error);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
}
