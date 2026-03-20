import type { Metadata } from 'next';

import { siteConfig } from '@fmh/config';

import { HospitalJsonLd } from '@/components/seo/json-ld';
import { HeroSection } from '@/features/home/components/hero-section';
import { PromoBanner } from '@/features/home/components/promo-banner';
import { ServicesOverview } from '@/features/home/components/services-overview';
import { WhyChooseUs } from '@/features/home/components/why-choose-us';
import { CtaSection } from '@/features/home/components/cta-section';

export const metadata: Metadata = {
  title: `${siteConfig.name} – Compassionate World-Class Healthcare in Lagos`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <HospitalJsonLd />
      <HeroSection />
      <PromoBanner />
      <ServicesOverview />
      <WhyChooseUs />
      <CtaSection />
    </>
  );
}
