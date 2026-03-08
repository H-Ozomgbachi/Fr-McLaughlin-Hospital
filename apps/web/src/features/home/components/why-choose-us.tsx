import { Shield, Clock, Award, Users } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Patient Safety First',
    description:
      'Rigorous safety protocols and quality standards ensure you receive the safest care possible.',
  },
  {
    icon: Clock,
    title: 'Minimal Wait Times',
    description:
      'Efficient triage and scheduling systems to reduce your wait and get you treated faster.',
  },
  {
    icon: Award,
    title: 'Accredited Excellence',
    description:
      'Nationally recognized for quality and patient satisfaction across all departments.',
  },
  {
    icon: Users,
    title: 'Multidisciplinary Teams',
    description:
      'Collaborative care teams of specialists working together for the best outcomes.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
              Why Choose Fr. McLaughlin Hospital?
            </h2>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
              For over 50 years, we have been a pillar of healthcare in our community,
              combining the latest medical advances with genuine compassion and dedication.
            </p>
            <div className="mt-8 space-y-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-neutral-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Placeholder for image/illustration */}
          <div className="relative hidden lg:block">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 p-8">
              <div className="flex h-full items-center justify-center rounded-xl bg-white/60 text-center">
                <div>
                  <p className="text-6xl font-bold text-primary-600">50+</p>
                  <p className="mt-2 text-lg font-medium text-neutral-700">Years of Service</p>
                  <p className="mt-1 text-sm text-neutral-500">Trusted by generations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
