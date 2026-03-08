import Link from 'next/link';

import { Button } from '@fmh/ui';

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

      <div className="container-main relative py-20 md:py-28 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Compassionate Care,{' '}
            <span className="text-secondary-400">World-Class</span>{' '}
            Excellence
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-primary-100 md:text-xl">
            At Fr. McLaughlin Hospital, we combine cutting-edge medical technology
            with compassionate care to provide the best health outcomes for our
            community.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/appointments">
              <Button size="lg" variant="secondary">
                Book an Appointment
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Our Services
              </Button>
            </Link>
          </div>
        </div>

        {/* Key stats */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {[
            { value: '500+', label: 'Medical Professionals' },
            { value: '50,000+', label: 'Patients Served Annually' },
            { value: '24/7', label: 'Emergency Services' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-white md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-primary-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
