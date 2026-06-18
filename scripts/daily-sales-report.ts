// Daily sales report script: runs as cron job to send email with sales summary
// This would be scheduled to run daily at 9 AM
// Usage: npm run daily-report

import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import { Sale } from "../src/database/models/Sale";

// Load .env.local file
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

/**
 * Calculate sales report for current month
 * Email is sent to admin address configured in environment
 */
async function generateDailySalesReport() {
  try {
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI not defined in environment variables");
    }

    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Get current month's sales
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const sales = await Sale.find(
      {
        createdAt: { $gte: monthStart },
        status: "completed",
      },
      "-__v"
    ).lean();

    // Calculate report data
    const totalSales = sales.length;
    const totalAmount = sales.reduce((sum, sale: any) => sum + sale.totalAmount, 0);
    const averageOrderValue = totalSales > 0 ? totalAmount / totalSales : 0;

    const report = {
      date: new Date().toISOString(),
      month: `${monthStart.getFullYear()}-${String(monthStart.getMonth() + 1).padStart(2, "0")}`,
      totalOrders: totalSales,
      totalRevenue: totalAmount.toFixed(2),
      averageOrderValue: averageOrderValue.toFixed(2),
      orders: sales,
    };

    console.log("Daily Sales Report:", JSON.stringify(report, null, 2));

    // TODO: Send email with report using Resend or email service
    // await sendSalesReportEmail(report);

    // Disconnect
    await mongoose.disconnect();
    console.log("Report generated successfully");
  } catch (error) {
    console.error("❌ Report generation failed:", error);
    process.exit(1);
  }
}

generateDailySalesReport();
