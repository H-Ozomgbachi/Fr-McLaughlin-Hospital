import type { Metadata } from 'next';

import { Stethoscope, HeartPulse, Microscope, Scan, Syringe, Baby, Activity, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge } from '@fmh/ui';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore our comprehensive medical services: General Medicine, Surgery, Laboratory, Ultrasound, Antenatal, Emergency Care & ECG at Fr. McLaughlin Hospital, Somolu, Lagos.',
};

const services = [
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description: 'Comprehensive primary care including diagnosis, treatment, and management of a wide range of medical conditions. Our experienced physicians provide thorough consultations and personalized treatment plans.',
    href: '/services/general-medicine',
    image: '/images/hospital/waiting-area.jpeg',
  },
  {
    icon: Syringe,
    title: 'Surgery',
    description: 'Expert surgical procedures performed in modern, well-equipped operating theatres by skilled surgeons. We cover a range of surgical specialties with the highest standards of safety and care.',
    href: '/services/surgery',
    image: '/images/hospital/surgery-place.jpeg',
    badge: '30% OFF',
  },
  {
    icon: Microscope,
    title: 'Laboratory Services',
    description: 'Fast, accurate diagnostic testing with state-of-the-art laboratory equipment. Our qualified pathologists and laboratory scientists ensure reliable results for informed medical decisions.',
    href: '/services/laboratory',
    image: '/images/hospital/microscope.jpeg',
  },
  {
    icon: Scan,
    title: 'Ultrasound Scan',
    description: 'Advanced ultrasound imaging for accurate diagnosis, prenatal monitoring, abdominal scans, and comprehensive health assessments using modern scanning equipment.',
    href: '/services/ultrasound',
    image: '/images/hospital/equipment-store.jpeg',
  },
  {
    icon: Baby,
    title: 'Antenatal Services',
    description: 'Complete prenatal care for expectant mothers including regular check-ups, screenings, nutritional guidance, and expert monitoring to ensure healthy pregnancies and safe deliveries.',
    href: '/services/antenatal',
    image: '/images/hospital/bed-2.jpeg',
    badge: 'Free Card & Registration',
  },
  {
    icon: HeartPulse,
    title: 'Emergency Care',
    description: 'Round-the-clock emergency medical services with rapid response capabilities. Our emergency team is always ready to provide critical care when you need it most.',
    href: '/services/emergency-care',
    image: '/images/hospital/bed-1.jpeg',
    badge: '24/7',
  },
  {
    icon: Activity,
    title: 'ECG',
    description: 'Electrocardiogram services for comprehensive heart health monitoring, arrhythmia detection, and cardiac assessment. Quick, painless, and essential for cardiovascular evaluation.',
    href: '/services/ecg',
    image: '/images/hospital/bed-3.jpeg',
  },
];

export default function ServicesPage() {
  return (
    <div className="container-main section-padding">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">What We Offer</p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900">Our Medical Services</h1>
        <p className="mt-4 text-lg text-neutral-600">
          From general consultations to specialized procedures, we provide comprehensive
          healthcare services for you and your family.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.href} className="group h-full overflow-hidden transition-all duration-300 hover:border-primary-200 hover:shadow-xl hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {service.badge && (
                  <div className="absolute top-3 right-3">
                    <Badge variant={service.badge === '24/7' ? 'success' : 'secondary'} className="text-xs font-bold shadow-lg">
                      {service.badge}
                    </Badge>
                  </div>
                )}
              </div>
              <CardHeader>
                <div className="mb-2 flex items-center gap-3">
                  <div className="inline-flex rounded-xl bg-primary-50 p-2.5 text-primary-600 transition-all duration-300 group-hover:bg-primary-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
                <Link href={service.href} className="mt-4 inline-flex items-center text-sm font-medium text-primary-600 transition-all duration-300 hover:gap-2">
                  Learn more <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
