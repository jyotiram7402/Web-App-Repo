'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    comment: 'The Midnight Oud Royale is absolutely divine! Best perfume shopping experience in India. Fast delivery and authentic products.',
    rating: 5,
  },
  {
    name: 'Arjun Patel',
    location: 'Bangalore',
    comment: "I've been buying from Luxescent for 6 months now. Their collection is unmatched and the WhatsApp ordering makes it so convenient!",
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    location: 'Hyderabad',
    comment: 'Gifted Velvet Bloom to my mom and she loved it! The packaging was premium and the scent is beautiful. Will definitely order again.',
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <section className="py-10 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900">
            What Our Customers Say
          </h2>
          <p className="mt-2 sm:mt-3 text-gray-500 text-sm sm:text-base">Real reviews from our fragrance family</p>
        </motion.div>

        {/* Horizontal scroll on mobile, grid on tablet+ */}
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="snap-center shrink-0 w-[280px] sm:w-auto bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border hover:shadow-lg transition-shadow"
            >
              <Quote size={24} className="sm:w-8 sm:h-8 text-amber-200 mb-3 sm:mb-4" />
              <p className="text-gray-600 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">{t.comment}</p>
              <div className="flex items-center gap-0.5 sm:gap-1 mb-2 sm:mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    size={12}
                    className="sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm sm:text-base">{t.name}</p>
                <p className="text-xs sm:text-sm text-gray-500">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
