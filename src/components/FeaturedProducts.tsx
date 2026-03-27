'use client';

import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '@/lib/dummy-data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FeaturedProducts() {
  const bestsellers = products.filter((p) => p.is_bestseller).slice(0, 4);
  const newArrivals = products.filter((p) => p.is_new).slice(0, 4);

  return (
    <>
      {/* Bestsellers */}
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-6 sm:mb-10"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                Bestsellers
              </h2>
              <p className="mt-1 sm:mt-2 text-gray-500 text-sm sm:text-base">Most loved by our customers</p>
            </div>
            <Link
              href="/products?sort=popular"
              className="hidden sm:inline-flex items-center gap-2 text-amber-700 font-medium hover:text-amber-800 transition-colors text-sm"
            >
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {bestsellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <Link
            href="/products?sort=popular"
            className="sm:hidden flex items-center justify-center gap-2 mt-6 text-amber-700 font-medium text-sm"
          >
            View All Bestsellers <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Marquee Banner */}
      <section className="py-4 sm:py-8 bg-amber-700 overflow-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex gap-8 sm:gap-12 whitespace-nowrap"
        >
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="text-amber-200/80 font-serif text-sm sm:text-lg tracking-widest uppercase"
            >
              Premium Perfumes &nbsp; ★ &nbsp; Free Shipping &nbsp; ★ &nbsp; 100% Authentic
              &nbsp; ★ &nbsp; COD Available &nbsp; ★ &nbsp;
            </span>
          ))}
        </motion.div>
      </section>

      {/* New Arrivals */}
      <section className="py-10 sm:py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-6 sm:mb-10"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900">
                New Arrivals
              </h2>
              <p className="mt-1 sm:mt-2 text-gray-500 text-sm sm:text-base">Fresh scents just dropped</p>
            </div>
            <Link
              href="/products?is_new=true"
              className="hidden sm:inline-flex items-center gap-2 text-amber-700 font-medium hover:text-amber-800 transition-colors text-sm"
            >
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {newArrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <Link
            href="/products?is_new=true"
            className="sm:hidden flex items-center justify-center gap-2 mt-6 text-amber-700 font-medium text-sm"
          >
            View All New Arrivals <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
