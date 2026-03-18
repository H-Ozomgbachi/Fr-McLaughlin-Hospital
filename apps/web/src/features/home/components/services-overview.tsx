import Link from 'next/link';
import { Stethoscope, HeartPulse, Microscope, Scan, Syringe, Baby, ArrowRight } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription } from '@fmh/ui';

const services = [
  {
    icon: HeartPulse,
    title: 'Emergency Care',
    description: '24/7 emergency medicine with rapid response and trauma care.',
    href: '/services/emergency-care',
  },
  {
    icon: Stethoscope,
    title: 'Outpatient Services',
    description: 'Comprehensive outpatient care and specialist consultations.',
    href: '/services/outpatient',
  },
  {
    icon: Syringe,
    title: 'Surgical Services',
    description: 'State-of-the-art surgical suites with minimally invasive options.',
    href: '/services/surgical',
  },
  {
    icon: Scan,
    title: 'Diagnostic Imaging',
    description: 'Advanced imaging technology including MRI, CT, and X-ray.',
    href: '/services/imaging',
  },
  {
    icon: Microscope,
    title: 'Laboratory',
    description: 'Full-service clinical laboratory with fast, accurate results.',
    href: '/services/laboratory',
  },
  {
    icon: Baby,
    title: 'Maternity & Newborn',
    description: 'Family-centered maternity care in a comfortable environment.',
    href: '/services/maternity',
  },
];

export function ServicesOverview() {
  return (
    <section className="section-padding bg-background-secondary">
      <div className="container-main">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">
            What We Offer
          </p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Our Medical Services
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            We offer a comprehensive range of medical services to meet the healthcare
            needs of our community.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.href} href={service.href}>
                <Card className="group h-full cursor-pointer transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    <div className="mb-3 inline-flex rounded-lg bg-primary-50 p-3 text-primary-600 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                    <div className="mt-3 flex items-center text-sm font-medium text-primary-600 opacity-0 transition-opacity group-hover:opacity-100">
                      Learn more <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
