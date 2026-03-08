import type { Metadata } from 'next';
import Link from 'next/link';

import { Button } from '@fmh/ui';
import { siteConfig } from '@fmh/config';

import { HeroSection } from '@/features/home/components/hero-section';
import { ServicesOverview } from '@/features/home/components/services-overview';
import { WhyChooseUs } from '@/features/home/components/why-choose-us';
import { CtaSection } from '@/features/home/components/cta-section';

export const metadata: Metadata = {
  title: `${siteConfig.name} – Compassionate World-Class Healthcare`,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <CtaSection />
    </>
  );
}
