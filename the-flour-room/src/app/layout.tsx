import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Flour Room | Artisan Bakery & Café",
  description:
    "Handcrafted sourdough, pastries, and specialty coffee in Portland, Oregon. Baked with patience, crafted with love since 2019.",
  keywords: [
    "bakery",
    "artisan bread",
    "sourdough",
    "pastries",
    "Portland",
    "café",
  ],
  openGraph: {
    title: "The Flour Room | Artisan Bakery & Café",
    description:
      "Handcrafted sourdough, pastries, and specialty coffee in Portland, Oregon.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
