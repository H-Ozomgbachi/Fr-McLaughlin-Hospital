import { ArrowRight, Phone, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@fmh/ui';
import { siteConfig } from '@fmh/config';

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-900 to-primary-800">
      {/* Decorative elements */}
      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary-600/20 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-secondary-500/10 blur-3xl" />
      <div className="absolute right-1/4 bottom-0 h-32 w-32 rounded-full bg-secondary-500/10 blur-2xl" />

      <div className="container-main relative py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left - CTA */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Need Medical Attention?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-200 lg:mx-0">
              Don&apos;t wait. Whether it&apos;s an emergency or a routine checkup, our team is
              ready to help you around the clock.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="shadow-lg shadow-secondary-500/25 px-8">
                  Get In Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href={`tel:${siteConfig.contact.phone}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary-800 px-8"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
              </a>
            </div>
          </div>

          {/* Right - Contact card */}
          <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-5">Visit Us</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <MapPin className="h-5 w-5 text-secondary-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Address</p>
                    <p className="text-sm text-primary-200">{siteConfig.contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Phone className="h-5 w-5 text-secondary-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Phone</p>
                    <a href={`tel:${siteConfig.contact.phone}`} className="text-sm text-primary-200 hover:text-white transition-colors">
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Clock className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Hours</p>
                    <p className="text-sm text-green-300 font-medium">Open 24 Hours, 7 Days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
