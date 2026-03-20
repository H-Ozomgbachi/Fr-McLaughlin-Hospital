import { ArrowRight, Phone, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { Button } from '@fmh/ui';
import { siteConfig } from '@fmh/config';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hospital/outside-view.jpeg"
          alt="Fr. McLaughlin Hospital building"
          fill
          className="object-cover"
          priority
          quality={75}
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSI4MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzA2NWY2YiIvPjwvc3ZnPg=="
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-900/75 to-primary-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
      </div>

      <div className="container-main relative">
        {/* Promo badge */}
        <div className="pt-8 md:pt-12 flex justify-center lg:justify-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary-400/30 bg-secondary-500/15 px-4 py-2 text-sm text-secondary-300 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-medium">30% OFF on All Surgeries</span>
            <span className="hidden sm:inline text-secondary-400">&bull;</span>
            <span className="hidden sm:inline">Free Card for Pregnant Women</span>
          </div>
        </div>

        <div className="grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-16">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Health,{' '}
              <span className="bg-gradient-to-r from-secondary-300 to-secondary-500 bg-clip-text text-transparent">
                Our Priority
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-primary-100/90 sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0">
              Fr. McLaughlin Hospital delivers compassionate, world-class healthcare with state-of-the-art
              facilities &mdash; open <strong className="text-white">24 hours</strong>, every day.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="secondary"
                  className="shadow-lg shadow-secondary-500/30 text-base px-8"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary-800 text-base px-8"
                >
                  Our Services
                </Button>
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-primary-200 lg:justify-start">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-secondary-400" />
                <span className="font-medium text-white">{siteConfig.contact.phone}</span>
              </a>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-green-400" />
                <span>Open 24 Hours</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-secondary-400" />
                <span className="hidden sm:inline">Somolu, Lagos</span>
              </div>
            </div>
          </div>

          {/* Image Grid - Desktop */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/hospital/waiting-area.jpeg"
                  alt="Modern waiting area"
                  width={300}
                  height={220}
                  className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  quality={70}
                  loading="eager"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMGE5N2E3Ii8+PC9zdmc+"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/hospital/microscope.jpeg"
                  alt="Laboratory equipment"
                  width={300}
                  height={180}
                  className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  quality={70}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMGE5N2E3Ii8+PC9zdmc+"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/hospital/bed-1.jpeg"
                  alt="Hospital ward"
                  width={300}
                  height={180}
                  className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  quality={70}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMGE5N2E3Ii8+PC9zdmc+"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/hospital/surgery-place.jpeg"
                  alt="Surgery room"
                  width={300}
                  height={220}
                  className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  quality={70}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMGE5N2E3Ii8+PC9zdmc+"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative -mb-12 z-10 grid gap-4 rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md sm:grid-cols-3 md:-mb-16 lg:gap-0 lg:divide-x lg:divide-white/10">
          {[
            { value: '24/7', label: 'Emergency Services', sublabel: 'Always available' },
            { value: '7+', label: 'Medical Services', sublabel: 'Comprehensive care' },
            { value: '30%', label: 'Surgery Discount', sublabel: 'Limited time offer' },
          ].map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <p className="text-3xl font-bold text-white md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-primary-100">{stat.label}</p>
              <p className="text-xs text-primary-300">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom spacer for overlapping stats */}
      <div className="h-12 md:h-16" />
    </section>
  );
}
