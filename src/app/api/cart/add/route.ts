import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Cart } from "@/database/models/Cart";
import jwt from "jsonwebtoken";

// Add to cart endpoint: adds or updates item quantity in cart
export async function POST(req: NextRequest) {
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

    const { productId, quantity, price } = await req.json();

    if (!productId || !quantity || !price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    await connectDB();

    let cart = await Cart.findOne({ userId: decoded.userId });

    if (!cart) {
      // Create new cart
      cart = new Cart({
        userId: decoded.userId,
        items: [{ productId, quantity, price }],
      });
    } else {
      // Check if item already in cart
      const existingItem = cart.items.find(
        (item: any) => item.productId === productId
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({ productId, quantity, price });
      }
    }

    await cart.save();

    return NextResponse.json(
      { success: true, data: cart },
      { status: 200 }
    );
  } catch (error) {
    console.error("Add to cart error:", error);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
}
