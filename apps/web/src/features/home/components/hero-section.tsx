import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

import { Button } from '@fmh/ui';
import { siteConfig } from '@fmh/config';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Decorative gradient orb */}
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-secondary-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary-400/20 blur-3xl" />

      <div className="container-main relative py-20 md:py-28 lg:py-36">
        {/* Announcement banner */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-primary-100 backdrop-blur-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            Emergency Department Open 24/7
          </div>
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Compassionate Care,{' '}
            <span className="bg-gradient-to-r from-secondary-300 to-secondary-500 bg-clip-text text-transparent">World-Class</span>{' '}
            Excellence
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-primary-100 md:text-xl">
            At Fr. McLaughlin Hospital, we combine cutting-edge medical technology
            with compassionate care to provide the best health outcomes for our
            community.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/appointments">
              <Button size="lg" variant="secondary" className="shadow-lg shadow-secondary-500/25">
                Book an Appointment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-2 border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary-800">
                Our Services
              </Button>
            </Link>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-primary-200">
            <Phone className="h-4 w-4" />
            <span>Emergency? Call <a href={`tel:${siteConfig.contact.phone}`} className="font-semibold text-white underline underline-offset-2 hover:text-secondary-300 transition-colors">{siteConfig.contact.phone}</a></span>
          </div>
        </div>

        {/* Key stats */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {[
            { value: '500+', label: 'Medical Professionals' },
            { value: '50,000+', label: 'Patients Served Annually' },
            { value: '24/7', label: 'Emergency Services' },
          ].map((stat) => (
            <div key={stat.label} className="group text-center rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10">
              <p className="text-3xl font-bold text-white md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-primary-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
