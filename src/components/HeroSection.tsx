'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

// Pre-computed particle positions to avoid hydration mismatch
const particles = [
  { left: 12, top: 8, duration: 5.2, delay: 0.3 },
  { left: 28, top: 65, duration: 6.1, delay: 1.7 },
  { left: 45, top: 22, duration: 4.8, delay: 2.1 },
  { left: 67, top: 78, duration: 7.3, delay: 0.8 },
  { left: 83, top: 35, duration: 5.5, delay: 3.2 },
  { left: 8, top: 52, duration: 6.7, delay: 1.1 },
  { left: 55, top: 90, duration: 4.3, delay: 2.8 },
  { left: 92, top: 15, duration: 7.1, delay: 0.5 },
  { left: 35, top: 45, duration: 5.9, delay: 3.6 },
  { left: 72, top: 58, duration: 6.4, delay: 1.4 },
  { left: 18, top: 82, duration: 4.6, delay: 2.5 },
  { left: 60, top: 12, duration: 7.8, delay: 0.9 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-amber-950 via-gray-950 to-gray-900">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs - smaller on mobile */}
      <motion.div
        className="absolute top-1/4 -right-16 sm:-right-32 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-700/20 rounded-full blur-[80px] sm:blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-16 sm:-bottom-32 -left-16 sm:-left-32 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-rose-700/15 rounded-full blur-[60px] sm:blur-[100px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-300 text-xs sm:text-sm mb-4 sm:mb-6"
            >
              <Sparkles size={14} className="sm:w-4 sm:h-4" />
              <span>Premium Collection 2024</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight"
            >
              Discover Your{' '}
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                Signature
              </span>{' '}
              Scent
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-gray-300 max-w-lg mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0"
            >
              Explore our curated collection of luxury fragrances from the world&apos;s finest
              perfume houses. Every scent tells a story — find yours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold rounded-full hover:from-amber-700 hover:to-amber-800 transition-all shadow-lg shadow-amber-900/30 hover:shadow-amber-900/50 text-sm sm:text-base"
              >
                Shop Now
                <ArrowRight
                  size={16}
                  className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/products?category=luxury"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-amber-500/30 text-amber-300 font-semibold rounded-full hover:bg-amber-500/10 transition-all text-sm sm:text-base"
              >
                Luxury Collection
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-8 sm:mt-12 flex items-center gap-6 sm:gap-8 justify-center lg:justify-start"
            >
              {[
                { label: 'Products', value: '100+' },
                { label: 'Happy Customers', value: '5K+' },
                { label: 'Brands', value: '20+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero Image / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="relative w-[400px] h-[500px]">
              {/* Glowing Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-amber-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{
                  borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                }}
              />

              {/* Central Glow */}
              <div className="absolute inset-[20%] bg-gradient-to-br from-amber-500/20 via-amber-700/10 to-transparent rounded-full blur-2xl" />

              {/* Perfume Bottle Visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  <div className="w-48 h-72 bg-gradient-to-b from-amber-200/20 to-amber-600/20 rounded-2xl border border-amber-400/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-24 bg-gradient-to-b from-amber-400/40 to-amber-700/40 rounded-xl mx-auto mb-3" />
                      <p className="text-amber-300/60 text-xs font-serif uppercase tracking-widest">
                        Luxury
                      </p>
                      <p className="text-amber-200/40 text-[10px] mt-1">Eau de Parfum</p>
                    </div>
                  </div>
                  <motion.div
                    className="absolute -top-6 -right-6 text-amber-400/60"
                    animate={{ rotate: [0, 180, 360], scale: [1, 1.3, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Sparkles size={24} />
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-4 -left-4 text-amber-400/40"
                    animate={{ rotate: [360, 180, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Sparkles size={18} />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
