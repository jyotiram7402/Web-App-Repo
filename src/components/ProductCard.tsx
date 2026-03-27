'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const inWishlist = mounted && isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Badges */}
      <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-10 flex flex-col gap-1 sm:gap-2">
        {product.is_new && (
          <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-emerald-500 text-white text-[10px] sm:text-xs font-bold rounded-full">
            NEW
          </span>
        )}
        {product.discount_percent > 0 && (
          <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-red-500 text-white text-[10px] sm:text-xs font-bold rounded-full">
            -{product.discount_percent}%
          </span>
        )}
        {product.is_bestseller && (
          <span className="hidden sm:block px-3 py-1 bg-amber-600 text-white text-xs font-bold rounded-full">
            BESTSELLER
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product)}
        className="absolute top-2 sm:top-3 right-2 sm:right-3 z-10 w-7 h-7 sm:w-9 sm:h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
      >
        <Heart
          size={14}
          className={`sm:w-4 sm:h-4 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
        />
      </button>

      {/* Image */}
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </Link>

      {/* Info */}
      <div className="p-2.5 sm:p-4">
        <p className="text-[10px] sm:text-xs text-amber-700 font-semibold uppercase tracking-wider mb-0.5 sm:mb-1">
          {product.brand}
        </p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-xs sm:text-base text-gray-900 group-hover:text-amber-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="hidden sm:block text-xs text-gray-500 mt-1 line-clamp-1">{product.short_description}</p>

        {/* Rating */}
        <div className="flex items-center gap-0.5 sm:gap-1 mt-1.5 sm:mt-2">
          <Star size={11} className="sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-[11px] sm:text-sm font-medium text-gray-700">{product.rating}</span>
          <span className="text-[10px] sm:text-xs text-gray-400">({product.review_count})</span>
        </div>

        {/* Price & Cart */}
        <div className="flex items-center justify-between mt-2 sm:mt-3">
          <div className="min-w-0">
            <span className="text-sm sm:text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.discount_percent > 0 && (
              <span className="text-[10px] sm:text-sm text-gray-400 line-through ml-1 sm:ml-2">
                {formatPrice(product.original_price)}
              </span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="w-7 h-7 sm:w-9 sm:h-9 bg-amber-700 hover:bg-amber-800 text-white rounded-full flex items-center justify-center transition-colors hover:scale-110 shrink-0"
          >
            <ShoppingBag size={13} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
