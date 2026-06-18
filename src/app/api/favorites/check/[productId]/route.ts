import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Favorite } from "@/database/models/Favorite";
import jwt from "jsonwebtoken";

// Check favorite endpoint: checks if product is favorited by user
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: true, data: { isFavorite: false } },
        { status: 200 }
      );
    }

    const token = authHeader.substring(7);
    let decoded: { userId: string } | null = null;

    try {
      decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "secret"
      ) as { userId: string };
    } catch {
      return NextResponse.json(
        { success: true, data: { isFavorite: false } },
        { status: 200 }
      );
    }

    await connectDB();

    const favorite = await Favorite.findOne({
      userId: decoded.userId,
      productId,
    });

    return NextResponse.json(
      {
        success: true,
        data: { isFavorite: !!favorite },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Check favorite error:", error);
    return NextResponse.json(
      { success: true, data: { isFavorite: false } },
      { status: 200 }
    );
  }
}
