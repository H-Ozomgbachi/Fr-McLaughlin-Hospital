import { Shield, Clock, Award, CheckCircle, HeartHandshake } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: Clock,
    title: 'Open 24 Hours',
    description:
      'We never close. Our doors are always open to attend to you and your loved ones, day or night.',
  },
  {
    icon: Shield,
    title: 'Experienced Professionals',
    description:
      'Our team of qualified doctors, nurses, and specialists deliver care with skill and compassion.',
  },
  {
    icon: HeartHandshake,
    title: 'Affordable Healthcare',
    description:
      'Quality medical care at accessible prices, with ongoing promotions and special offers.',
  },
  {
    icon: Award,
    title: 'Modern Facilities',
    description:
      'Well-equipped wards, pharmacy, laboratory, and surgical theatre for comprehensive care.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Image collage */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hospital/bed-2.jpeg"
                    alt="Comfortable hospital bed"
                    width={400}
                    height={300}
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-56"
                    quality={70}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hospital/pharmacy.jpeg"
                    alt="Hospital pharmacy"
                    width={400}
                    height={250}
                    className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-48"
                    quality={70}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-6">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hospital/equipment-store.jpeg"
                    alt="Medical equipment"
                    width={400}
                    height={250}
                    className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-48"
                    quality={70}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hospital/bed-3.jpeg"
                    alt="Medical ward"
                    width={400}
                    height={300}
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-56"
                    quality={70}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
                  />
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-6 py-4 shadow-xl border border-neutral-100">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-900">Trusted Healthcare</p>
                  <p className="text-xs text-neutral-500">Serving Somolu &amp; Lagos</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
              Why Fr. McLaughlin Hospital?
            </h2>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
              We are committed to providing excellent healthcare services to our community.
              With modern facilities and a dedicated team, your well-being is always our top priority.
            </p>
            <div className="mt-8 space-y-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="group flex gap-4 rounded-xl p-4 transition-all duration-300 hover:bg-primary-50/50 hover:shadow-sm">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:bg-primary-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary-500/25">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-neutral-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
