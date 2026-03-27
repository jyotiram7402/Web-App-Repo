import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || "GlamStore",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
};

export function getWhatsAppLink(productName: string, price: number): string {
  const message = encodeURIComponent(
    `Hi! I'm interested in ordering:\n\n` +
      `Product: ${productName}\n` +
      `Price: ₹${price.toLocaleString("en-IN")}\n\n` +
      `Please share more details about availability and delivery.`
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}
