import type { Metadata } from "next";
import Providers from "./providers";
import "../globals.css";

// Root layout configuration
export const metadata: Metadata = {
  title: "TechStore - E-commerce",
  description: "Complete e-commerce application with Next.js",
};

// Root layout component: wraps entire app with providers
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
