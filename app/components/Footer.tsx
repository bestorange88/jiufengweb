import Link from "next/link";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface FooterProps {
  dict: Dictionary;
  locale: string;
}

export default function Footer({ dict, locale }: FooterProps) {
  const links = [
    { href: `/${locale}/`, label: dict.nav.home },
    { href: `/${locale}/products/`, label: dict.nav.products },
    { href: `/${locale}/wholesale/`, label: dict.nav.wholesale },
    { href: `/${locale}/about/`, label: dict.nav.about },
    { href: `/${locale}/contact/`, label: dict.nav.contact },
  ];

  return (
    <footer className="bg-brand-dark text-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">九峰茶业</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-3">
              {dict.footer.company}
            </p>
            <p className="text-xs text-white/40 leading-relaxed">
              {dict.footer.credit}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">
              {dict.footer.contactUs}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{dict.footer.address}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:info@jiufengtea.com" className="hover:text-white transition-colors">
                  info@jiufengtea.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+86 755-0000-0000</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>{dict.footer.copyright}</p>
          <p>{dict.footer.icp}</p>
        </div>
      </div>
    </footer>
  );
}
