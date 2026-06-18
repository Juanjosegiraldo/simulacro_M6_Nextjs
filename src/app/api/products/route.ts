import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import { Product } from "@/database/models/Product";
import { uploadProductImage } from "@/lib/cloudinary";

// Get all products endpoint: optionally filter by category
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    let query: Record<string, unknown> = {};
    if (category) {
      query.category = category;
    }

    const products = await Product.find(query).lean();

    return NextResponse.json(
      {
        success: true,
        data: products,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// Create product endpoint: registers a new product.
// Accepts multipart/form-data so the image file can be uploaded to
// Cloudinary. Requires a valid JWT (only authenticated users can register
// products). The uploaded image is named after the product title in
// Cloudinary so images always match their product.
export async function POST(req: NextRequest) {
  try {
    // Require authentication to register products.
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    try {
      jwt.verify(authHeader.substring(7), process.env.JWT_SECRET || "secret");
    } catch {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const name = (formData.get("name") as string)?.trim();
    const description = (formData.get("description") as string)?.trim();
    const extendedDescription =
      (formData.get("extendedDescription") as string)?.trim() || "";
    const category = (formData.get("category") as string)?.trim();
    const price = Number(formData.get("price"));
    const stock = Number(formData.get("stock"));
    const rating = Number(formData.get("rating") || 0);
    const specsRaw = (formData.get("specifications") as string)?.trim();
    const image = formData.get("image") as File | null;

    // Validate required fields.
    if (!name || !description || !category) {
      return NextResponse.json(
        { error: "Name, description and category are required" },
        { status: 400 }
      );
    }
    if (Number.isNaN(price) || price < 0) {
      return NextResponse.json(
        { error: "A valid price is required" },
        { status: 400 }
      );
    }
    if (!image || image.size === 0) {
      return NextResponse.json(
        { error: "A product image is required" },
        { status: 400 }
      );
    }

    // Parse optional specifications (JSON object of string -> string).
    let specifications: Record<string, string> = {};
    if (specsRaw) {
      try {
        const parsed = JSON.parse(specsRaw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          specifications = parsed;
        }
      } catch {
        return NextResponse.json(
          { error: "Specifications must be valid JSON" },
          { status: 400 }
        );
      }
    }

    // Upload the image to Cloudinary, named after the product title.
    const buffer = Buffer.from(await image.arrayBuffer());
    const imageUrl = await uploadProductImage(buffer, name);

    await connectDB();

    const product = await Product.create({
      name,
      description,
      extendedDescription,
      price,
      stock: Number.isNaN(stock) ? 0 : stock,
      category,
      rating: Number.isNaN(rating) ? 0 : rating,
      image: imageUrl,
      specifications,
    });

    return NextResponse.json(
      { success: true, data: product },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
