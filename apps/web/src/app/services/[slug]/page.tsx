import type { Metadata } from 'next';

import {
  Activity,
  ArrowLeft,
  Baby,
  Clock,
  HeartPulse,
  Microscope,
  Phone,
  Scan,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { siteConfig } from '@fmh/config';
import { Badge, Button } from '@fmh/ui';

const services: Record<
  string,
  {
    title: string;
    description: string;
    longDescription: string;
    icon: React.ComponentType<{ className?: string }>;
    image: string;
    badge?: string;
    highlights: string[];
  }
> = {
  'general-medicine': {
    title: 'General Medicine',
    description:
      'Comprehensive primary care including diagnosis, treatment, and management of a wide range of medical conditions.',
    longDescription:
      'Our General Medicine department is the cornerstone of Fr. McLaughlin Hospital. Our experienced physicians provide thorough consultations and personalized treatment plans for patients of all ages. Whether you need a routine check-up, management of a chronic condition, or treatment for an acute illness, our team is here to deliver compassionate, evidence-based care tailored to your needs.',
    icon: Stethoscope,
    image: '/images/hospital/waiting-area.jpeg',
    highlights: [
      'Comprehensive health assessments',
      'Chronic disease management (diabetes, hypertension, etc.)',
      'Acute illness diagnosis and treatment',
      'Preventive care and health screenings',
      'Referrals to specialist services',
      'Personalized treatment plans',
    ],
  },
  surgery: {
    title: 'Surgery',
    description:
      'Expert surgical procedures performed in modern, well-equipped operating theatres.',
    longDescription:
      'Our Surgery department is staffed by skilled surgeons who perform a range of surgical procedures with the highest standards of safety and care. Our modern operating theatres are equipped with up-to-date instruments and technology, ensuring precise and successful outcomes. From minor procedures to major surgeries, our team provides pre-operative assessment, expert surgical care, and thorough post-operative follow-up.',
    icon: Syringe,
    image: '/images/hospital/surgery-place.jpeg',
    badge: '30% OFF',
    highlights: [
      'General surgery procedures',
      'Minor and major surgical operations',
      'Modern, well-equipped operating theatres',
      'Pre-operative and post-operative care',
      'Skilled and experienced surgical team',
      'Currently 30% off all surgical procedures',
    ],
  },
  laboratory: {
    title: 'Laboratory Services',
    description:
      'Fast, accurate diagnostic testing with state-of-the-art laboratory equipment.',
    longDescription:
      'Our Laboratory department delivers fast, accurate diagnostic testing essential for informed medical decisions. Staffed by qualified pathologists and laboratory scientists, we use state-of-the-art equipment for a full range of tests including blood work, urinalysis, microbiology, and more. Our commitment to precision and quick turnaround times means you get the results you need when you need them.',
    icon: Microscope,
    image: '/images/hospital/microscope.jpeg',
    highlights: [
      'Complete blood count and blood chemistry',
      'Urinalysis and stool analysis',
      'Microbiology and culture testing',
      'Hormone and metabolic panels',
      'Quick turnaround for results',
      'Qualified pathologists and lab scientists',
    ],
  },
  ultrasound: {
    title: 'Ultrasound Scan',
    description:
      'Advanced ultrasound imaging for accurate diagnosis and prenatal monitoring.',
    longDescription:
      'Our Ultrasound department provides advanced imaging services for accurate diagnosis, prenatal monitoring, abdominal scans, and comprehensive health assessments. Using modern scanning equipment, our trained sonographers capture detailed images to support medical decisions. Whether for pregnancy monitoring, abdominal evaluations, or other diagnostic needs, our ultrasound services are thorough and precise.',
    icon: Scan,
    image: '/images/hospital/equipment-store.jpeg',
    highlights: [
      'Obstetric and prenatal scanning',
      'Abdominal and pelvic ultrasound',
      'Soft tissue and musculoskeletal imaging',
      'Modern scanning equipment',
      'Experienced sonographers',
      'Same-day results available',
    ],
  },
  antenatal: {
    title: 'Antenatal Services',
    description:
      'Complete prenatal care for expectant mothers to ensure healthy pregnancies.',
    longDescription:
      'Our Antenatal Services offer complete prenatal care designed to support expectant mothers throughout their pregnancy journey. From your first visit to delivery, our dedicated team of obstetricians, midwives, and nurses provide regular check-ups, screenings, nutritional guidance, and expert monitoring. We are proud to offer free registration and free antenatal cards for all pregnant women as part of our commitment to maternal health.',
    icon: Baby,
    image: '/images/hospital/bed-2.jpeg',
    badge: 'Free Card & Registration',
    highlights: [
      'Free antenatal card and registration',
      'Regular prenatal check-ups and monitoring',
      'Ultrasound screening during pregnancy',
      'Nutritional counselling and guidance',
      'Safe delivery by experienced team',
      'Postnatal care and support',
    ],
  },
  'emergency-care': {
    title: 'Emergency Care',
    description:
      'Round-the-clock emergency medical services with rapid response capabilities.',
    longDescription:
      'Our Emergency department operates 24 hours a day, 7 days a week to provide critical care when you need it most. Our trained emergency medical team is always ready to handle urgent and life-threatening conditions with speed and expertise. Equipped with essential emergency equipment and medications, we stabilize, treat, and manage emergencies around the clock — because health emergencies do not wait.',
    icon: HeartPulse,
    image: '/images/hospital/bed-1.jpeg',
    badge: '24/7',
    highlights: [
      'Available 24 hours, 7 days a week',
      'Rapid triage and response',
      'Trauma and accident management',
      'Cardiac and respiratory emergencies',
      'Skilled emergency medical team',
      'Essential life-saving equipment on hand',
    ],
  },
  ecg: {
    title: 'ECG',
    description:
      'Electrocardiogram services for comprehensive heart health monitoring.',
    longDescription:
      'Our ECG (Electrocardiogram) service provides quick, painless assessment of heart health. This essential diagnostic tool records the electrical activity of your heart to detect arrhythmias, heart attacks, and other cardiac conditions. Whether as part of a routine check-up or as a targeted investigation, our trained technicians deliver accurate ECG readings with prompt reporting to guide your care.',
    icon: Activity,
    image: '/images/hospital/bed-3.jpeg',
    highlights: [
      'Non-invasive and painless procedure',
      'Detection of heart arrhythmias',
      'Screening for cardiac conditions',
      'Pre-surgical cardiac assessment',
      'Quick results and professional reporting',
      'Performed by trained technicians',
    ],
  },
};

const slugs = Object.keys(services);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = services[params.slug];
  if (!service) return {};

  return {
    title: service.title,
    description: service.description,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = services[params.slug];
  if (!service) notFound();

  const Icon = service.icon;

  return (
    <div className="container-main section-padding">
      {/* Back link */}
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
      >
        <ArrowLeft className="h-4 w-4" />
        All Services
      </Link>

      {/* Hero */}
      <div className="mt-6 overflow-hidden rounded-2xl">
        <div className="relative h-56 sm:h-72 md:h-80">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzBhOTdhNyIvPjwvc3ZnPg=="
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/20 p-3 text-white backdrop-blur-sm">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                  {service.title}
                </h1>
                {service.badge && (
                  <Badge
                    variant={service.badge === '24/7' ? 'success' : 'secondary'}
                    className="mt-1 text-xs font-bold"
                  >
                    {service.badge}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-neutral-700">
            {service.longDescription}
          </p>

          <h2 className="mt-10 text-xl font-bold text-neutral-900">
            What This Service Includes
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-500" />
                <span className="text-neutral-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sidebar CTA */}
        <div>
          <div className="sticky top-24 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <h3 className="text-lg font-semibold text-neutral-900">
              Book a Consultation
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              Have questions about {service.title.toLowerCase()}? Contact us to
              schedule an appointment or learn more.
            </p>
            <div className="mt-6 space-y-3">
              <a href={`tel:${siteConfig.contact.phone}`} className="block">
                <Button variant="primary" className="w-full">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us Now
                </Button>
              </a>
              <Link href="/contact">
                <Button variant="outline" className="mt-2 w-full">
                  Send a Message
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
              <Clock className="h-4 w-4 shrink-0" />
              <span className="font-medium">Open 24 Hours, Every Day</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
