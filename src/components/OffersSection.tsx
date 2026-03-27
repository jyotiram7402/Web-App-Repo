'use client';

import { motion } from 'framer-motion';
import { Gift, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { offers } from '@/lib/dummy-data';

export default function OffersSection() {
  return (
    <>
      {/* Coupons */}
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6 sm:mb-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900">
              Exclusive Offers
            </h2>
            <p className="mt-2 sm:mt-3 text-gray-500 text-sm sm:text-base">Grab the best deals on premium fragrances</p>
          </motion.div>

          {/* Horizontal scroll on mobile, grid on larger */}
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0">
            {offers.map((offer, i) => (
              <motion.div
                key={offer.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="snap-center shrink-0 w-[260px] sm:w-auto relative bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-dashed border-amber-300 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center overflow-hidden"
              >
                <Gift
                  size={32}
                  className="sm:w-10 sm:h-10 mx-auto text-amber-600 mb-2 sm:mb-3"
                />
                <p className="text-gray-700 font-medium text-sm sm:text-base mb-2">{offer.description}</p>
                <div className="inline-block bg-amber-700 text-white font-mono font-bold text-base sm:text-lg px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg tracking-wider">
                  {offer.code}
                </div>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
                  Min. order: ₹{offer.min_order}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 sm:py-12 bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'Orders above ₹1,999' },
              { icon: ShieldCheck, title: '100% Authentic', desc: 'Genuine products' },
              { icon: RefreshCw, title: 'Easy Returns', desc: '7-day return policy' },
              { icon: Gift, title: 'Gift Packaging', desc: 'Premium wrapping' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4 text-center sm:text-left"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                  <item.icon size={18} className="sm:w-[22px] sm:h-[22px] text-amber-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-xs sm:text-base">{item.title}</h4>
                  <p className="text-[11px] sm:text-sm text-gray-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
