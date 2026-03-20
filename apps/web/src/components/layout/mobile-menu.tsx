'use client';

import { useCallback, useEffect, useState } from 'react';

import { ChevronDown, Clock, Mail, Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';

import { publicNavigation, siteConfig } from '@fmh/config';

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg p-2 text-neutral-600 transition-colors hover:bg-neutral-100"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* Slide-out Panel */}
      <div
        id="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-[70] w-[85vw] max-w-xs bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
            <Link href="/" onClick={close} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white font-bold text-sm">
                F
              </div>
              <span className="text-base font-bold text-neutral-900">Fr. McLaughlin</span>
            </Link>
            <button
              onClick={close}
              className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-3 py-3" aria-label="Mobile navigation">
            <ul className="space-y-0.5">
              {publicNavigation.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setExpandedItem(expandedItem === item.href ? null : item.href)
                        }
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-[15px] font-medium text-neutral-700 transition-colors hover:bg-primary-50 hover:text-primary-600 active:bg-primary-100"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expandedItem === item.href ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <ul
                        className={`overflow-hidden transition-all duration-200 ${
                          expandedItem === item.href ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <li>
                          <Link
                            href={item.href}
                            onClick={close}
                            className="block rounded-lg px-8 py-2.5 text-sm text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600 active:bg-primary-100"
                          >
                            All {item.label}
                          </Link>
                        </li>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={close}
                              className="block rounded-lg px-8 py-2.5 text-sm text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600 active:bg-primary-100"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      className="block rounded-lg px-4 py-3 text-[15px] font-medium text-neutral-700 transition-colors hover:bg-primary-50 hover:text-primary-600 active:bg-primary-100"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className="border-t border-neutral-100 px-5 py-4">
            <div className="space-y-2.5 rounded-xl bg-primary-50 p-4">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium"
              >
                <Phone className="h-4 w-4 text-primary-600" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 text-sm text-neutral-700"
              >
                <Mail className="h-4 w-4 text-primary-600" />
                {siteConfig.contact.email}
              </a>
              <div className="flex items-center gap-2.5 text-sm text-neutral-700">
                <Clock className="h-4 w-4 text-green-600" />
                <span className="font-medium text-green-700">Open 24 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
