import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Truck, RotateCcw, MessageCircle, TrendingUp } from "lucide-react";
import { getProducts, getCategories } from "@/lib/supabase-server";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import HeroSection from "@/components/HeroSection";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "GlamStore - Women's Fashion Online",
  description:
    "Discover the latest trends in women's fashion. Shop curated collections of dresses, tops, accessories and more at GlamStore.",
};

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free shipping on all orders above Rs.999. Get your fashion delivered to your doorstep.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Not satisfied? Return within 7 days for a full refund, no questions asked.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    description: "Get instant help and place orders directly via WhatsApp. We respond within minutes.",
  },
  {
    icon: TrendingUp,
    title: "Trending Styles",
    description: "Stay ahead of the curve with our hand-picked collection of the latest fashion trends.",
  },
];

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getProducts({ featured: true, limit: 8 }),
    getCategories(),
  ]);

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900 md:text-4xl">
            Featured Collection
          </h2>
          <p className="mt-3 text-lg text-gray-500">
            Hand-picked styles our customers love most
          </p>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">
            New arrivals coming soon. Stay tuned!
          </p>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-pink-700 hover:shadow-lg"
          >
            View All Products
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900 md:text-4xl">
                Shop by Category
              </h2>
              <p className="mt-3 text-lg text-gray-500">
                Find exactly what you are looking for
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900 md:text-4xl">
            Why Choose GlamStore
          </h2>
          <p className="mt-3 text-lg text-gray-500">
            Shopping made simple, stylish, and satisfying
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-50 text-pink-600 transition-colors group-hover:bg-pink-100">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-pink-600 to-purple-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white md:text-4xl">
            Ready to Upgrade Your Wardrobe?
          </h2>
          <p className="mt-4 text-lg text-pink-100">
            Browse our latest collection and order directly via WhatsApp for the
            fastest experience.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-semibold text-pink-600 transition-all duration-200 hover:bg-gray-100 hover:shadow-lg"
            >
              Browse Collection
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-pink-600"
            >
              <MessageCircle className="h-4 w-4" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </>
  );
}
