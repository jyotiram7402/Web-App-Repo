"use client";

import { useState } from "react";
import Link from "next/link";
import { Diamond, Menu, X, ChevronDown } from "lucide-react";

const categories = [
  { name: "Dresses", slug: "dresses" },
  { name: "Tops", slug: "tops" },
  { name: "Accessories", slug: "accessories" },
  { name: "Beauty", slug: "beauty" },
  { name: "Ethnic Wear", slug: "ethnic-wear" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-pink-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Diamond
              className="h-7 w-7 text-[#e91e63] transition-transform duration-300 group-hover:rotate-12"
              strokeWidth={2}
            />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Glam<span className="text-[#e91e63]">Store</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
              >
                {link.name}
              </Link>
            ))}

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]">
                Categories
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute left-0 top-full mt-1 w-52 origin-top rounded-xl border border-pink-100 bg-white p-2 shadow-lg shadow-pink-100/50 transition-all duration-200 ${
                  categoriesOpen
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-95 opacity-0"
                }`}
              >
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="block rounded-lg px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-pink-50 md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 md:hidden ${
          mobileOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-pink-100 px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setMobileOpen(false)}
          >
            <Diamond className="h-6 w-6 text-[#e91e63]" />
            <span className="text-lg font-bold text-gray-900">
              Glam<span className="text-[#e91e63]">Store</span>
            </span>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-pink-50"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-1 p-4">
          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Categories Accordion */}
          <button
            onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
            className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
          >
            Categories
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                mobileCategoriesOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              mobileCategoriesOpen ? "max-h-64" : "max-h-0"
            }`}
          >
            <div className="flex flex-col gap-1 pl-4">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-[#e91e63]"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
