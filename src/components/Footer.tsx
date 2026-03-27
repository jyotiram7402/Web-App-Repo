import Link from 'next/link';
import { Mail, Phone, MapPin, Globe, Share2, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 text-center">
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
            Join Our Fragrance Family
          </h3>
          <p className="text-amber-200 text-sm sm:text-base mb-5 sm:mb-6 max-w-md mx-auto px-2">
            Subscribe for exclusive deals, new arrivals, and fragrance tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 max-w-md mx-auto px-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 sm:px-5 py-3 rounded-full bg-white/10 border border-amber-600/30 text-white placeholder:text-amber-300/50 outline-none focus:border-amber-400 transition-colors text-sm sm:text-base"
            />
            <button className="px-6 py-3 bg-white text-amber-900 font-semibold rounded-full hover:bg-amber-50 transition-colors text-sm sm:text-base whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand - full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mb-3 sm:mb-4">
              LUXESCENT
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 sm:mb-6 max-w-xs">
              Discover the art of fragrance. Premium perfumes curated for those who
              appreciate the finer scents in life.
            </p>
            <div className="flex gap-3">
              {[Globe, Share2, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-800 hover:bg-amber-800 flex items-center justify-center transition-colors"
                >
                  <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 uppercase tracking-wider text-xs sm:text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { href: '/products', label: 'All Products' },
                { href: '/products?category=men', label: "Men's Fragrances" },
                { href: '/products?category=women', label: "Women's Fragrances" },
                { href: '/products?category=luxury', label: 'Luxury Collection' },
                { href: '/products?is_new=true', label: 'New Arrivals' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 transition-colors text-xs sm:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 uppercase tracking-wider text-xs sm:text-sm">
              Customer Care
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {['About Us', 'Contact Us', 'Shipping Policy', 'Return Policy', 'FAQs'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-amber-400 transition-colors text-xs sm:text-sm"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact - full width on smallest mobile */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-white font-semibold mb-3 sm:mb-4 uppercase tracking-wider text-xs sm:text-sm">
              Get in Touch
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-500 mt-0.5 shrink-0 sm:w-[18px] sm:h-[18px]" />
                <span className="text-xs sm:text-sm text-gray-400">
                  123, Fragrance Street,<br />
                  Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-amber-500 shrink-0 sm:w-[18px] sm:h-[18px]" />
                <span className="text-xs sm:text-sm text-gray-400">+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-amber-500 shrink-0 sm:w-[18px] sm:h-[18px]" />
                <span className="text-xs sm:text-sm text-gray-400">hello@luxescent.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-gray-500">
            &copy; {new Date().getFullYear()} LUXESCENT. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-gray-500">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
