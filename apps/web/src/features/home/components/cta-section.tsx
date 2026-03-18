import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

import { Button } from '@fmh/ui';
import { siteConfig } from '@fmh/config';

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary-800 to-primary-900">
      {/* Decorative element */}
      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary-600/20 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-secondary-500/10 blur-3xl" />

      <div className="container-main relative py-16 text-center md:py-20">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready to Get the Care You Deserve?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-200">
          Whether you need a routine checkup or specialized treatment, our team is
          here to help. Schedule your appointment today.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/appointments">
            <Button size="lg" variant="secondary" className="shadow-lg shadow-secondary-500/25">
              Schedule Appointment
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <a href={`tel:${siteConfig.contact.phone}`}>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary-800"
            >
              <Phone className="mr-2 h-4 w-4" />
              Call {siteConfig.contact.phone}
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
