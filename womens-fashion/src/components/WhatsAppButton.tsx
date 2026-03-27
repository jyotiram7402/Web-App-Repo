"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function WhatsAppButton() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'm browsing your store and would like some help."
  )}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-green-600 hover:shadow-xl hover:shadow-green-500/40"
    >
      <MessageCircle className="h-6 w-6" />

      {/* Pulse ring */}
      <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-20" />
    </a>
  );
}
