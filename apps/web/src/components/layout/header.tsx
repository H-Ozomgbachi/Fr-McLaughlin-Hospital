import { Clock, Mail, Phone } from 'lucide-react';
import Link from 'next/link';

import { publicNavigation, siteConfig } from '@fmh/config';
import { Button } from '@fmh/ui';

import { MobileMenu } from './mobile-menu';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* Top bar */}
      <div className="hidden border-b border-border-light bg-primary-900 text-white sm:block">
        <div className="container-main flex items-center justify-between py-1.5 text-xs">
          <div className="flex items-center gap-4">
            <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-1.5 hover:text-secondary-300 transition-colors">
              <Phone className="h-3 w-3" />
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-1.5 hover:text-secondary-300 transition-colors">
              <Mail className="h-3 w-3" />
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3 w-3 text-green-400" />
            <span className="text-green-300">Open 24 Hours</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-main">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white font-bold text-lg shadow-md shadow-primary-500/20">
              F
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold leading-tight text-neutral-900">Fr. McLaughlin</div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-primary-600">Hospital</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {publicNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={`tel:${siteConfig.contact.phone}`} className="hidden md:flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50">
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">Call Us</span>
            </a>
            <Link href="/contact">
              <Button size="sm" variant="primary" className="hidden sm:inline-flex shadow-md shadow-primary-500/20">
                Contact Us
              </Button>
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
