// Cloudinary helper: uploads product images and returns their secure URL.
// Credentials are read from environment variables (see .env.local).
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Uploads an image buffer to Cloudinary inside the "productos" folder.
 * The public_id is derived from the product title so the stored image
 * matches the product it belongs to. Returns the hosted secure URL.
 */
export const uploadProductImage = async (
  buffer: Buffer,
  title: string,
): Promise<string> => {
  // Turn the title into a safe, descriptive file name so the image in
  // Cloudinary visibly corresponds to the product (e.g. "Laptop Pro 15").
  const publicId = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return new Promise<string>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "productos",
        public_id: publicId || undefined,
        resource_type: "image",
        overwrite: true,
      },
      (error, result) => {
        if (error) return reject(error);
        if (result) return resolve(result.secure_url);
        reject(new Error("Cloudinary upload failed"));
      },
    );
    stream.end(buffer);
  });
};

export default cloudinary;
