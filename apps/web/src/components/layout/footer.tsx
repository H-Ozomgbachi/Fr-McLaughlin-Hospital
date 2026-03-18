import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';

import { siteConfig } from '@fmh/config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-light bg-neutral-900 text-neutral-300">
      <div className="container-main py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 text-white font-bold text-lg">
                F
              </div>
              <span className="text-lg font-bold text-white">{siteConfig.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-primary-300 transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="hover:text-primary-300 transition-colors">About Us</Link></li>
              <li><Link href="/patients" className="hover:text-primary-300 transition-colors">Patient Information</Link></li>
              <li><Link href="/about/careers" className="hover:text-primary-300 transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-primary-300 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/emergency-care" className="hover:text-primary-300 transition-colors">Emergency Care</Link></li>
              <li><Link href="/services/outpatient" className="hover:text-primary-300 transition-colors">Outpatient Services</Link></li>
              <li><Link href="/services/surgical" className="hover:text-primary-300 transition-colors">Surgical Services</Link></li>
              <li><Link href="/services/imaging" className="hover:text-primary-300 transition-colors">Diagnostic Imaging</Link></li>
              <li><Link href="/services/laboratory" className="hover:text-primary-300 transition-colors">Laboratory</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-primary-400" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-primary-400" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-primary-400" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-12 flex items-center justify-center gap-4 border-t border-neutral-800 pt-8">
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition-colors hover:bg-primary-500 hover:text-white"
            aria-label="Facebook"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={`https://twitter.com/${siteConfig.social.twitter}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition-colors hover:bg-primary-500 hover:text-white"
            aria-label="Twitter"
          >
            <Twitter className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition-colors hover:bg-primary-500 hover:text-white"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-neutral-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-neutral-500">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-neutral-500">
              <Link href="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-neutral-300 transition-colors">Terms of Service</Link>
              <Link href="/accessibility" className="hover:text-neutral-300 transition-colors">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
