'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  Droplets,
} from 'lucide-react';
import { products, reviews } from '@/lib/dummy-data';
import { useStore } from '@/lib/store';
import { formatPrice, generateWhatsAppLink } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const productReviews = reviews.filter((r) => r.product_id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'notes' | 'reviews'>('notes');
  const [mounted, setMounted] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  useEffect(() => setMounted(true), []);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">😢</p>
          <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
          <Link href="/products" className="text-amber-700 font-medium hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const inWishlist = mounted && isInWishlist(product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.fragrance_type === product.fragrance_type))
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-amber-700">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-amber-700">Shop</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-col gap-1.5 sm:gap-2">
                {product.is_new && (
                  <span className="px-3 py-1 sm:px-4 sm:py-1.5 bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-full">
                    NEW
                  </span>
                )}
                {product.discount_percent > 0 && (
                  <span className="px-3 py-1 sm:px-4 sm:py-1.5 bg-red-500 text-white text-xs sm:text-sm font-bold rounded-full">
                    -{product.discount_percent}% OFF
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-amber-700 font-semibold uppercase tracking-wider text-xs sm:text-sm">
              {product.brand}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900 mt-1 sm:mt-2">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-1.5 sm:gap-2 mt-2 sm:mt-3">
              <div className="flex items-center gap-0.5 sm:gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={`sm:w-4 sm:h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-medium">{product.rating}</span>
              <span className="text-xs sm:text-sm text-gray-500">({product.review_count} reviews)</span>
            </div>

            <p className="text-gray-600 mt-3 sm:mt-4 leading-relaxed text-sm sm:text-base">{product.short_description}</p>

            {/* Price */}
            <div className="mt-4 sm:mt-6 flex items-baseline gap-2 sm:gap-3 flex-wrap">
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.discount_percent > 0 && (
                <>
                  <span className="text-base sm:text-xl text-gray-400 line-through">
                    {formatPrice(product.original_price)}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-green-600 bg-green-50 px-2 py-0.5 sm:py-1 rounded">
                    Save {formatPrice(product.original_price - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Size */}
            <div className="mt-4 sm:mt-6 flex items-center gap-2">
              <Droplets size={16} className="sm:w-[18px] sm:h-[18px] text-amber-600" />
              <span className="text-xs sm:text-sm text-gray-600">
                <strong>{product.size_ml} ml</strong> &middot; Eau de Parfum
              </span>
            </div>

            {/* Fragrance Type Badge */}
            <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
              <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-amber-50 text-amber-800 text-xs sm:text-sm font-medium rounded-full border border-amber-200 capitalize">
                {product.fragrance_type}
              </span>
              <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-gray-100 text-gray-700 text-xs sm:text-sm font-medium rounded-full capitalize">
                {product.category}
              </span>
            </div>

            {/* Quantity & Actions */}
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-xs sm:text-sm font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center border rounded-full overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={14} className="sm:w-4 sm:h-4" />
                  </button>
                  <span className="w-10 sm:w-12 text-center font-semibold text-sm sm:text-base">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={14} className="sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 bg-amber-700 text-white font-semibold rounded-full hover:bg-amber-800 transition-colors shadow-lg shadow-amber-900/20 text-sm sm:text-base"
                >
                  <ShoppingBag size={16} className="sm:w-[18px] sm:h-[18px]" />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
                    inWishlist
                      ? 'bg-red-50 border-red-200 text-red-500'
                      : 'border-gray-200 text-gray-500 hover:border-red-200 hover:text-red-400'
                  }`}
                >
                  <Heart size={18} className={`sm:w-5 sm:h-5 ${inWishlist ? 'fill-red-500' : ''}`} />
                </button>
                <button className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-300 transition-colors shrink-0">
                  <Share2 size={18} className="sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* WhatsApp Order */}
              <a
                href={generateWhatsAppLink(product.name, product.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors w-full text-sm sm:text-base"
              >
                <MessageCircle size={16} className="sm:w-[18px] sm:h-[18px]" />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Tabs: Description, Notes, Reviews */}
        <div className="mt-10 sm:mt-16">
          <div className="flex gap-0 border-b overflow-x-auto scrollbar-hide">
            {(
              [
                { key: 'notes', label: 'Fragrance Notes' },
                { key: 'description', label: 'Description' },
                { key: 'reviews', label: `Reviews (${productReviews.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'border-amber-700 text-amber-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-5 sm:py-8">
            {activeTab === 'notes' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6"
              >
                {[
                  {
                    title: 'Top Notes',
                    notes: product.top_notes,
                    desc: 'First impression (0-30 min)',
                    gradient: 'from-amber-100 to-amber-50',
                    border: 'border-amber-200',
                    dot: 'bg-amber-500',
                  },
                  {
                    title: 'Middle Notes',
                    notes: product.middle_notes,
                    desc: 'Heart (30 min - 2 hrs)',
                    gradient: 'from-rose-100 to-rose-50',
                    border: 'border-rose-200',
                    dot: 'bg-rose-500',
                  },
                  {
                    title: 'Base Notes',
                    notes: product.base_notes,
                    desc: 'Lasting impression (2+ hrs)',
                    gradient: 'from-purple-100 to-purple-50',
                    border: 'border-purple-200',
                    dot: 'bg-purple-500',
                  },
                ].map((section) => (
                  <div
                    key={section.title}
                    className={`bg-gradient-to-b ${section.gradient} border ${section.border} rounded-xl sm:rounded-2xl p-4 sm:p-6`}
                  >
                    <h4 className="font-bold text-gray-900 text-base sm:text-lg mb-0.5 sm:mb-1">{section.title}</h4>
                    <p className="text-[11px] sm:text-xs text-gray-500 mb-3 sm:mb-4">{section.desc}</p>
                    <div className="space-y-1.5 sm:space-y-2">
                      {section.notes.map((note) => (
                        <div key={note} className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 sm:w-2 sm:h-2 ${section.dot} rounded-full`} />
                          <span className="text-gray-700 text-sm sm:text-base">{note}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'description' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-gray-600 leading-relaxed max-w-3xl text-sm sm:text-base">{product.description}</p>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 sm:space-y-6">
                {productReviews.length > 0 ? (
                  productReviews.map((review) => (
                    <div
                      key={review.id}
                      className="border rounded-xl p-3.5 sm:p-5 hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                        <span className="font-semibold text-gray-900 text-sm sm:text-base">{review.customer_name}</span>
                        <span className="text-xs sm:text-sm text-gray-400">{review.created_at}</span>
                      </div>
                      <div className="flex items-center gap-0.5 sm:gap-1 mb-1.5 sm:mb-2">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={12} className="sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-gray-600 text-sm sm:text-base">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8 text-sm sm:text-base">
                    No reviews yet. Be the first to review this product!
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-10 sm:mt-16">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 mb-5 sm:mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
