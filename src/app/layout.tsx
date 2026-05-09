import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evodemy — Digital Advertising Agency",
  description:
    "Evodemy is a digital advertising agency based in Surabaya, helping entrepreneurs grow through Meta, TikTok, Google, and Marketplace Ads.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
