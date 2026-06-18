// Seed script: populates database with sample products for testing
// Usage: npm run seed

import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import { Product } from "../src/database/models/Product";

// Load .env.local file
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

const sampleProducts = [
  {
    name: "Laptop Pro 15",
    description: "High-performance laptop for professionals",
    extendedDescription:
      "The Laptop Pro 15 is equipped with the latest processor, 16GB RAM, and 512GB SSD. Perfect for developers, designers, and content creators. Features a beautiful 15-inch Retina display with 60Hz refresh rate.",
    price: 1299.99,
    image: "https://loremflickr.com/400/300/laptop?lock=1",
    stock: 25,
    category: "Electronics",
    rating: 4.8,
    specifications: {
      processor: "Intel Core i7",
      ram: "16GB DDR5",
      storage: "512GB NVMe SSD",
      display: "15.6 inch FHD",
      battery: "10 hours",
    },
  },
  {
    name: "Wireless Headphones",
    description: "Premium noise-canceling wireless headphones",
    extendedDescription:
      "Experience crystal-clear audio with active noise cancellation technology. These premium headphones offer 30-hour battery life, comfortable ear cups, and premium sound quality.",
    price: 299.99,
    image: "https://loremflickr.com/400/300/headphones?lock=2",
    stock: 50,
    category: "Audio",
    rating: 4.6,
    specifications: {
      driver: "40mm",
      noiseCancellation: "Active",
      batteryLife: "30 hours",
      connectivity: "Bluetooth 5.0",
      weight: "250g",
    },
  },
  {
    name: "Mechanical Keyboard",
    description: "Professional mechanical gaming keyboard",
    extendedDescription:
      "Features mechanical switches with tactile feedback, RGB lighting, and aluminum frame. Perfect for gaming and professional typing with a satisfying mechanical feel.",
    price: 149.99,
    image: "https://loremflickr.com/400/300/keyboard?lock=3",
    stock: 40,
    category: "Peripherals",
    rating: 4.5,
    specifications: {
      switchType: "Cherry MX",
      keyCaps: "Double-shot ABS",
      backlighting: "RGB",
      layout: "Full Size",
      cable: "Braided USB-C",
    },
  },
  {
    name: "4K Monitor",
    description: "Professional 4K UltraHD monitor for creative work",
    extendedDescription:
      "32-inch 4K resolution monitor perfect for video editing, photo work, and professional applications. Features 99% sRGB color gamut and HDR support.",
    price: 599.99,
    image: "https://loremflickr.com/400/300/monitor?lock=4",
    stock: 15,
    category: "Displays",
    rating: 4.7,
    specifications: {
      resolution: "3840x2160 4K",
      refreshRate: "60Hz",
      responseTime: "5ms",
      colorGamut: "99% sRGB",
      connectivity: "HDMI 2.1, DisplayPort",
    },
  },
  {
    name: "USB-C Hub",
    description: "7-in-1 USB-C docking station",
    extendedDescription:
      "Expand your laptop connectivity with this versatile USB-C hub. Includes HDMI, USB 3.0 ports, microSD reader, and charging port. Aluminum construction and plug-and-play operation.",
    price: 79.99,
    image: "https://loremflickr.com/400/300/usb?lock=5",
    stock: 100,
    category: "Accessories",
    rating: 4.3,
    specifications: {
      ports: "7 in 1",
      usbPorts: "3x USB 3.0",
      videoOutput: "HDMI 4K",
      cardReader: "Micro SD",
      material: "Aluminum",
    },
  },
  {
    name: "External SSD 1TB",
    description: "Fast external SSD with 1TB storage",
    extendedDescription:
      "Ultra-fast external SSD with up to 1050MB/s read speed. Perfect for backing up files, video editing, and portable storage. Durable aluminum design and USB-C connectivity.",
    price: 129.99,
    image: "https://loremflickr.com/400/300/harddrive?lock=6",
    stock: 35,
    category: "Storage",
    rating: 4.6,
    specifications: {
      capacity: "1TB",
      readSpeed: "1050 MB/s",
      writeSpeed: "950 MB/s",
      interface: "USB 3.1 Type-C",
      size: "2.3 x 3.9 inches",
    },
  },
  {
    name: "Webcam 4K",
    description: "Professional 4K ultra HD webcam",
    extendedDescription:
      "Crystal-clear 4K video with advanced autofocus and low-light correction. Built-in stereo microphones for crystal-clear audio. Perfect for streaming, video calls, and content creation.",
    price: 199.99,
    image: "https://loremflickr.com/400/300/webcam?lock=7",
    stock: 28,
    category: "Video",
    rating: 4.5,
    specifications: {
      resolution: "4K UHD 2160p",
      frameRate: "30fps",
      fieldOfView: "90 degrees",
      autofocus: "Yes",
      builtInMicrophone: "Stereo",
    },
  },
  {
    name: "Gaming Mouse",
    description: "High precision gaming mouse with advanced sensor",
    extendedDescription:
      "Professional gaming mouse with 16000 DPI precision sensor, customizable buttons, and ergonomic design. Designed for competitive gaming and fast-paced applications.",
    price: 69.99,
    image: "https://loremflickr.com/400/300/computer,mouse?lock=8",
    stock: 55,
    category: "Peripherals",
    rating: 4.7,
    specifications: {
      dpi: "16000 Max",
      sensor: "Optical PMW",
      buttons: "8 Programmable",
      weight: "95g",
      responseTime: "1ms",
    },
  },
];

async function seedDatabase() {
  try {
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI not defined in environment variables");
    }

    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert sample products
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${inserted.length} sample products`);

    // Disconnect
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seedDatabase();
