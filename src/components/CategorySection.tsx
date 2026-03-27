'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const categories = [
  {
    name: 'Men',
    slug: 'men',
    emoji: '🕴️',
    gradient: 'from-slate-700 to-slate-900',
    description: 'Bold & Masculine',
  },
  {
    name: 'Women',
    slug: 'women',
    emoji: '👸',
    gradient: 'from-rose-600 to-rose-800',
    description: 'Elegant & Feminine',
  },
  {
    name: 'Unisex',
    slug: 'unisex',
    emoji: '✨',
    gradient: 'from-teal-600 to-teal-800',
    description: 'For Everyone',
  },
  {
    name: 'Luxury',
    slug: 'luxury',
    emoji: '👑',
    gradient: 'from-amber-600 to-amber-800',
    description: 'Premium Collection',
  },
  {
    name: 'New Arrivals',
    slug: 'new',
    emoji: '🌟',
    gradient: 'from-violet-600 to-violet-800',
    description: 'Just Launched',
  },
];

export default function CategorySection() {
  return (
    <section className="py-10 sm:py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900">
            Shop by Category
          </h2>
          <p className="mt-2 sm:mt-3 text-gray-500 text-sm sm:text-base max-w-md mx-auto">
            Find the perfect fragrance for every personality and occasion
          </p>
        </motion.div>

        {/* Mobile: horizontal scroll, Desktop: grid */}
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4 lg:gap-6 sm:overflow-visible sm:pb-0">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="snap-center shrink-0 w-[130px] sm:w-auto"
            >
              <Link
                href={
                  cat.slug === 'new'
                    ? '/products?is_new=true'
                    : `/products?category=${cat.slug}`
                }
                className={`group block bg-gradient-to-br ${cat.gradient} rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center text-white hover:scale-105 active:scale-95 transition-transform duration-300 shadow-lg hover:shadow-xl`}
              >
                <span className="text-3xl sm:text-4xl lg:text-5xl block mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                  {cat.emoji}
                </span>
                <h3 className="font-bold text-sm sm:text-lg">{cat.name}</h3>
                <p className="text-white/70 text-[10px] sm:text-xs mt-0.5 sm:mt-1">{cat.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
