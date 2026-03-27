'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle, ArrowLeft, Tag } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice, generateCartWhatsAppLink } from '@/lib/utils';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useStore();
  const [mounted, setMounted] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-amber-700 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 1999 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'WELCOME20' && subtotal >= 999) {
      setDiscount(Math.round(subtotal * 0.2));
      setAppliedCoupon(code);
    } else if (code === 'LUXURY15' && subtotal >= 2499) {
      setDiscount(Math.round(subtotal * 0.15));
      setAppliedCoupon(code);
    } else if (code === 'BUNDLE10' && subtotal >= 1999) {
      setDiscount(Math.round(subtotal * 0.1));
      setAppliedCoupon(code);
    } else {
      alert('Invalid coupon code or minimum order not met.');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-4"
        >
          <ShoppingBag size={48} className="sm:w-16 sm:h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 mb-2">Your Cart is Empty</h2>
          <p className="text-gray-500 text-sm sm:text-base mb-6">Looks like you haven&apos;t added anything yet.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-amber-700 text-white rounded-full font-medium hover:bg-amber-800 transition-colors text-sm sm:text-base"
          >
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  const whatsappLink = generateCartWhatsAppLink(
    cart.map((item) => ({
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
    })),
    total
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-4 sm:mb-8"
        >
          Shopping Cart ({cart.length} item{cart.length !== 1 ? 's' : ''})
        </motion.h1>

        <div className="lg:grid lg:grid-cols-[1fr_380px] lg:gap-8">
          {/* Cart Items */}
          <div className="space-y-3 sm:space-y-4">
            {cart.map((item, i) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-sm border flex gap-3 sm:gap-4"
              >
                <Link href={`/products/${item.product.id}`}>
                  <div className="relative w-20 h-20 sm:w-32 sm:h-32 rounded-lg sm:rounded-xl overflow-hidden bg-gray-100 shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1 sm:gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-amber-700 font-semibold uppercase">
                        {item.product.brand}
                      </p>
                      <Link href={`/products/${item.product.id}`}>
                        <h3 className="font-semibold text-gray-900 hover:text-amber-700 transition-colors text-sm sm:text-base truncate">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-xs sm:text-sm text-gray-500">{item.product.size_ml} ml</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                    >
                      <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2 sm:mt-4">
                    <div className="flex items-center border rounded-full overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Minus size={12} className="sm:w-3.5 sm:h-3.5" />
                      </button>
                      <span className="w-8 sm:w-10 text-center text-xs sm:text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Plus size={12} className="sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                    <p className="font-bold text-gray-900 text-sm sm:text-base">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            <button
              onClick={clearCart}
              className="text-xs sm:text-sm text-red-500 hover:text-red-600 font-medium mt-1 sm:mt-2"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="mt-6 lg:mt-0">
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border sticky top-24">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6">Order Summary</h3>

              {/* Coupon */}
              <div className="mb-4 sm:mb-6">
                <label className="text-xs sm:text-sm font-medium text-gray-700 block mb-1.5 sm:mb-2">
                  <Tag size={12} className="sm:w-3.5 sm:h-3.5 inline mr-1" /> Coupon Code
                </label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 sm:px-4 py-2 sm:py-2.5">
                    <span className="text-green-700 font-mono font-bold text-sm sm:text-base">{appliedCoupon}</span>
                    <button
                      onClick={() => {
                        setAppliedCoupon(null);
                        setDiscount(0);
                        setCouponCode('');
                      }}
                      className="text-green-600 text-xs sm:text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      onClick={applyCoupon}
                      className="px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-900 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-gray-800"
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                <hr />
                <div className="flex justify-between text-base sm:text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-4 sm:mt-6 space-y-2.5 sm:space-y-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 sm:px-6 py-3 sm:py-3.5 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors text-sm sm:text-base"
                >
                  <MessageCircle size={16} className="sm:w-[18px] sm:h-[18px]" />
                  Place Order via WhatsApp
                </a>
                <Link
                  href="/products"
                  className="flex items-center justify-center gap-2 w-full px-4 sm:px-6 py-3 sm:py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-full hover:border-amber-300 transition-colors text-sm sm:text-base"
                >
                  <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
                  Continue Shopping
                </Link>
              </div>

              <p className="text-[10px] sm:text-xs text-gray-400 text-center mt-3 sm:mt-4">
                Payment via UPI, Bank Transfer, or COD - confirmed on WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
