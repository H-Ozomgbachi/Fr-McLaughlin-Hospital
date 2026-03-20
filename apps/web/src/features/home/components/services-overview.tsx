import { Stethoscope, HeartPulse, Microscope, Scan, Syringe, Baby, ArrowRight, Activity } from 'lucide-react';
import Link from 'next/link';

import { Card, CardHeader, CardTitle, CardDescription, Badge } from '@fmh/ui';

const services = [
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description: 'Comprehensive primary care and treatment for a wide range of medical conditions by experienced physicians.',
    href: '/services/general-medicine',
  },
  {
    icon: Syringe,
    title: 'Surgery',
    description: 'Expert surgical procedures across multiple specialties in well-equipped modern operating theatres.',
    href: '/services/surgery',
    badge: '30% OFF',
  },
  {
    icon: Microscope,
    title: 'Laboratory Services',
    description: 'Fast and accurate diagnostic testing with state-of-the-art laboratory equipment and qualified pathologists.',
    href: '/services/laboratory',
  },
  {
    icon: Scan,
    title: 'Ultrasound Scan',
    description: 'Advanced ultrasound imaging for precise diagnosis, prenatal monitoring, and health assessments.',
    href: '/services/ultrasound',
  },
  {
    icon: Baby,
    title: 'Antenatal Services',
    description: 'Complete prenatal care to ensure healthy pregnancies with regular check-ups, screenings, and expert guidance.',
    href: '/services/antenatal',
    badge: 'Free Card',
  },
  {
    icon: HeartPulse,
    title: 'Emergency Care',
    description: 'Round-the-clock emergency medical services with rapid response and critical care capabilities.',
    href: '/services/emergency-care',
    badge: '24/7',
  },
  {
    icon: Activity,
    title: 'ECG',
    description: 'Electrocardiogram services for heart health monitoring, arrhythmia detection, and cardiac assessment.',
    href: '/services/ecg',
  },
];

export function ServicesOverview() {
  return (
    <section className="section-padding bg-background-secondary">
      {/* Extra top padding to account for overlapping hero stats */}
      <div className="pt-8 md:pt-12" />
      <div className="container-main">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">
            What We Offer
          </p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Our Medical Services
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            From general consultations to specialized procedures, we provide comprehensive
            healthcare services for you and your family.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.href} href={service.href}>
                <Card className="group h-full cursor-pointer transition-all duration-300 hover:border-primary-200 hover:shadow-xl hover:-translate-y-1.5">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="inline-flex rounded-xl bg-primary-50 p-3 text-primary-600 transition-all duration-300 group-hover:bg-primary-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary-500/25">
                        <Icon className="h-6 w-6" />
                      </div>
                      {service.badge && (
                        <Badge variant={service.badge === '24/7' ? 'success' : 'secondary'} className="text-xs font-bold">
                          {service.badge}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{service.description}</CardDescription>
                    <div className="mt-4 flex items-center text-sm font-medium text-primary-600 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                      Learn more <ArrowRight className="ml-1.5 h-4 w-4" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
