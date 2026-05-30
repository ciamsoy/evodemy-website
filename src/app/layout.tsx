import type { Metadata } from "next";
import "./globals.css";

const baseUrl = "https://evodemy.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Evodemy — Digital Advertising Agency Surabaya",
    template: "%s | Evodemy",
  },
  description:
    "Evodemy is a digital advertising agency based in Surabaya, Indonesia. We help entrepreneurs grow through Meta Ads, TikTok Ads, Google Ads, and Marketplace Ads on Tokopedia & Shopee.",
  keywords: [
    "digital advertising agency",
    "Meta Ads",
    "TikTok Ads",
    "Google Ads",
    "Tokopedia Ads",
    "Shopee Ads",
    "Surabaya",
    "Indonesia",
    "digital marketing",
    "iklan digital",
    "agensi iklan Surabaya",
  ],
  authors: [{ name: "Evodemy", url: baseUrl }],
  creator: "Evodemy",
  publisher: "Evodemy",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Evodemy",
    title: "Evodemy — Digital Advertising Agency Surabaya",
    description:
      "Evodemy helps Indonesian entrepreneurs grow through strategic paid advertising on Meta, TikTok, Google, and marketplaces.",
    url: baseUrl,
    locale: "en_US",
    alternateLocale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evodemy — Digital Advertising Agency Surabaya",
    description:
      "Helping Indonesian entrepreneurs grow with Meta, TikTok, Google, and Marketplace Ads.",
  },
  alternates: {
    canonical: baseUrl,
    languages: {
      en: `${baseUrl}/en`,
      id: `${baseUrl}/id`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
