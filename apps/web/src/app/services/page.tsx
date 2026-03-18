import type { Metadata } from 'next';
import Link from 'next/link';
import { Stethoscope, HeartPulse, Microscope, Scan, Syringe, Baby } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@fmh/ui';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore the comprehensive range of medical services offered at Fr. McLaughlin Hospital, from emergency care to specialized treatments.',
};

const services = [
  {
    icon: HeartPulse,
    title: 'Emergency Care',
    description: 'Our 24/7 emergency department is staffed with board-certified emergency physicians and equipped with the latest technology for rapid diagnosis and treatment.',
    href: '/services/emergency-care',
  },
  {
    icon: Stethoscope,
    title: 'Outpatient Services',
    description: 'Comprehensive outpatient consultations across multiple specialties, with convenient scheduling and minimal wait times.',
    href: '/services/outpatient',
  },
  {
    icon: Syringe,
    title: 'Surgical Services',
    description: 'Advanced surgical suites offering minimally invasive procedures, robotic surgery, and traditional surgical techniques.',
    href: '/services/surgical',
  },
  {
    icon: Scan,
    title: 'Diagnostic Imaging',
    description: 'State-of-the-art imaging services including MRI, CT scan, ultrasound, X-ray, and mammography.',
    href: '/services/imaging',
  },
  {
    icon: Microscope,
    title: 'Laboratory',
    description: 'CAP-accredited clinical laboratory providing a full range of diagnostic testing with rapid turnaround times.',
    href: '/services/laboratory',
  },
  {
    icon: Baby,
    title: 'Maternity & Newborn',
    description: 'Comprehensive maternity services in a family-friendly environment, from prenatal care through delivery and postpartum support.',
    href: '/services/maternity',
  },
];

export default function ServicesPage() {
  return (
    <div className="container-main section-padding">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">What We Offer</p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900">Our Services</h1>
        <p className="mt-4 text-lg text-neutral-600">
          We offer a comprehensive range of medical services designed around your needs.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Link key={service.href} href={service.href}>
              <Card className="group h-full cursor-pointer transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-3 inline-flex rounded-lg bg-primary-50 p-3 text-primary-600 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
