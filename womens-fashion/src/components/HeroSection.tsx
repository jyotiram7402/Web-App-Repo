import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#e91e63] via-[#c2185b] to-[#7b1fa2]">
      {/* Decorative circles */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />
      <div className="absolute right-1/4 top-1/3 h-48 w-48 rounded-full bg-pink-300/10 blur-2xl" />

      <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
          <Sparkles className="h-4 w-4" />
          New Collection 2026
        </div>

        {/* Heading */}
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Discover Your{" "}
          <span className="bg-gradient-to-r from-pink-200 to-white bg-clip-text text-transparent">
            Style
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 max-w-xl text-base leading-relaxed text-pink-100 sm:text-lg">
          Explore our curated collection of women&apos;s fashion. From elegant
          dresses to everyday essentials, find pieces that make you shine.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#e91e63] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Shop Now
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/categories/dresses"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
          >
            Browse Categories
          </Link>
        </div>
      </div>
    </section>
  );
}
