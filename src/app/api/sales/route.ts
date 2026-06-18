import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Sale } from "@/database/models/Sale";
import jwt from "jsonwebtoken";

// Get sales endpoint: returns the purchase history for the logged-in user.
// Purchases are kept in the database (not localStorage) so the history
// survives across devices and is available for returns/refunds.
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

    // Most recent purchases first.
    const sales = await Sale.find({ userId: decoded.userId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      { success: true, data: sales },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get sales error:", error);
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
