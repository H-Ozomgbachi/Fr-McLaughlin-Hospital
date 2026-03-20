import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

import { siteConfig } from '@fmh/config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-light bg-neutral-900 text-neutral-300">
      <div className="container-main py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white font-bold text-lg">
                F
              </div>
              <div>
                <div className="text-lg font-bold text-white">Fr. McLaughlin</div>
                <div className="text-[10px] font-medium uppercase tracking-widest text-primary-400">Hospital</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-xs">
              Providing compassionate, world-class healthcare to the Somolu community and beyond. Open 24 hours, every day.
            </p>
            {/* Open badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-green-900/30 border border-green-800/30 px-4 py-1.5 text-xs font-medium text-green-400">
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Open 24 Hours
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-primary-300 transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-primary-300 transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="hover:text-primary-300 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary-300 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services/general-medicine" className="hover:text-primary-300 transition-colors">General Medicine</Link></li>
              <li><Link href="/services/surgery" className="hover:text-primary-300 transition-colors">Surgery</Link></li>
              <li><Link href="/services/laboratory" className="hover:text-primary-300 transition-colors">Laboratory Services</Link></li>
              <li><Link href="/services/ultrasound" className="hover:text-primary-300 transition-colors">Ultrasound Scan</Link></li>
              <li><Link href="/services/antenatal" className="hover:text-primary-300 transition-colors">Antenatal Services</Link></li>
              <li><Link href="/services/emergency-care" className="hover:text-primary-300 transition-colors">Emergency Care</Link></li>
              <li><Link href="/services/ecg" className="hover:text-primary-300 transition-colors">ECG</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href={`tel:${siteConfig.contact.phone}`} className="flex items-start gap-2.5 group">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                  <span className="group-hover:text-primary-300 transition-colors">{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-2.5 group">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                  <span className="group-hover:text-primary-300 transition-colors">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <span className="text-green-400 font-medium">Open 24 Hours</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-neutral-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-neutral-500">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-neutral-500">
              <Link href="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-neutral-300 transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
