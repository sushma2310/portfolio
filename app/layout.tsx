import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevCraft — Custom WordPress & WooCommerce Development",
  description:
    "We build high-converting WordPress and WooCommerce websites. From stunning storefronts to powerful custom themes — crafted for performance, SEO, and results.",
  keywords: [
    "WordPress development",
    "WooCommerce",
    "e-commerce",
    "web development",
    "custom themes",
    "website maintenance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
