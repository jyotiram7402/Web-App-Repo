"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus, Heart } from "lucide-react";
import type { Product } from "@/types";
import { siteConfig } from "@/lib/config";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const colorMap: Record<string, string> = {
    black: "#000000",
    white: "#FFFFFF",
    red: "#EF4444",
    blue: "#3B82F6",
    green: "#22C55E",
    yellow: "#EAB308",
    pink: "#EC4899",
    purple: "#A855F7",
    orange: "#F97316",
    navy: "#1E3A5F",
    maroon: "#800000",
    beige: "#F5F5DC",
    cream: "#FFFDD0",
    gold: "#FFD700",
    silver: "#C0C0C0",
    coral: "#FF7F50",
    teal: "#008080",
    lavender: "#E6E6FA",
    mint: "#98FF98",
    peach: "#FFDAB9",
    rose: "#FF007F",
    burgundy: "#800020",
    ivory: "#FFFFF0",
    charcoal: "#36454F",
    olive: "#808000",
    mustard: "#FFDB58",
    rust: "#B7410E",
    wine: "#722F37",
    blush: "#DE5D83",
    sage: "#BCB88A",
  };

  function getWhatsAppOrderLink() {
    const sizePart = selectedSize ? `Size: ${selectedSize}` : "Size: Not selected";
    const colorPart = selectedColor ? `Color: ${selectedColor}` : "Color: Not selected";
    const message = encodeURIComponent(
      `Hi! I'd like to order:\n\n` +
        `Product: ${product.name}\n` +
        `Price: Rs.${product.price.toLocaleString("en-IN")}\n` +
        `${sizePart}\n` +
        `${colorPart}\n` +
        `Quantity: ${quantity}\n\n` +
        `Please confirm availability and share payment/delivery details.`
    );
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
  }

  const discount =
    product.original_price && product.original_price > product.price
      ? Math.round(
          ((product.original_price - product.price) / product.original_price) *
            100
        )
      : null;

  return (
    <div className="flex flex-col gap-6">
      {/* Category */}
      {product.category && (
        <p className="text-sm font-medium uppercase tracking-wider text-pink-600">
          {product.category.name}
        </p>
      )}

      {/* Product Name */}
      <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900 md:text-4xl">
        {product.name}
      </h1>

      {/* Price */}
      <div className="flex items-center gap-4">
        <span className="text-3xl font-bold text-gray-900">
          Rs.{product.price.toLocaleString("en-IN")}
        </span>
        {product.original_price && product.original_price > product.price && (
          <>
            <span className="text-xl text-gray-400 line-through">
              Rs.{product.original_price.toLocaleString("en-IN")}
            </span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              {discount}% OFF
            </span>
          </>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* Size Selector */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-700">
            Size{selectedSize && `: ${selectedSize}`}
          </h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() =>
                  setSelectedSize(selectedSize === size ? null : size)
                }
                className={`min-w-[3rem] rounded-lg border-2 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  selectedSize === size
                    ? "border-pink-500 bg-pink-500 text-white shadow-md"
                    : "border-gray-200 bg-white text-gray-700 hover:border-pink-300 hover:bg-pink-50"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color Selector */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-700">
            Color{selectedColor && `: ${selectedColor}`}
          </h3>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => {
              const hex =
                colorMap[color.toLowerCase()] || "#9CA3AF";
              const isLight =
                color.toLowerCase() === "white" ||
                color.toLowerCase() === "cream" ||
                color.toLowerCase() === "ivory" ||
                color.toLowerCase() === "beige";
              return (
                <button
                  key={color}
                  onClick={() =>
                    setSelectedColor(selectedColor === color ? null : color)
                  }
                  title={color}
                  className={`relative h-10 w-10 rounded-full border-2 transition-all duration-200 ${
                    selectedColor === color
                      ? "border-pink-500 ring-2 ring-pink-300 ring-offset-2"
                      : isLight
                      ? "border-gray-300 hover:border-gray-400"
                      : "border-transparent hover:border-gray-400"
                  }`}
                  style={{ backgroundColor: hex }}
                >
                  {selectedColor === color && (
                    <span
                      className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${
                        isLight ? "text-gray-700" : "text-white"
                      }`}
                    >
                      &#10003;
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-700">
          Quantity
        </h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-100"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="flex h-10 w-14 items-center justify-center text-lg font-semibold text-gray-900">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Order Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={getWhatsAppOrderLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-green-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-green-600 hover:shadow-xl"
        >
          <MessageCircle className="h-6 w-6" />
          Order on WhatsApp
        </a>
        <button className="flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-6 py-4 text-gray-600 transition-all duration-200 hover:border-pink-300 hover:text-pink-500">
          <Heart className="h-5 w-5" />
          Wishlist
        </button>
      </div>

      {/* Description */}
      {product.description && (
        <div className="mt-4">
          <h3 className="mb-3 text-lg font-semibold text-gray-900">
            Product Description
          </h3>
          <p className="leading-relaxed text-gray-600">{product.description}</p>
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-2 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-4">
        {[
          { label: "Free Delivery", icon: "🚚" },
          { label: "Easy Returns", icon: "↩️" },
          { label: "Secure Payment", icon: "🔒" },
          { label: "24/7 Support", icon: "💬" },
        ].map((badge) => (
          <div key={badge.label} className="flex flex-col items-center gap-1 text-center">
            <span className="text-xl">{badge.icon}</span>
            <span className="text-xs font-medium text-gray-600">
              {badge.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
