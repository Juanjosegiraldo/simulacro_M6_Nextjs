import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Favorite } from "@/database/models/Favorite";
import jwt from "jsonwebtoken";

// Toggle favorite endpoint: adds or removes product from favorites
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;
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

    const existingFavorite = await Favorite.findOne({
      userId: decoded.userId,
      productId,
    });

    if (existingFavorite) {
      // Remove from favorites
      await Favorite.deleteOne({
        userId: decoded.userId,
        productId,
      });

      return NextResponse.json(
        {
          success: true,
          data: { isFavorite: false },
        },
        { status: 200 }
      );
    } else {
      // Add to favorites
      const favorite = new Favorite({
        userId: decoded.userId,
        productId,
      });
      await favorite.save();

      return NextResponse.json(
        {
          success: true,
          data: { isFavorite: true },
        },
        { status: 201 }
      );
    }
  } catch (error) {
    console.error("Toggle favorite error:", error);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
}
