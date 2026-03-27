import type { Metadata } from "next";
import {
  Heart,
  Sparkles,
  Shield,
  Users,
  Star,
  Truck,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GlamStore - your trusted destination for trendy women's fashion. Our story, mission, and commitment to style.",
};

const values = [
  {
    icon: Sparkles,
    title: "Curated Quality",
    description:
      "Every piece in our collection is carefully selected for quality, style, and comfort. We believe you deserve fashion that looks and feels amazing.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Your satisfaction drives everything we do. From browsing to delivery, we ensure a seamless and delightful shopping experience.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description:
      "No hidden charges, no surprises. What you see is what you get - honest pricing, authentic products, and reliable service.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We are building more than a store - we are building a community of confident, stylish women who uplift and inspire each other.",
  },
];

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders above Rs.999",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "7-day hassle-free returns",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Orders",
    description: "Order in just a few messages",
  },
  {
    icon: Star,
    title: "Top Quality",
    description: "Handpicked premium fashion",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-gray-900 md:text-5xl">
            Our Story
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 md:text-xl">
            GlamStore was born from a simple idea: every woman deserves access to
            beautiful, trendy fashion without breaking the bank. We curate the
            best styles and bring them straight to your doorstep, with the
            personal touch of WhatsApp-powered shopping.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900">
              Fashion That Empowers
            </h2>
            <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
              <p>
                What started as a passion project in 2024 has grown into a
                thriving online fashion destination trusted by thousands of women
                across India. We saw a gap in the market - beautiful,
                high-quality fashion that was accessible, affordable, and easy to
                shop.
              </p>
              <p>
                Our team personally handpicks every item in our collection,
                ensuring it meets our standards for quality, style, and value.
                From casual everyday wear to stunning occasion pieces, we have
                something for every mood and moment.
              </p>
              <p>
                What makes us different? Our WhatsApp-first approach. We believe
                shopping should be personal and effortless. Send us a message,
                browse our collection, ask questions, and place your order - all
                through a simple chat. No complicated checkouts, no
                overwhelming interfaces.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-pink-200 via-purple-100 to-pink-100">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <Sparkles className="mx-auto mb-4 h-16 w-16 text-pink-400" />
                  <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-pink-600">
                    GlamStore
                  </p>
                  <p className="mt-1 text-sm text-pink-500">
                    Where Style Meets Simplicity
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900">
              Our Mission &amp; Values
            </h2>
            <p className="mt-3 text-lg text-gray-500">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900">
            Why Shop With Us
          </h2>
          <p className="mt-3 text-lg text-gray-500">
            More reasons to love GlamStore
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-pink-600 to-purple-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
            Join the GlamStore Family
          </h2>
          <p className="mt-4 text-lg text-pink-100">
            Thousands of happy customers trust us for their fashion needs. Be
            the next to experience the GlamStore difference.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-pink-600 transition-all hover:bg-gray-100 hover:shadow-lg"
            >
              Start Shopping
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-white hover:text-pink-600"
            >
              <MessageCircle className="h-4 w-4" />
              Say Hello
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
