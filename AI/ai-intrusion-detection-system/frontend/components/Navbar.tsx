'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  Shield, LayoutDashboard, Bell, Activity,
  Menu, X, Zap, Settings, ChevronRight,
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/',          label: 'Overview',  icon: LayoutDashboard },
  { href: '/dashboard', label: 'Analytics', icon: Activity },
  { href: '/alerts',    label: 'Alerts',    icon: Bell },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close drawer on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Shrink nav on scroll
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Prevent body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-950/98 backdrop-blur-xl border-b border-dark-800/80 shadow-xl shadow-black/30'
            : 'bg-dark-900/90 backdrop-blur-lg border-b border-dark-700/50'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>

            {/* ── Logo ────────────────────────────────── */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="relative animate-float">
                <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-primary-500 group-hover:text-primary-400 transition-colors duration-200" />
                <Zap className="w-2.5 h-2.5 text-yellow-400 absolute -top-0.5 -right-0.5" />
              </div>
              <div className="leading-none">
                <span className="text-white font-bold text-sm tracking-tight block">AI-IDS</span>
                <span className="text-dark-500 text-[10px] hidden xs:block">Intrusion Detection</span>
              </div>
            </Link>

            {/* ── Desktop nav ─────────────────────────── */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={pathname === href ? 'nav-link-active' : 'nav-link'}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </div>

            {/* ── Desktop right ────────────────────────── */}
            <div className="hidden md:flex items-center gap-3">
              {/* Live status pill */}
              <div className="flex items-center gap-2 bg-dark-800/80 border border-dark-700/60 rounded-xl px-3 py-1.5 text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-dark-300 font-medium">System Online</span>
              </div>

              {/* Alerts icon */}
              <Link
                href="/alerts"
                className="btn-ghost btn-icon relative group"
                title="Alerts"
              >
                <Bell className="w-4.5 h-4.5 text-dark-400 group-hover:text-white transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-1 ring-dark-900" />
              </Link>

              {/* Settings icon */}
              <button className="btn-ghost btn-icon group" title="Settings">
                <Settings className="w-4.5 h-4.5 text-dark-400 group-hover:text-white transition-colors group-hover:rotate-45 duration-300" />
              </button>
            </div>

            {/* ── Mobile: status dot + hamburger ──────── */}
            <div className="flex items-center gap-2 md:hidden">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <button
                onClick={() => setOpen(!open)}
                className="btn-ghost btn-icon ml-1"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                <span className={`transition-all duration-300 ${open ? 'rotate-90 opacity-0 absolute' : 'rotate-0 opacity-100'}`}>
                  <Menu className="w-5 h-5 text-dark-300" />
                </span>
                <span className={`transition-all duration-300 ${open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0 absolute'}`}>
                  <X className="w-5 h-5 text-dark-300" />
                </span>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer ─────────────────────────────────────────────────── */}
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 max-w-[85vw] md:hidden
          flex flex-col bg-dark-900 border-l border-dark-700/60 shadow-2xl
          transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-dark-800">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary-500" />
            <span className="text-white font-bold text-sm">AI-IDS Menu</span>
          </div>
          <button onClick={() => setOpen(false)} className="btn-ghost btn-icon">
            <X className="w-5 h-5 text-dark-400" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_LINKS.map(({ href, label, icon: Icon }, i) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-200 group
                ${pathname === href
                  ? 'bg-primary-600/20 text-white border border-primary-700/40'
                  : 'text-dark-400 hover:text-white hover:bg-dark-700/60'
                }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${pathname === href ? 'text-primary-400' : 'text-dark-500 group-hover:text-dark-300'}`} />
              <span className="flex-1">{label}</span>
              <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${pathname === href ? 'text-primary-400' : 'text-dark-700 group-hover:text-dark-500 group-hover:translate-x-0.5'}`} />
            </Link>
          ))}
        </nav>

        {/* Drawer footer */}
        <div className="px-5 py-4 border-t border-dark-800">
          <div className="flex items-center gap-3 bg-dark-800/60 rounded-xl px-4 py-3">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">System Online</p>
              <p className="text-[10px] text-dark-500">All services running</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
