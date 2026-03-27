import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GlamStore - Women's Fashion & Accessories",
    template: "%s | GlamStore",
  },
  description:
    "Discover the latest trends in women's fashion at GlamStore. Shop dresses, tops, accessories, and more with free shipping on orders over $50.",
  keywords: [
    "women's fashion",
    "online shopping",
    "dresses",
    "accessories",
    "clothing",
    "GlamStore",
  ],
  authors: [{ name: "GlamStore" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "GlamStore",
    title: "GlamStore - Women's Fashion & Accessories",
    description:
      "Discover the latest trends in women's fashion at GlamStore. Shop dresses, tops, accessories, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlamStore - Women's Fashion & Accessories",
    description:
      "Discover the latest trends in women's fashion at GlamStore.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
