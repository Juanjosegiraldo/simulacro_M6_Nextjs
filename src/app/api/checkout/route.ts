import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Cart } from "@/database/models/Cart";
import { Sale } from "@/database/models/Sale";
import jwt from "jsonwebtoken";

// Checkout endpoint: completes purchase and creates sale record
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

    await connectDB();

    // Get user's cart
    const cart = await Cart.findOne({ userId: decoded.userId });
    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Calculate total
    const totalAmount = cart.items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    // TODO: Get user info for welcome email and send purchase confirmation

    // Create sale record
    const sale = new Sale({
      userId: decoded.userId,
      items: cart.items,
      totalAmount,
      status: "completed",
    });
    await sale.save();

    // Clear cart
    cart.items = [];
    await cart.save();

    // TODO: Send purchase confirmation email to user
    // if (user?.email) {
    //   await sendPurchaseEmail(user.email, user.name, totalAmount);
    // }

    return NextResponse.json(
      {
        success: true,
        data: {
          saleId: sale._id.toString(),
          totalAmount,
          message: "Purchase completed successfully",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Checkout failed" },
      { status: 500 }
    );
  }
}
