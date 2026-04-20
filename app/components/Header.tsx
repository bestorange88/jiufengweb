"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Leaf } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface HeaderProps {
  dict: Dictionary;
  locale: string;
}

export default function Header({ dict, locale }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const otherLocale = locale === "zh" ? "en" : "zh";

  const links = [
    { href: `/${locale}/`, label: dict.nav.home },
    { href: `/${locale}/products/`, label: dict.nav.products },
    { href: `/${locale}/wholesale/`, label: dict.nav.wholesale },
    { href: `/${locale}/about/`, label: dict.nav.about },
    { href: `/${locale}/contact/`, label: dict.nav.contact },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href={`/${locale}/`} className="flex items-center gap-2 group">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand flex items-center justify-center">
              <Leaf className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="leading-tight">
              <span className="text-lg md:text-xl font-bold text-brand-dark tracking-tight">
                九峰茶业
              </span>
              <span className="hidden sm:block text-[10px] text-gray-400 tracking-widest uppercase">
                Jiufeng Tea
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-brand transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-brand after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Language switch + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href={`/${otherLocale}/`}
              className="text-xs font-medium px-3 py-1.5 border border-brand/30 rounded-full text-brand hover:bg-brand hover:text-white transition-all"
            >
              {dict.nav.lang}
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-brand"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="px-4 py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-brand hover:bg-brand-50 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
