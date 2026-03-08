import Link from 'next/link';

import { Button } from '@fmh/ui';
import { siteConfig } from '@fmh/config';

export function CtaSection() {
  return (
    <section className="bg-primary-800">
      <div className="container-main py-16 text-center md:py-20">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready to Get the Care You Deserve?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-200">
          Whether you need a routine checkup or specialized treatment, our team is
          here to help. Schedule your appointment today.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/appointments">
            <Button size="lg" variant="secondary">
              Schedule Appointment
            </Button>
          </Link>
          <a href={`tel:${siteConfig.contact.phone}`}>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Call {siteConfig.contact.phone}
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
