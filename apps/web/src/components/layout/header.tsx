import Link from 'next/link';
import { Phone, Menu } from 'lucide-react';

import { siteConfig, publicNavigation } from '@fmh/config';
import { Button } from '@fmh/ui';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* Top bar */}
      <div className="hidden border-b border-border-light bg-primary-900 text-white sm:block">
        <div className="container-main flex items-center justify-between py-1.5 text-xs">
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3" />
            <span>Emergency: {siteConfig.contact.phone}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/portal" className="hover:text-secondary-300 transition-colors">
              Patient Portal
            </Link>
            <Link href="/careers" className="hover:text-secondary-300 transition-colors">
              Careers
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-main">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 text-white font-bold text-lg">
              F
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-neutral-900">{siteConfig.shortName}</span>
              <span className="ml-1 text-sm text-neutral-500">Hospital</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {publicNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-primary-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/appointments">
              <Button size="sm" variant="primary">
                Book Appointment
              </Button>
            </Link>
            <button
              className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
