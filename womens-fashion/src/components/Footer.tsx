import Link from "next/link";
import { Diamond, Globe, Heart, Share2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const categories = [
  { name: "Dresses", href: "/categories/dresses" },
  { name: "Tops", href: "/categories/tops" },
  { name: "Accessories", href: "/categories/accessories" },
  { name: "Beauty", href: "/categories/beauty" },
  { name: "Ethnic Wear", href: "/categories/ethnic-wear" },
];

export default function Footer() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to know more about your products."
  )}`;

  return (
    <footer className="border-t border-pink-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <Diamond className="h-6 w-6 text-[#e91e63]" />
              <span className="text-lg font-bold text-gray-900">
                Glam<span className="text-[#e91e63]">Store</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
              Your destination for trendy women&apos;s fashion. Discover
              curated collections that celebrate every style and occasion.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2.5 text-gray-500 shadow-sm transition-all hover:-translate-y-0.5 hover:text-[#e91e63] hover:shadow-md"
                aria-label="Instagram"
              >
                <Heart className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2.5 text-gray-500 shadow-sm transition-all hover:-translate-y-0.5 hover:text-[#e91e63] hover:shadow-md"
                aria-label="Facebook"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2.5 text-gray-500 shadow-sm transition-all hover:-translate-y-0.5 hover:text-[#e91e63] hover:shadow-md"
                aria-label="Twitter"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2.5 text-gray-500 shadow-sm transition-all hover:-translate-y-0.5 hover:text-green-600 hover:shadow-md"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-[#e91e63]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Categories
            </h3>
            <ul className="mt-4 space-y-3">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="text-sm text-gray-500 transition-colors hover:text-[#e91e63]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-green-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-gray-500 transition-colors hover:text-[#e91e63]"
                >
                  Contact Form
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-pink-100 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {siteConfig.siteName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
